import type React from 'react';
import { useState } from 'react';
import type { DrawnTarotCard } from '../data/tarotDeck';
import { TarotCardArt, TarotCardBack } from './TarotCardArt';

interface TarotCard3DProps {
  drawn: DrawnTarotCard;
  onFlip: () => void;
  onSelectForDetail?: () => void;
  isSelected?: boolean;
}

export const TarotCard3D: React.FC<TarotCard3DProps> = ({
  drawn,
  onFlip,
  onSelectForDetail,
  isSelected = false,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { card, isReversed, isFlipped, positionLabel } = drawn;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 16, ry: px * 16 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="flex flex-col items-center gap-2.5 group">
      {/* Position Badge */}
      <div className="px-3 py-1 rounded-full text-xs tracking-wider uppercase bg-amber-500/10 border border-amber-400/30 text-amber-200 backdrop-blur-sm">
        {positionLabel}
      </div>

      {/* 3D Card Container */}
      <div
        className="relative w-40 h-56 sm:w-44 sm:h-60 cursor-pointer perspective-1000"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => {
          if (!isFlipped) {
            onFlip();
          } else if (onSelectForDetail) {
            onSelectForDetail();
          }
        }}
      >
        <div
          className="relative w-full h-full transition-transform duration-700 preserve-3d"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${(isFlipped ? 180 : 0) + tilt.ry}deg)`,
          }}
        >
          {/* Back Face */}
          <div
            className="absolute inset-0 backface-hidden rounded-xl overflow-hidden shadow-2xl border border-amber-400/40"
            style={{
              boxShadow: '0 0 28px rgba(212, 175, 55, 0.22)',
            }}
          >
            <TarotCardBack />
            <div className="absolute inset-x-0 bottom-3 flex justify-center">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-black/65 text-amber-200/90 border border-amber-400/30 backdrop-blur-sm">
                点击或比 👍 翻牌
              </span>
            </div>
          </div>

          {/* Front Face */}
          <div
            className={`absolute inset-0 backface-hidden rotate-y-180 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 ${
              isSelected ? 'ring-2 ring-amber-300 shadow-amber-400/40' : 'ring-1 ring-amber-400/30'
            }`}
            style={{
              boxShadow: `0 0 32px ${card.accentColor}40`,
            }}
          >
            <div
              className={`w-full h-full transition-transform duration-500 ${
                isReversed ? 'rotate-180' : ''
              }`}
            >
              <TarotCardArt card={card} />
            </div>

            {/* Holographic Foil Shimmer Overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-300 mix-blend-screen"
              style={{
                background:
                  'linear-gradient(125deg, transparent 20%, rgba(255,215,130,0.45) 45%, rgba(168,85,247,0.35) 55%, transparent 80%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Card Label */}
      {isFlipped ? (
        <div className="text-center">
          <div className="text-sm font-semibold text-amber-100 tracking-wide">
            {card.numeral}. {card.name}
            <span
              className={`ml-1.5 text-[11px] px-1.5 py-0.5 rounded ${
                isReversed
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
              }`}
            >
              {isReversed ? '逆位' : '正位'}
            </span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {card.astrology} · {card.archetype}
          </div>
        </div>
      ) : (
        <div className="text-xs text-amber-300/70 tracking-widest animate-pulse">
          封印中 · 待揭示
        </div>
      )}
    </div>
  );
};
