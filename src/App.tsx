import type { HandLandmarker } from '@mediapipe/tasks-vision';
import {
  Briefcase,
  Camera,
  CameraOff,
  Compass,
  Eye,
  Hand,
  Heart,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MysticCanvas } from './components/MysticCanvas';
import { TarotCard3D } from './components/TarotCard3D';
import { TarotCardBack } from './components/TarotCardArt';
import { TarotMagicCircle } from './components/TarotMagicCircle';
import { type DrawnTarotCard, FULL_TAROT_DECK, type TarotCardData } from './data/tarotDeck';
import { type SpreadMode, synthesizeDivination } from './utils/divinationEngine';
import {
  classifyDualHandGesture,
  createHandLandmarker,
  GESTURE_CATALOG,
  type GestureType,
} from './utils/gestureRecognizer';
import { mysticAudio } from './utils/soundEffects';

function shuffleDeck(deck: TarotCardData[]): TarotCardData[] {
  const copy = [...deck];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PINCH_DWELL_MS = 190;
const FLICKER_GRACE_MS = 180;
const COOLDOWN_MS = 950;
const SWIPE_COOLDOWN_MS = 520;

export function App() {
  const [deck, setDeck] = useState<TarotCardData[]>(() =>
    shuffleDeck(FULL_TAROT_DECK).slice(0, 22)
  );
  const [drawnCards, setDrawnCards] = useState<DrawnTarotCard[]>([]);
  const [spreadMode, setSpreadMode] = useState<SpreadMode>('FREE');
  const [question, setQuestion] = useState('');
  const [hoveredDeckIdx, setHoveredDeckIdx] = useState<number | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [selectedDetailIdx, setSelectedDetailIdx] = useState<number>(0);
  const [muted, setMuted] = useState(false);
  const [sensitivityMs, setSensitivityMs] = useState<number>(360);

  // Camera & MediaPipe state
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [currentGesture, setCurrentGesture] = useState<GestureType>('NONE');
  const [dwellProgress, setDwellProgress] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Cursor & Particle FX
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.5, active: false, color: '#fbbf24' });
  const [burstTrigger, setBurstTrigger] = useState<{
    id: number;
    x: number;
    y: number;
    color: string;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const deckCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const smoothCursorRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const lastHoveredIdxRef = useRef<{ idx: number | null; time: number }>({
    idx: null,
    time: 0,
  });

  const sensitivityRef = useRef<number>(sensitivityMs);
  useEffect(() => {
    sensitivityRef.current = sensitivityMs;
  }, [sensitivityMs]);

  const swipeRef = useRef<{ lastX: number; lastTime: number; cooldownUntil: number }>({
    lastX: 0.5,
    lastTime: 0,
    cooldownUntil: 0,
  });

  // Dwell tracking refs with flicker grace & cooldown
  const dwellRef = useRef<{
    gesture: GestureType;
    start: number;
    lastSeen: number;
    triggered: boolean;
    cooldownUntil: number;
  }>({
    gesture: 'NONE',
    start: 0,
    lastSeen: 0,
    triggered: false,
    cooldownUntil: 0,
  });

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const triggerBurst = useCallback((x: number, y: number, color: string) => {
    setBurstTrigger({ id: Date.now() + Math.random(), x, y, color });
  }, []);

  // Draw helper avoiding duplicates
  const pickRandomCards = useCallback(
    (count: number, excludeIds: Set<number>): TarotCardData[] => {
      const available = deck.filter((c) => !excludeIds.has(c.id));
      const pool = available.length >= count ? available : deck;
      return shuffleDeck(pool).slice(0, count);
    },
    [deck]
  );

  // Action: Shuffle & Reset
  const handleShuffleReset = useCallback(() => {
    setIsShuffling(true);
    setDrawnCards([]);
    setSpreadMode('FREE');
    setSelectedDetailIdx(0);
    mysticAudio.playShuffle();
    triggerBurst(0.5, 0.35, '#fbbf24');
    showToast('🖐️ 星阵已重洗，请感应并抽取你的塔罗牌');
    setTimeout(() => {
      setDeck(shuffleDeck(FULL_TAROT_DECK).slice(0, 22));
      setIsShuffling(false);
    }, 520);
  }, [showToast, triggerBurst]);

  // Action: Draw single card from hovered index (Pinch or Click)
  const handleDrawSingleFromDeck = useCallback(
    (deckIndex: number) => {
      const target = deck[deckIndex];
      if (!target) return;
      if (drawnCards.some((d) => d.card.id === target.id)) {
        showToast('这张牌已在祭坛中，请选择其他牌背');
        return;
      }
      if (drawnCards.length >= 3) {
        showToast('当前牌阵已满 3 张，比 🖐️ 可重新洗牌');
        return;
      }
      const posLabels = ['第一重 · 灵犀启示', '第二重 · 核心变量', '第三重 · 显化走向'];
      const newCard: DrawnTarotCard = {
        card: target,
        isReversed: Math.random() < 0.32,
        positionLabel: posLabels[drawnCards.length] || `第 ${drawnCards.length + 1} 牌`,
        isFlipped: false,
        drawnByGesture: 'PINCH',
      };
      setSpreadMode('FREE');
      setDrawnCards((prev) => [...prev, newCard]);
      mysticAudio.playDraw();
      triggerBurst(cursor.active ? cursor.x : 0.5, cursor.active ? cursor.y : 0.45, '#c084fc');
      showToast(`🤏 已抽取第 ${drawnCards.length + 1} 张灵犀牌`);
    },
    [cursor, deck, drawnCards, showToast, triggerBurst]
  );

  // Action: Gesture-specific spread draws
  const executeGestureAction = useCallback(
    (gesture: GestureType) => {
      if (gesture === 'OPEN_PALM') {
        handleShuffleReset();
        return;
      }

      if (gesture === 'PINCH') {
        const recentHover =
          performance.now() - lastHoveredIdxRef.current.time < 600
            ? lastHoveredIdxRef.current.idx
            : null;
        const idx =
          hoveredDeckIdx !== null
            ? hoveredDeckIdx
            : recentHover !== null
              ? recentHover
              : Math.floor(deck.length / 2);
        handleDrawSingleFromDeck(idx);
        return;
      }

      if (gesture === 'FIST') {
        const picked = pickRandomCards(1, new Set());
        if (picked[0]) {
          setSpreadMode('SINGLE_FIST');
          setDrawnCards([
            {
              card: picked[0],
              isReversed: Math.random() < 0.3,
              positionLabel: '命运决断 · 神谕单牌',
              isFlipped: true,
              drawnByGesture: 'FIST',
            },
          ]);
          setSelectedDetailIdx(0);
          mysticAudio.playFlip();
          triggerBurst(0.5, 0.52, '#f97316');
          showToast(`✊ 拳印神谕：抽中「${picked[0].name}」`);
        }
        return;
      }

      if (gesture === 'VICTORY') {
        const picked = pickRandomCards(2, new Set());
        if (picked.length === 2) {
          setSpreadMode('LOVE_VICTORY');
          setDrawnCards([
            {
              card: picked[0],
              isReversed: Math.random() < 0.28,
              positionLabel: '情感镜像 · 你的心境',
              isFlipped: true,
              drawnByGesture: 'VICTORY',
            },
            {
              card: picked[1],
              isReversed: Math.random() < 0.28,
              positionLabel: '情感镜像 · 羁绊与回应',
              isFlipped: true,
              drawnByGesture: 'VICTORY',
            },
          ]);
          setSelectedDetailIdx(0);
          mysticAudio.playFlip();
          triggerBurst(0.5, 0.52, '#f472b6');
          showToast('✌️ 双生情感牌阵已开启，爱与羁绊正在显化');
        }
        return;
      }

      if (gesture === 'THREE_FINGERS') {
        const picked = pickRandomCards(3, new Set());
        if (picked.length === 3) {
          setSpreadMode('TRINITY_THREE');
          const labels = ['过去 · 因果根源', '现在 · 核心处境', '未来 · 能量显化'];
          setDrawnCards(
            picked.map((c, i) => ({
              card: c,
              isReversed: Math.random() < 0.3,
              positionLabel: labels[i],
              isFlipped: true,
              drawnByGesture: 'THREE_FINGERS',
            }))
          );
          setSelectedDetailIdx(0);
          mysticAudio.playRevealAll();
          triggerBurst(0.5, 0.52, '#34d399');
          showToast('🤟 圣三角「时间之流」三牌阵已展开');
        }
        return;
      }

      if (gesture === 'THUMBS_UP') {
        if (drawnCards.length === 0) {
          showToast('祭坛暂无卡牌，先用 ✊ / ✌️ / 🤟 / 🤏 抽牌吧');
          return;
        }
        setDrawnCards((prev) => prev.map((d) => ({ ...d, isFlipped: true })));
        mysticAudio.playRevealAll();
        triggerBurst(0.5, 0.55, '#facc15');
        showToast('👍 全部牌面已揭示，请查看下方深度详解');
        return;
      }

      if (gesture === 'PRAYER') {
        const picked = pickRandomCards(1, new Set());
        if (picked[0]) {
          setSpreadMode('PRAYER_ORACLE');
          setDrawnCards([
            {
              card: picked[0],
              isReversed: Math.random() < 0.25,
              positionLabel: '灵魂祈愿 · 共鸣神谕',
              isFlipped: true,
              drawnByGesture: 'PRAYER',
            },
          ]);
          setSelectedDetailIdx(0);
          mysticAudio.playRevealAll();
          triggerBurst(0.5, 0.52, '#fde68a');
          showToast(`🙏 双手合十共鸣：抽中「${picked[0].name}」`);
        }
        return;
      }

      if (gesture === 'TWO_HAND_SPREAD') {
        const picked = pickRandomCards(4, new Set());
        if (picked.length === 4) {
          setSpreadMode('MIND_BODY_SPIRIT');
          const labels = [
            '身体 · 现实状态',
            '情绪 · 潜意识流',
            '心智 · 信念视角',
            '灵性 · 综合指引',
          ];
          setDrawnCards(
            picked.map((c, i) => ({
              card: c,
              isReversed: Math.random() < 0.28,
              positionLabel: labels[i],
              isFlipped: true,
              drawnByGesture: 'TWO_HAND_SPREAD',
            }))
          );
          setSelectedDetailIdx(0);
          mysticAudio.playRevealAll();
          triggerBurst(0.5, 0.52, '#2dd4bf');
          showToast('👐 双手展开星穹，「身心灵四牌阵」已开启');
        }
      }
    },
    [
      deck.length,
      drawnCards.length,
      handleDrawSingleFromDeck,
      handleShuffleReset,
      hoveredDeckIdx,
      pickRandomCards,
      showToast,
      triggerBurst,
    ]
  );

  // Keep latest executeGestureAction in ref for RAF loop
  const executeRef = useRef(executeGestureAction);
  useEffect(() => {
    executeRef.current = executeGestureAction;
  }, [executeGestureAction]);

  // Hit-test index fingertip against fanned deck cards
  const updateHoveredCardFromCursor = useCallback((normX: number, normY: number) => {
    const px = normX * window.innerWidth;
    const py = normY * window.innerHeight;
    let foundIdx: number | null = null;
    for (let i = deckCardRefs.current.length - 1; i >= 0; i--) {
      const el = deckCardRefs.current[i];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) {
        foundIdx = i;
        break;
      }
    }
    setHoveredDeckIdx(foundIdx);
    if (foundIdx !== null) {
      lastHoveredIdxRef.current = { idx: foundIdx, time: performance.now() };
    }
  }, []);

  // Start / Stop Camera
  const toggleCamera = async () => {
    if (cameraActive) {
      streamRef.current?.getTracks().forEach((t) => {
        t.stop();
      });
      streamRef.current = null;
      setCameraActive(false);
      setCurrentGesture('NONE');
      setDwellProgress(0);
      setCursor((c) => ({ ...c, active: false }));
      return;
    }

    setCameraLoading(true);
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 },
      });
      streamRef.current = stream;
      const landmarker = await createHandLandmarker();
      landmarkerRef.current = landmarker;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
      showToast('✨ 灵犀摄像头已连接，请在镜头前做出手势');
    } catch (err) {
      console.error(err);
      setCameraError('无法开启摄像头或加载模型，您仍可使用下方手势快捷按钮进行占卜。');
      streamRef.current?.getTracks().forEach((t) => {
        t.stop();
      });
      streamRef.current = null;
    } finally {
      setCameraLoading(false);
    }
  };

  // Detection loop when cameraActive
  useEffect(() => {
    if (!cameraActive) return;
    let rafId = 0;
    let lastVideoTime = -1;

    const loop = () => {
      const video = videoRef.current;
      const landmarker = landmarkerRef.current;
      if (video && landmarker && video.readyState >= 2) {
        if (video.currentTime !== lastVideoTime) {
          lastVideoTime = video.currentTime;
          const result = landmarker.detectForVideo(video, performance.now());
          const hands = result.landmarks || [];
          const landmarks = hands[0] || null;

          if (landmarks) {
            const now = performance.now();
            const gesture = classifyDualHandGesture(hands);
            const info = GESTURE_CATALOG[gesture];
            setCurrentGesture(gesture);

            // Wrist horizontal swipe detection (left/right wave)
            const wristX = 1 - landmarks[0].x;
            const dt = now - swipeRef.current.lastTime;
            if (dt > 0 && dt < 220 && now >= swipeRef.current.cooldownUntil) {
              const vx = (wristX - swipeRef.current.lastX) / (dt / 1000);
              if (Math.abs(vx) > 1.55 && gesture !== 'FIST' && gesture !== 'PINCH') {
                swipeRef.current.cooldownUntil = now + SWIPE_COOLDOWN_MS;
                const dir = vx > 0 ? 1 : -1;
                setDrawnCards((currDrawn) => {
                  if (currDrawn.length > 1 && currDrawn.every((d) => d.isFlipped)) {
                    setSelectedDetailIdx(
                      (prev) => (prev + dir + currDrawn.length) % currDrawn.length
                    );
                    mysticAudio.playDraw();
                  } else {
                    setHoveredDeckIdx((prev) => {
                      const base = prev === null ? Math.floor(deck.length / 2) : prev;
                      return Math.max(0, Math.min(deck.length - 1, base + dir));
                    });
                  }
                  return currDrawn;
                });
              }
            }
            swipeRef.current.lastX = wristX;
            swipeRef.current.lastTime = now;

            // Smooth mirrored index fingertip (EMA)
            const tip = landmarks[8];
            const rawX = Math.min(1, Math.max(0, 1 - tip.x));
            const rawY = Math.min(1, Math.max(0, tip.y));
            const sx = smoothCursorRef.current.x * 0.55 + rawX * 0.45;
            const sy = smoothCursorRef.current.y * 0.55 + rawY * 0.45;
            smoothCursorRef.current = { x: sx, y: sy };
            setCursor({ x: sx, y: sy, active: true, color: info.color });
            updateHoveredCardFromCursor(sx, sy);

            // Dwell trigger with flicker grace period & cooldown
            if (gesture !== 'NONE' && gesture !== 'POINTING') {
              const targetDwell = gesture === 'PINCH' ? PINCH_DWELL_MS : sensitivityRef.current;
              const d = dwellRef.current;

              if (d.gesture === gesture) {
                d.lastSeen = now;
                if (!d.triggered && now >= d.cooldownUntil) {
                  const elapsed = now - d.start;
                  const pct = Math.min(100, Math.round((elapsed / targetDwell) * 100));
                  setDwellProgress(pct);
                  if (elapsed >= targetDwell) {
                    d.triggered = true;
                    d.cooldownUntil = now + COOLDOWN_MS;
                    executeRef.current(gesture);
                  }
                }
              } else if (now - d.lastSeen > FLICKER_GRACE_MS || d.gesture === 'NONE') {
                dwellRef.current = {
                  gesture,
                  start: now,
                  lastSeen: now,
                  triggered: false,
                  cooldownUntil: d.cooldownUntil,
                };
                setDwellProgress(0);
              }
            } else {
              if (now - dwellRef.current.lastSeen > FLICKER_GRACE_MS) {
                dwellRef.current = {
                  ...dwellRef.current,
                  gesture: 'NONE',
                  start: 0,
                  triggered: false,
                };
                setDwellProgress(0);
              }
            }
          } else {
            const now = performance.now();
            if (now - dwellRef.current.lastSeen > FLICKER_GRACE_MS) {
              setCurrentGesture('NONE');
              setDwellProgress(0);
              dwellRef.current.gesture = 'NONE';
            }
            setCursor((c) => ({ ...c, active: false }));
          }
        }
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [cameraActive, updateHoveredCardFromCursor, deck.length]);

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => {
        t.stop();
      });
    };
  }, []);

  // Keyboard shortcuts 1-5 for quick testing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;
      if (e.key === '1') executeRef.current('FIST');
      if (e.key === '2') executeRef.current('VICTORY');
      if (e.key === '3') executeRef.current('THREE_FINGERS');
      if (e.key === '4') executeRef.current('THUMBS_UP');
      if (e.key === '5' || e.key === 'r') executeRef.current('OPEN_PALM');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allFlipped = drawnCards.length > 0 && drawnCards.every((d) => d.isFlipped);

  const synthesis = useMemo(() => {
    if (!allFlipped) return null;
    return synthesizeDivination(drawnCards, spreadMode, question);
  }, [allFlipped, drawnCards, spreadMode, question]);

  const activeGestureInfo = GESTURE_CATALOG[currentGesture];

  return (
    <div className="relative min-h-screen w-full bg-[#06040e] text-slate-100 overflow-x-hidden selection:bg-amber-500/30">
      {/* Ambient Cosmic Nebulas */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(91, 33, 182, 0.22), transparent 45%), radial-gradient(circle at 80% 30%, rgba(217, 119, 6, 0.14), transparent 45%), radial-gradient(circle at 50% 85%, rgba(56, 189, 248, 0.12), transparent 50%)',
        }}
      />

      {/* Particle & Starfield Canvas */}
      <MysticCanvas cursor={cursor} burstTrigger={burstTrigger} />

      {/* Glowing Hand Pointer Indicator */}
      {cursor.active && (
        <div
          className="fixed z-40 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
          style={{
            left: `${cursor.x * 100}%`,
            top: `${cursor.y * 100}%`,
          }}
        >
          <div
            className="w-8 h-8 rounded-full border-2 flex items-center justify-center backdrop-blur-xs"
            style={{
              borderColor: cursor.color,
              boxShadow: `0 0 20px ${cursor.color}`,
              backgroundColor: `${cursor.color}25`,
            }}
          >
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#fef3c7' }} />
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#130d24]/90 border border-amber-400/50 text-amber-100 text-sm shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 py-6 pb-20 flex flex-col gap-6">
        {/* Header Bar */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-amber-500/20 pb-5">
          <div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <h1 className="text-2xl sm:text-3xl font-bold tracking-wider bg-gradient-to-r from-amber-200 via-yellow-400 to-purple-300 bg-clip-text text-transparent">
                ARCANA GESTURE · 星穹手势塔罗
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              以手势感应二十二张大阿卡纳 · ✊ 决断单牌 · ✌️ 情感双生 · 🤟 时间三牌阵 · 🖐️ 洗牌 · 👍
              揭示详解
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleCamera}
              disabled={cameraLoading}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border ${
                cameraActive
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30'
                  : 'bg-amber-500/20 border-amber-400/50 text-amber-100 hover:bg-amber-500/30 shadow-lg shadow-amber-500/10'
              }`}
            >
              {cameraActive ? <CameraOff className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
              {cameraLoading
                ? '正在唤醒灵犀视觉...'
                : cameraActive
                  ? '关闭手势摄像头'
                  : '开启手势摄像头'}
            </button>

            <button
              onClick={() => {
                const next = !muted;
                setMuted(next);
                mysticAudio.setMuted(next);
              }}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 transition-colors cursor-pointer"
              title={muted ? '开启星穹音效' : '静音'}
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-slate-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-300" />
              )}
            </button>

            <button
              onClick={handleShuffleReset}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 transition-colors cursor-pointer"
              title="重新洗牌 (快捷键 5)"
            >
              <RotateCcw className="w-4 h-4 text-amber-300" />
              洗牌
            </button>
          </div>
        </header>

        {/* Camera Error Banner */}
        {cameraError && (
          <div className="px-4 py-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs sm:text-sm">
            {cameraError}
          </div>
        )}

        {/* Question / Intent Input */}
        <section className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center bg-white/[0.03] border border-amber-500/20 rounded-2xl p-3.5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-amber-300 text-sm font-medium shrink-0 px-1">
            <Wand2 className="w-4 h-4" />
            <span>占卜意向</span>
          </div>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="默念并输入你的问题（例如：近期工作转折如何？这段关系会怎样发展？）"
            className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400/60"
          />
          <div className="flex flex-wrap gap-1.5">
            {['今日综合运势', '感情与桃花走向', '事业/学业抉择'].map((preset) => (
              <button
                key={preset}
                onClick={() => setQuestion(preset)}
                className="px-2.5 py-1.5 rounded-lg text-xs bg-amber-500/10 hover:bg-amber-500/25 border border-amber-400/25 text-amber-200 transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </section>

        {/* Fanned 22-Card Cosmic Deck */}
        <section className="relative pt-2 pb-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs uppercase tracking-widest text-amber-300/80 flex items-center gap-1.5">
              <Hand className="w-3.5 h-3.5" />
              星穹牌阵（单指 ☝️ 悬停 + 捏合 🤏 抽牌，或直接点击牌背）
            </span>
            <span className="text-xs text-slate-400">
              78 张全牌库（展示 22 灵犀位）· 已抽 {drawnCards.length} 张
            </span>
          </div>

          <div
            className={`relative h-44 sm:h-48 flex items-center justify-center transition-all duration-500 ${
              isShuffling ? 'scale-90 opacity-40 rotate-6' : 'scale-100 opacity-100'
            }`}
          >
            {deck.map((card, idx) => {
              const mid = (deck.length - 1) / 2;
              const offset = idx - mid;
              const angle = offset * 3.1;
              const translateX = offset * 24;
              const translateY = Math.abs(offset) * Math.abs(offset) * 0.28;
              const isDrawn = drawnCards.some((d) => d.card.id === card.id);
              const isHovered = hoveredDeckIdx === idx;

              return (
                <div
                  key={card.id}
                  ref={(el) => {
                    deckCardRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoveredDeckIdx(idx)}
                  onMouseLeave={() => setHoveredDeckIdx(null)}
                  onClick={() => handleDrawSingleFromDeck(idx)}
                  className={`absolute w-20 h-28 sm:w-24 sm:h-34 rounded-lg cursor-pointer transition-all duration-200 select-none ${
                    isDrawn ? 'opacity-15 pointer-events-none -translate-y-8' : ''
                  }`}
                  style={{
                    transform: `translateX(${translateX}px) translateY(${
                      isHovered ? translateY - 22 : translateY
                    }px) rotate(${angle}deg) scale(${isHovered ? 1.12 : 1})`,
                    zIndex: isHovered ? 40 : idx + 1,
                    boxShadow: isHovered
                      ? '0 0 24px rgba(251, 191, 36, 0.65)'
                      : '0 6px 16px rgba(0,0,0,0.6)',
                  }}
                >
                  <div className="w-full h-full rounded-lg overflow-hidden border border-amber-400/50">
                    <TarotCardBack />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sensitivity & Dual-Hand Hint Strip */}
        <section className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>手势灵敏度：</span>
            {[
              { label: '极速 220ms', ms: 220 },
              { label: '标准 360ms', ms: 360 },
              { label: '沉稳 550ms', ms: 550 },
            ].map((opt) => (
              <button
                key={opt.ms}
                onClick={() => setSensitivityMs(opt.ms)}
                className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                  sensitivityMs === opt.ms
                    ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                    : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div>支持双手仪式：🙏 合十祈愿 · 👐 双手拉开四牌阵 · 👋 左右挥手切换牌位</div>
        </section>

        {/* Gesture & Spread Quick Control Bar (Always accessible with or without camera) */}
        <section className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {(
            [
              { g: 'FIST', keyHint: '1', title: '✊ 拳印 · 命运单牌', sub: '事业/决断神谕' },
              { g: 'VICTORY', keyHint: '2', title: '✌️ 比耶 · 情感双生', sub: '爱情与羁绊占卜' },
              {
                g: 'THREE_FINGERS',
                keyHint: '3',
                title: '🤟 三指 · 时间之流',
                sub: '过去/现在/未来',
              },
              {
                g: 'PRAYER',
                keyHint: '🙏',
                title: '🙏 合十 · 灵魂祈愿',
                sub: '双手合十共鸣单牌',
              },
              {
                g: 'TWO_HAND_SPREAD',
                keyHint: '👐',
                title: '👐 双掌 · 身心灵阵',
                sub: '四维能量校准',
              },
              { g: 'THUMBS_UP', keyHint: '4', title: '👍 点赞 · 揭示详解', sub: '翻开全牌并解盘' },
              { g: 'OPEN_PALM', keyHint: '5', title: '🖐️ 张手 · 洗牌重置', sub: '清空牌阵重洗' },
            ] as { g: GestureType; keyHint: string; title: string; sub: string }[]
          ).map((item) => {
            const info = GESTURE_CATALOG[item.g];
            const isActive = currentGesture === item.g;
            return (
              <button
                key={item.g}
                onClick={() => executeGestureAction(item.g)}
                className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500/20 border-amber-300 shadow-lg shadow-amber-500/20'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-semibold" style={{ color: info.color }}>
                    {item.title}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-400">
                    {item.keyHint}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1">{item.sub}</div>
              </button>
            );
          })}
          <button
            onClick={() => {
              const picked = pickRandomCards(3, new Set());
              if (picked.length === 3) {
                setSpreadMode('CHOICE_THREE');
                const labels = ['方案 A · 能量走向', '方案 B · 能量走向', '核心抉择 · 宇宙建议'];
                setDrawnCards(
                  picked.map((c, i) => ({
                    card: c,
                    isReversed: Math.random() < 0.28,
                    positionLabel: labels[i],
                    isFlipped: true,
                    drawnByGesture: 'CHOICE',
                  }))
                );
                setSelectedDetailIdx(0);
                mysticAudio.playRevealAll();
                triggerBurst(0.5, 0.52, '#a78bfa');
                showToast('⚖️ 二选一决策牌阵已展开');
              }
            }}
            className="text-left p-3 rounded-xl border bg-white/[0.03] hover:bg-white/[0.08] border-white/10 transition-all cursor-pointer col-span-2 sm:col-span-4 lg:col-span-7 flex items-center justify-between"
          >
            <div>
              <span className="text-xs sm:text-sm font-semibold text-violet-300">
                ⚖️ 二选一决策牌阵（方案 A vs 方案 B + 核心建议）
              </span>
              <span className="text-[11px] text-slate-400 ml-3">
                适合面临工作机会、感情选择、人生分岔路口时快速对比推演
              </span>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-violet-500/20 border border-violet-400/30 text-violet-200">
              立即起卦
            </span>
          </button>
        </section>

        {/* Divination Altar (Drawn Cards Stage) */}
        <section className="min-h-[300px] rounded-3xl bg-gradient-to-b from-purple-950/25 via-[#0e091d]/70 to-black/60 border border-amber-500/25 p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <TarotMagicCircle
            accentColor={activeGestureInfo.color}
            active={cameraActive || drawnCards.length > 0}
          />
          {drawnCards.length === 0 ? (
            <div className="text-center max-w-md space-y-3 py-8">
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-400/30 flex items-center justify-center animate-float-slow">
                <Sparkles className="w-6 h-6 text-amber-300" />
              </div>
              <h2 className="text-lg font-semibold text-amber-100">占卜祭坛已就绪</h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                对着摄像头比出 <span className="text-orange-300">✊ 握拳</span>、
                <span className="text-pink-300">✌️ 比耶</span>、
                <span className="text-emerald-300">🤟 三指</span>，或用
                <span className="text-sky-300"> ☝️ 食指选牌 + 🤏 捏合抽牌</span>
                ；也可直接点击上方牌背或手势卡片。
              </p>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center gap-6">
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                {drawnCards.map((drawn, idx) => (
                  <TarotCard3D
                    key={drawn.card.id}
                    drawn={drawn}
                    isSelected={selectedDetailIdx === idx}
                    onFlip={() => {
                      setDrawnCards((prev) =>
                        prev.map((d, i) => (i === idx ? { ...d, isFlipped: true } : d))
                      );
                      setSelectedDetailIdx(idx);
                      mysticAudio.playFlip();
                      triggerBurst(0.5, 0.55, drawn.card.accentColor);
                    }}
                    onSelectForDetail={() => setSelectedDetailIdx(idx)}
                  />
                ))}
              </div>

              {!allFlipped && (
                <button
                  onClick={() => executeGestureAction('THUMBS_UP')}
                  className="px-5 py-2 rounded-full bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/50 text-amber-100 text-sm font-medium flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-amber-300" />
                  一键揭示全部牌面并查看详解 (或比 👍)
                </button>
              )}
            </div>
          )}
        </section>

        {/* Detailed Divination Synthesis & Card Breakdown */}
        {synthesis && drawnCards.length > 0 && (
          <section className="rounded-3xl bg-[#0e091f]/90 border border-amber-400/30 p-6 sm:p-8 shadow-2xl space-y-6 backdrop-blur-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-amber-400">
                  {synthesis.spreadTitle}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-amber-100 mt-1">
                  星穹占卜详解 · {synthesis.energySignature}
                </h2>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-purple-500/15 border border-purple-400/30 text-xs text-purple-200">
                主导元素：
                <span className="font-semibold text-amber-200">
                  {synthesis.dominantElement.label}
                </span>
              </div>
            </div>

            {/* Core Synthesis */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-transparent border border-amber-400/20">
              <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm mb-2">
                <Compass className="w-4 h-4" />
                <span>牌阵总览与核心神谕</span>
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {synthesis.coreMessage}
              </p>
              <p className="text-xs text-slate-400 mt-2">{synthesis.dominantElement.desc}</p>
            </div>

            {/* Love & Career Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-400/20 space-y-2">
                <div className="flex items-center gap-2 text-rose-300 font-semibold text-sm">
                  <Heart className="w-4 h-4" />
                  <span>情感与人际解析</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                  {synthesis.loveInsight}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-sky-500/5 border border-sky-400/20 space-y-2">
                <div className="flex items-center gap-2 text-sky-300 font-semibold text-sm">
                  <Briefcase className="w-4 h-4" />
                  <span>事业、学业与行动场域</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                  {synthesis.careerInsight}
                </p>
              </div>
            </div>

            {/* Individual Card Deep Dive Tabs */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap gap-2">
                {drawnCards.map((d, idx) => (
                  <button
                    key={d.card.id}
                    onClick={() => setSelectedDetailIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                      selectedDetailIdx === idx
                        ? 'bg-amber-500/25 border-amber-300 text-amber-100'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {d.positionLabel}：{d.card.name}（{d.isReversed ? '逆位' : '正位'}）
                  </button>
                ))}
              </div>

              {drawnCards[selectedDetailIdx] &&
                (() => {
                  const d = drawnCards[selectedDetailIdx];
                  const info = d.isReversed ? d.card.reversed : d.card.upright;
                  return (
                    <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-base font-bold text-amber-200">
                          {d.card.numeral}. {d.card.name} · {d.card.nameEn}
                          <span className="ml-2 text-xs font-normal text-slate-400">
                            ({d.card.astrology})
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {info.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="px-2 py-0.5 rounded-md text-[11px] bg-amber-500/15 text-amber-200 border border-amber-400/25"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">{info.summary}</p>
                      <div className="text-xs sm:text-sm text-emerald-300/90 bg-emerald-500/10 border border-emerald-400/20 rounded-xl px-3.5 py-2.5">
                        ✨ <strong>行动指引：</strong> {info.advice}
                      </div>
                    </div>
                  );
                })()}
            </div>
          </section>
        )}
      </div>

      {/* Hidden Video Element for Background Hand Tracking (No visible camera preview) */}
      <video
        ref={videoRef}
        playsInline
        muted
        className="fixed -left-[9999px] top-0 w-1 h-1 opacity-0 pointer-events-none"
      />

      {/* Compact Gesture Status Pill (No video feed) */}
      {cameraActive && (
        <div className="fixed bottom-4 right-4 z-40 w-60 rounded-2xl border border-amber-400/40 bg-[#0b0718]/90 px-3.5 py-2.5 backdrop-blur-md shadow-2xl space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-amber-100">
            <span>
              {activeGestureInfo.emoji} {activeGestureInfo.label}
            </span>
            <span className="text-[10px] text-emerald-300">灵犀感应中</span>
          </div>
          <div className="text-[11px] text-slate-400 truncate">{activeGestureInfo.actionDesc}</div>
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full transition-all duration-75 rounded-full"
              style={{
                width: `${dwellProgress}%`,
                backgroundColor: activeGestureInfo.color,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
