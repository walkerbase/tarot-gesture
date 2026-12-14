import type React from 'react';
import type { SuitType } from '../data/minorArcana';
import type { TarotCardData } from '../data/tarotDeck';

interface TarotCardArtProps {
  card: TarotCardData;
}

const renderMotif = (id: number, color: string) => {
  switch (id) {
    case 0: // 愚者 - 太阳、悬崖与白玫瑰星芒
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <circle cx="100" cy="65" r="20" fill={color} fillOpacity="0.15" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1={100 + 25 * Math.cos((a * Math.PI) / 180)}
              y1={65 + 25 * Math.sin((a * Math.PI) / 180)}
              x2={100 + 36 * Math.cos((a * Math.PI) / 180)}
              y2={65 + 36 * Math.sin((a * Math.PI) / 180)}
            />
          ))}
          <path d="M 30 180 L 95 130 L 115 150 L 170 180" fill={color} fillOpacity="0.08" />
          <circle cx="100" cy="110" r="7" />
          <path d="M 85 110 Q 100 92 115 110 Q 100 128 85 110 Z" />
        </g>
      );
    case 1: // 魔术师 - 无限符号与四元素权杖
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <path d="M 70 68 C 70 54, 95 54, 100 68 C 105 82, 130 82, 130 68 C 130 54, 105 54, 100 68 C 95 82, 70 82, 70 68 Z" />
          <line x1="100" y1="88" x2="100" y2="168" strokeWidth="2.2" />
          <polygon points="100,82 95,94 105,94" fill={color} />
          <polygon points="62,128 70,115 78,128" />
          <circle cx="132" cy="122" r="8" />
          <rect x="64" y="148" width="12" height="12" transform="rotate(45 70 154)" />
          <path d="M 124 148 L 140 160 M 140 148 L 124 160" />
        </g>
      );
    case 2: // 女祭司 - 双柱、新月与智慧卷轴
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <rect x="48" y="55" width="14" height="118" rx="2" fill={color} fillOpacity="0.08" />
          <rect x="138" y="55" width="14" height="118" rx="2" fill={color} fillOpacity="0.22" />
          <circle cx="100" cy="92" r="18" />
          <path d="M 72 92 A 18 18 0 0 0 72 118" />
          <path d="M 128 92 A 18 18 0 0 1 128 118" />
          <path
            d="M 85 150 A 18 18 0 0 0 115 150 A 14 14 0 0 1 85 150 Z"
            fill={color}
            fillOpacity="0.3"
          />
        </g>
      );
    case 3: // 皇后 - 金星符号与麦穗皇冠
      return (
        <g stroke={color} fill="none" strokeWidth="1.7">
          <circle cx="100" cy="95" r="24" fill={color} fillOpacity="0.12" />
          <line x1="100" y1="119" x2="100" y2="165" />
          <line x1="82" y1="142" x2="118" y2="142" />
          <path d="M 65 62 L 78 48 L 90 60 L 100 44 L 110 60 L 122 48 L 135 62" />
          <circle cx="100" cy="95" r="8" fill={color} fillOpacity="0.4" />
        </g>
      );
    case 4: // 皇帝 - 王座、权杖与白羊角徽记
      return (
        <g stroke={color} fill="none" strokeWidth="1.7">
          <polygon points="100,48 142,88 128,165 72,165 58,88" fill={color} fillOpacity="0.08" />
          <circle cx="100" cy="100" r="16" />
          <line x1="100" y1="74" x2="100" y2="148" />
          <line x1="80" y1="130" x2="120" y2="130" />
          <path d="M 72 78 C 60 60, 82 52, 88 70" />
          <path d="M 128 78 C 140 60, 118 52, 112 70" />
        </g>
      );
    case 5: // 教皇 - 三重冠与交叉钥匙
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <line x1="100" y1="45" x2="100" y2="165" />
          <line x1="86" y1="62" x2="114" y2="62" />
          <line x1="80" y1="78" x2="120" y2="78" />
          <line x1="74" y1="94" x2="126" y2="94" />
          <circle cx="78" cy="145" r="11" />
          <circle cx="122" cy="145" r="11" />
          <line x1="86" y1="138" x2="116" y2="114" />
          <line x1="114" y1="138" x2="84" y2="114" />
        </g>
      );
    case 6: // 恋人 - 双生火焰与圣杯光环
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <circle cx="82" cy="112" r="26" fill={color} fillOpacity="0.1" />
          <circle cx="118" cy="112" r="26" fill={color} fillOpacity="0.1" />
          <circle cx="100" cy="64" r="14" fill={color} fillOpacity="0.25" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line
              key={a}
              x1={100 + 18 * Math.cos((a * Math.PI) / 180)}
              y1={64 + 18 * Math.sin((a * Math.PI) / 180)}
              x2={100 + 27 * Math.cos((a * Math.PI) / 180)}
              y2={64 + 27 * Math.sin((a * Math.PI) / 180)}
            />
          ))}
          <path d="M 100 148 L 88 164 L 100 174 L 112 164 Z" fill={color} fillOpacity="0.35" />
        </g>
      );
    case 7: // 战车 - 星穹华盖与双轮
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <rect x="64" y="60" width="72" height="78" rx="4" fill={color} fillOpacity="0.08" />
          <polygon
            points="100,45 106,58 120,58 109,67 113,80 100,72 87,80 91,67 80,58 94,58"
            fill={color}
            fillOpacity="0.35"
          />
          <circle cx="62" cy="148" r="16" />
          <circle cx="138" cy="148" r="16" />
          <circle cx="100" cy="114" r="10" />
        </g>
      );
    case 8: // 力量 - 无限光环与狮心太阳
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <path d="M 74 62 C 74 50, 96 50, 100 62 C 104 74, 126 74, 126 62 C 126 50, 104 50, 100 62 C 96 74, 74 74, 74 62 Z" />
          <circle cx="100" cy="120" r="32" fill={color} fillOpacity="0.1" />
          <polygon points="100,82 132,138 68,138" />
          <circle cx="100" cy="120" r="10" fill={color} fillOpacity="0.35" />
        </g>
      );
    case 9: // 隐士 - 六芒星提灯与山巅
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <path d="M 80 78 L 120 78 L 114 132 L 86 132 Z" fill={color} fillOpacity="0.1" />
          <line x1="100" y1="54" x2="100" y2="78" />
          <polygon points="100,90 112,112 88,112" />
          <polygon points="100,118 112,96 88,96" />
          <path d="M 35 174 L 82 138 L 105 154 L 135 130 L 165 174" />
        </g>
      );
    case 10: // 命运之轮 - 八辐命运轮盘
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <circle cx="100" cy="110" r="44" fill={color} fillOpacity="0.08" />
          <circle cx="100" cy="110" r="30" />
          <circle cx="100" cy="110" r="10" fill={color} fillOpacity="0.35" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1={100 + 10 * Math.cos((a * Math.PI) / 180)}
              y1={110 + 10 * Math.sin((a * Math.PI) / 180)}
              x2={100 + 44 * Math.cos((a * Math.PI) / 180)}
              y2={110 + 44 * Math.sin((a * Math.PI) / 180)}
            />
          ))}
        </g>
      );
    case 11: // 正义 - 利剑与天平
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <line x1="100" y1="48" x2="100" y2="170" strokeWidth="2.2" />
          <line x1="56" y1="90" x2="144" y2="90" />
          <path d="M 56 90 L 44 125 L 68 125 Z" fill={color} fillOpacity="0.15" />
          <path d="M 144 90 L 132 125 L 156 125 Z" fill={color} fillOpacity="0.15" />
          <line x1="84" y1="150" x2="116" y2="150" />
        </g>
      );
    case 12: // 倒吊人 - 倒置三角与觉醒光环
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <line x1="50" y1="56" x2="150" y2="56" strokeWidth="2.4" />
          <line x1="100" y1="56" x2="100" y2="128" />
          <polygon points="75,92 125,92 100,136" fill={color} fillOpacity="0.12" />
          <circle cx="100" cy="148" r="18" strokeDasharray="3 3" />
          <circle cx="100" cy="148" r="9" fill={color} fillOpacity="0.35" />
        </g>
      );
    case 13: // 死神 - 苍白月蚀与五瓣白玫瑰
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <circle cx="100" cy="108" r="34" fill={color} fillOpacity="0.06" />
          <circle cx="110" cy="108" r="28" fill="#090714" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx={100 + 18 * Math.cos((a * Math.PI) / 180)}
              cy={108 + 18 * Math.sin((a * Math.PI) / 180)}
              rx="8"
              ry="14"
              transform={`rotate(${a} ${100 + 18 * Math.cos((a * Math.PI) / 180)} ${108 + 18 * Math.sin((a * Math.PI) / 180)})`}
            />
          ))}
        </g>
      );
    case 14: // 节制 - 炼金双杯与流动之水
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <polygon points="56,74 84,74 70,98" fill={color} fillOpacity="0.2" />
          <polygon points="116,136 144,136 130,160" fill={color} fillOpacity="0.2" />
          <path d="M 74 96 C 95 100, 105 130, 126 136" strokeDasharray="4 2" />
          <polygon points="100,56 122,94 78,94" />
          <rect x="92" y="74" width="16" height="16" />
        </g>
      );
    case 15: // 恶魔 - 倒五芒星与锁链
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <circle cx="100" cy="108" r="40" />
          <polygon points="100,146 76,78 134,118 66,118 124,78" fill={color} fillOpacity="0.1" />
          <ellipse cx="78" cy="158" rx="12" ry="6" />
          <ellipse cx="122" cy="158" rx="12" ry="6" />
          <line x1="90" y1="158" x2="110" y2="158" />
        </g>
      );
    case 16: // 高塔 - 闪电劈开皇冠塔顶
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <rect x="78" y="88" width="44" height="82" fill={color} fillOpacity="0.1" />
          <path d="M 74 82 L 84 68 L 100 80 L 116 68 L 126 82" transform="rotate(-14 100 76)" />
          <polyline points="145,42 108,76 124,80 86,118" strokeWidth="2.4" />
        </g>
      );
    case 17: // 星星 - 八角大星与星河涟漪
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <path
            d="M 100 50 L 108 88 L 146 96 L 108 104 L 100 142 L 92 104 L 54 96 L 92 88 Z"
            fill={color}
            fillOpacity="0.22"
          />
          <circle cx="64" cy="64" r="3" fill={color} />
          <circle cx="136" cy="64" r="3" fill={color} />
          <path d="M 48 158 Q 74 148 100 158 T 152 158" />
          <path d="M 60 170 Q 80 162 100 170 T 140 170" />
        </g>
      );
    case 18: // 月亮 - 满月新月重影与双塔
      return (
        <g stroke={color} fill="none" strokeWidth="1.5">
          <circle cx="100" cy="84" r="28" fill={color} fillOpacity="0.14" />
          <path
            d="M 94 58 A 26 26 0 0 0 94 110 A 18 26 0 0 1 94 58 Z"
            fill={color}
            fillOpacity="0.25"
          />
          <rect x="48" y="122" width="18" height="48" />
          <rect x="134" y="122" width="18" height="48" />
          <path d="M 100 172 Q 92 146 100 124" />
        </g>
      );
    case 19: // 太阳 - 十六道光芒太阳
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <circle cx="100" cy="108" r="24" fill={color} fillOpacity="0.25" />
          <circle cx="100" cy="108" r="12" fill={color} fillOpacity="0.45" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i * 22.5 * Math.PI) / 180;
            const len = i % 2 === 0 ? 48 : 36;
            return (
              <line
                key={i}
                x1={100 + 28 * Math.cos(a)}
                y1={108 + 28 * Math.sin(a)}
                x2={100 + len * Math.cos(a)}
                y2={108 + len * Math.sin(a)}
              />
            );
          })}
        </g>
      );
    case 20: // 审判 - 天使号角与声波觉醒
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <polygon points="100,48 86,102 114,102" fill={color} fillOpacity="0.2" />
          <line x1="100" y1="102" x2="100" y2="152" />
          <line x1="78" y1="128" x2="122" y2="128" />
          <path d="M 60 156 A 45 20 0 0 1 140 156" />
          <path d="M 46 168 A 60 26 0 0 1 154 168" />
        </g>
      );
    default: // 世界 - 月桂花环与四方星辰
      return (
        <g stroke={color} fill="none" strokeWidth="1.6">
          <ellipse cx="100" cy="108" rx="34" ry="48" fill={color} fillOpacity="0.1" />
          <ellipse cx="100" cy="108" rx="26" ry="40" strokeDasharray="5 3" />
          <circle cx="100" cy="108" r="10" fill={color} fillOpacity="0.4" />
          <circle cx="52" cy="58" r="4" />
          <circle cx="148" cy="58" r="4" />
          <circle cx="52" cy="158" r="4" />
          <circle cx="148" cy="158" r="4" />
        </g>
      );
  }
};

const renderSuitSymbol = (suit: SuitType, cx: number, cy: number, scale: number, color: string) => {
  const t = `translate(${cx}, ${cy}) scale(${scale})`;
  switch (suit) {
    case 'Wands':
      return (
        <g transform={t} stroke={color} fill="none" strokeWidth="1.6">
          <line x1="0" y1="-16" x2="0" y2="18" strokeWidth="2.2" />
          <path
            d="M 0 -22 C -6 -15, -5 -8, 0 -5 C 5 -8, 6 -15, 0 -22 Z"
            fill={color}
            fillOpacity="0.35"
          />
          <line x1="-5" y1="2" x2="5" y2="-2" />
        </g>
      );
    case 'Cups':
      return (
        <g transform={t} stroke={color} fill="none" strokeWidth="1.6">
          <path
            d="M -12 -12 L 12 -12 C 12 4, 4 8, 0 8 C -4 8, -12 4, -12 -12 Z"
            fill={color}
            fillOpacity="0.22"
          />
          <line x1="0" y1="8" x2="0" y2="18" />
          <line x1="-8" y1="18" x2="8" y2="18" />
        </g>
      );
    case 'Swords':
      return (
        <g transform={t} stroke={color} fill="none" strokeWidth="1.6">
          <line x1="0" y1="-20" x2="0" y2="18" strokeWidth="2" />
          <polygon points="0,-23 -4,-15 4,-15" fill={color} fillOpacity="0.4" />
          <line x1="-10" y1="8" x2="10" y2="8" strokeWidth="2" />
          <circle cx="0" cy="18" r="2.5" fill={color} />
        </g>
      );
    case 'Pentacles':
      return (
        <g transform={t} stroke={color} fill="none" strokeWidth="1.5">
          <circle cx="0" cy="0" r="15" fill={color} fillOpacity="0.14" />
          <polygon points="0,-12 7,10 -11,-3 11,-3 -7,10" fill={color} fillOpacity="0.2" />
        </g>
      );
  }
};

const renderMinorMotif = (suit: SuitType, rank: number, color: string) => {
  // Court cards (11=Page, 12=Knight, 13=Queen, 14=King) get royal emblem + suit
  if (rank >= 11) {
    return (
      <g>
        {rank >= 13 && (
          <path
            d="M 74 62 L 84 48 L 100 60 L 116 48 L 126 62 Z"
            stroke="#fde68a"
            fill={color}
            fillOpacity="0.28"
            strokeWidth="1.5"
          />
        )}
        {rank === 12 && (
          <polygon
            points="100,48 112,62 100,72 88,62"
            stroke="#fde68a"
            fill={color}
            fillOpacity="0.25"
            strokeWidth="1.4"
          />
        )}
        {rank === 11 && (
          <circle
            cx="100"
            cy="58"
            r="7"
            stroke="#fde68a"
            fill={color}
            fillOpacity="0.25"
            strokeWidth="1.4"
          />
        )}
        {renderSuitSymbol(suit, 100, 118, 1.85, color)}
      </g>
    );
  }

  // Pip cards (1-10): arrange suit symbols in balanced sacred geometry
  const pipCount = Math.min(rank, 10);
  if (pipCount === 1) {
    return renderSuitSymbol(suit, 100, 112, 2.2, color);
  }
  const cols = pipCount <= 4 ? 2 : 3;
  const rows = Math.ceil(pipCount / cols);
  const scale = pipCount <= 4 ? 0.95 : pipCount <= 6 ? 0.8 : 0.65;
  return (
    <g>
      {Array.from({ length: pipCount }).map((_, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const itemsInRow = r === rows - 1 ? pipCount - r * cols : cols;
        const xSpread = itemsInRow === 1 ? 0 : itemsInRow === 2 ? 32 : 30;
        const cx = 100 + (c - (itemsInRow - 1) / 2) * xSpread * 1.45;
        const cy = 112 + (r - (rows - 1) / 2) * (rows <= 2 ? 42 : 28);
        return <g key={idx}>{renderSuitSymbol(suit, cx, cy, scale, color)}</g>;
      })}
    </g>
  );
};

export const TarotCardArt: React.FC<TarotCardArtProps> = ({ card }) => {
  return (
    <svg viewBox="0 0 200 260" className="w-full h-full select-none">
      <defs>
        <radialGradient id={`bg-${card.id}`} cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor={card.accentColor} stopOpacity="0.24" />
          <stop offset="55%" stopColor="#16102b" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#090714" stopOpacity="1" />
        </radialGradient>
        <linearGradient id={`gold-${card.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor={card.accentColor} />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      <rect width="200" height="260" rx="12" fill={`url(#bg-${card.id})`} />
      {/* Outer & Inner Sacred Borders */}
      <rect
        x="8"
        y="8"
        width="184"
        height="244"
        rx="9"
        fill="none"
        stroke={`url(#gold-${card.id})`}
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      <rect
        x="14"
        y="14"
        width="172"
        height="232"
        rx="6"
        fill="none"
        stroke={card.accentColor}
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />

      {/* Corner Ornaments */}
      <circle cx="18" cy="18" r="2" fill={card.accentColor} />
      <circle cx="182" cy="18" r="2" fill={card.accentColor} />
      <circle cx="18" cy="242" r="2" fill={card.accentColor} />
      <circle cx="182" cy="242" r="2" fill={card.accentColor} />

      {/* Roman Numeral */}
      <text
        x="100"
        y="34"
        textAnchor="middle"
        fill="#fef3c7"
        fontSize="13"
        fontWeight="600"
        letterSpacing="3"
        fontFamily="Georgia, serif"
      >
        {card.numeral}
      </text>

      {/* Mystical Backdrop Halo */}
      <circle
        cx="100"
        cy="112"
        r="54"
        fill="none"
        stroke={card.accentColor}
        strokeWidth="0.6"
        strokeDasharray="2 4"
        strokeOpacity="0.5"
      />

      {/* Card Specific Sacred Art */}
      {card.arcana === 'minor' && card.suit && card.rank
        ? renderMinorMotif(card.suit, card.rank, card.accentColor)
        : renderMotif(card.id, card.accentColor)}

      {/* Divider */}
      <line
        x1="34"
        y1="192"
        x2="166"
        y2="192"
        stroke={card.accentColor}
        strokeWidth="0.8"
        strokeOpacity="0.55"
      />

      {/* Chinese & English Titles */}
      <text
        x="100"
        y="214"
        textAnchor="middle"
        fill="#fef3c7"
        fontSize="16"
        fontWeight="700"
        letterSpacing="3"
      >
        {card.name}
      </text>
      <text
        x="100"
        y="232"
        textAnchor="middle"
        fill={card.accentColor}
        fontSize="8.5"
        letterSpacing="2"
        opacity="0.9"
      >
        {card.nameEn}
      </text>
    </svg>
  );
};

export const TarotCardBack: React.FC = () => {
  return (
    <svg viewBox="0 0 200 260" className="w-full h-full select-none">
      <defs>
        <radialGradient id="back-grad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#311b63" />
          <stop offset="65%" stopColor="#140c29" />
          <stop offset="100%" stopColor="#070511" />
        </radialGradient>
        <linearGradient id="back-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <rect width="200" height="260" rx="12" fill="url(#back-grad)" />
      <rect
        x="8"
        y="8"
        width="184"
        height="244"
        rx="9"
        fill="none"
        stroke="url(#back-gold)"
        strokeWidth="1.5"
      />
      <rect
        x="15"
        y="15"
        width="170"
        height="230"
        rx="6"
        fill="none"
        stroke="#d4af37"
        strokeWidth="0.7"
        strokeDasharray="4 3"
        opacity="0.6"
      />
      {/* Sacred Geometry Starburst */}
      <g stroke="url(#back-gold)" fill="none" strokeWidth="1" opacity="0.85">
        <circle cx="100" cy="130" r="56" strokeDasharray="2 3" />
        <circle cx="100" cy="130" r="42" />
        <circle cx="100" cy="130" r="14" />
        <polygon points="100,66 154,160 46,160" opacity="0.7" />
        <polygon points="100,194 154,100 46,100" opacity="0.7" />
        <path
          d="M 100 50 L 106 124 L 180 130 L 106 136 L 100 210 L 94 136 L 20 130 L 94 124 Z"
          opacity="0.55"
        />
      </g>
      {/* Top & Bottom Crescent Moons */}
      <path d="M 88 38 A 14 14 0 0 0 112 38 A 11 11 0 0 1 88 38 Z" fill="#fde68a" opacity="0.8" />
      <path
        d="M 88 222 A 14 14 0 0 1 112 222 A 11 11 0 0 0 88 222 Z"
        fill="#fde68a"
        opacity="0.8"
      />
    </svg>
  );
};
