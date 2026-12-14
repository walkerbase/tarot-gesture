import { FilesetResolver, HandLandmarker, type NormalizedLandmark } from '@mediapipe/tasks-vision';

export type GestureType =
  | 'NONE'
  | 'OPEN_PALM'
  | 'POINTING'
  | 'PINCH'
  | 'VICTORY'
  | 'FIST'
  | 'THREE_FINGERS'
  | 'THUMBS_UP'
  | 'PRAYER'
  | 'TWO_HAND_SPREAD';

export interface GestureInfo {
  type: GestureType;
  label: string;
  emoji: string;
  actionDesc: string;
  color: string;
}

export const GESTURE_CATALOG: Record<GestureType, GestureInfo> = {
  NONE: {
    type: 'NONE',
    label: '等待感应',
    emoji: '✨',
    actionDesc: '请将手掌置于摄像头前，或使用下方手势按钮',
    color: '#94a3b8',
  },
  OPEN_PALM: {
    type: 'OPEN_PALM',
    label: '五指张开 · 洗牌展开',
    emoji: '🖐️',
    actionDesc: '重新洗牌并展开22张大阿卡纳星阵',
    color: '#fbbf24',
  },
  POINTING: {
    type: 'POINTING',
    label: '单指灵犀 · 移动选牌',
    emoji: '☝️',
    actionDesc: '移动食指悬停在任意牌背上，准备抽取',
    color: '#38bdf8',
  },
  PINCH: {
    type: 'PINCH',
    label: '指尖捏合 · 精准抽牌',
    emoji: '🤏',
    actionDesc: '抽取当前悬停高亮的塔罗牌',
    color: '#c084fc',
  },
  VICTORY: {
    type: 'VICTORY',
    label: '双指比耶 · 情感占卜',
    emoji: '✌️',
    actionDesc: '感应桃花与羁绊，抽取「情感双生」双牌阵',
    color: '#f472b6',
  },
  FIST: {
    type: 'FIST',
    label: '紧握拳印 · 命运决断',
    emoji: '✊',
    actionDesc: '凝聚意志，抽取「事业/抉择」神谕单牌',
    color: '#f97316',
  },
  THREE_FINGERS: {
    type: 'THREE_FINGERS',
    label: '三指圣徽 · 时间之流',
    emoji: '🤟',
    actionDesc: '抽取「过去 · 现在 · 未来」三牌阵',
    color: '#34d399',
  },
  THUMBS_UP: {
    type: 'THUMBS_UP',
    label: '竖起拇指 · 揭示详解',
    emoji: '👍',
    actionDesc: '翻开所有已抽卡牌并生成深度占卜解析',
    color: '#facc15',
  },
  PRAYER: {
    type: 'PRAYER',
    label: '双手合十 · 灵魂祈愿',
    emoji: '🙏',
    actionDesc: '虔诚合十共鸣，抽取「灵魂启示」单牌神谕',
    color: '#fde68a',
  },
  TWO_HAND_SPREAD: {
    type: 'TWO_HAND_SPREAD',
    label: '双手展开 · 身心灵四牌阵',
    emoji: '👐',
    actionDesc: '双掌拉开星穹，开启「身·情·心·灵」四维校准',
    color: '#2dd4bf',
  },
};

function dist(a: NormalizedLandmark, b: NormalizedLandmark): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function isFingerExtended(
  landmarks: NormalizedLandmark[],
  tipIdx: number,
  pipIdx: number,
  mcpIdx: number
): boolean {
  const wrist = landmarks[0];
  const tipDist = dist(wrist, landmarks[tipIdx]);
  const pipDist = dist(wrist, landmarks[pipIdx]);
  const mcpDist = dist(wrist, landmarks[mcpIdx]);
  return tipDist > pipDist * 1.01 && tipDist > mcpDist * 1.06;
}

export function classifyHandGesture(landmarks: NormalizedLandmark[]): GestureType {
  if (!landmarks || landmarks.length < 21) return 'NONE';

  const wrist = landmarks[0];
  const thumbTip = landmarks[4];
  const thumbIp = landmarks[3];
  const indexTip = landmarks[8];
  const indexMcp = landmarks[5];
  const pinkyMcp = landmarks[17];

  // Hand scale reference (palm width / height)
  const palmSize = Math.max(dist(wrist, indexMcp), dist(indexMcp, pinkyMcp), 0.08);

  const indexExt = isFingerExtended(landmarks, 8, 6, 5);
  const middleExt = isFingerExtended(landmarks, 12, 10, 9);
  const ringExt = isFingerExtended(landmarks, 16, 14, 13);
  const pinkyExt = isFingerExtended(landmarks, 20, 18, 17);

  // Thumb extension relative to index MCP & pinky MCP
  const thumbExt =
    dist(thumbTip, pinkyMcp) > dist(thumbIp, pinkyMcp) * 1.06 &&
    dist(thumbTip, indexMcp) > palmSize * 0.38;

  // Pinch detection: thumb tip & index tip close
  const pinchDist = dist(thumbTip, indexTip);
  if (pinchDist < palmSize * 0.45 && !ringExt && !pinkyExt) {
    return 'PINCH';
  }

  const extendedCount = [indexExt, middleExt, ringExt, pinkyExt].filter(Boolean).length;

  // Thumbs up: thumb extended upward (smaller y than wrist & IP), all 4 fingers curled
  if (extendedCount === 0 && thumbTip.y < thumbIp.y - 0.012 && thumbTip.y < indexMcp.y + 0.02) {
    return 'THUMBS_UP';
  }

  // Fist: all 4 fingers curled
  if (extendedCount === 0) {
    return 'FIST';
  }

  // Open palm: 4 fingers extended (and thumb usually extended)
  if (extendedCount === 4 && thumbExt) {
    return 'OPEN_PALM';
  }
  if (extendedCount === 4) {
    return 'OPEN_PALM';
  }

  // Pointing: only index extended
  if (indexExt && !middleExt && !ringExt && !pinkyExt) {
    return 'POINTING';
  }

  // Victory / Peace: index + middle extended
  if (indexExt && middleExt && !ringExt && !pinkyExt) {
    return 'VICTORY';
  }

  // Three fingers or ILY (index+middle+ring OR thumb+index+pinky)
  if (
    (indexExt && middleExt && ringExt && !pinkyExt) ||
    (thumbExt && indexExt && !middleExt && !ringExt && pinkyExt)
  ) {
    return 'THREE_FINGERS';
  }

  return 'NONE';
}

export function classifyDualHandGesture(hands: NormalizedLandmark[][]): GestureType {
  if (!hands || hands.length === 0) return 'NONE';
  if (hands.length >= 2) {
    const h1 = hands[0];
    const h2 = hands[1];
    const wristDist = dist(h1[0], h2[0]);
    const centerDist = dist(h1[9], h2[9]);
    const tipDist = dist(h1[12], h2[12]);

    // 双手合十：两手掌心与指尖靠近，且中指高于手腕
    if (
      wristDist < 0.22 &&
      centerDist < 0.18 &&
      tipDist < 0.18 &&
      h1[12].y < h1[0].y &&
      h2[12].y < h2[0].y
    ) {
      return 'PRAYER';
    }

    // 双手展开：两只手均张开且水平距离明显拉开
    const g1 = classifyHandGesture(h1);
    const g2 = classifyHandGesture(h2);
    if (g1 === 'OPEN_PALM' && g2 === 'OPEN_PALM' && Math.abs(h1[0].x - h2[0].x) > 0.36) {
      return 'TWO_HAND_SPREAD';
    }
  }

  return classifyHandGesture(hands[0]);
}

let cachedLandmarker: HandLandmarker | null = null;

export async function createHandLandmarker(): Promise<HandLandmarker> {
  if (cachedLandmarker) return cachedLandmarker;

  const vision = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm'
  );

  cachedLandmarker = await HandLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
      delegate: 'GPU',
    },
    runningMode: 'VIDEO',
    numHands: 2,
    minHandDetectionConfidence: 0.45,
    minHandPresenceConfidence: 0.45,
    minTrackingConfidence: 0.45,
  });

  return cachedLandmarker;
}
