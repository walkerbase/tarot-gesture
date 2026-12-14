interface TarotMagicCircleProps {
  accentColor: string;
  active: boolean;
}

export function TarotMagicCircle({ accentColor, active }: TarotMagicCircleProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`relative w-[520px] h-[520px] sm:w-[640px] sm:h-[640px] transition-all duration-700 ${
          active ? 'opacity-45 scale-105' : 'opacity-20 scale-95'
        }`}
      >
        {/* Outer Ring - Slow Clockwise */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full animate-[spin_45s_linear_infinite]"
        >
          <circle
            cx="200"
            cy="200"
            r="190"
            fill="none"
            stroke={accentColor}
            strokeWidth="1"
            strokeDasharray="6 4"
            opacity="0.7"
          />
          <circle
            cx="200"
            cy="200"
            r="178"
            fill="none"
            stroke="#fde68a"
            strokeWidth="0.6"
            opacity="0.5"
          />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x1 = 200 + 178 * Math.cos(angle);
            const y1 = 200 + 178 * Math.sin(angle);
            const x2 = 200 + 190 * Math.cos(angle);
            const y2 = 200 + 190 * Math.sin(angle);
            return (
              <line
                key={`tick-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={accentColor}
                strokeWidth={i % 2 === 0 ? '1.4' : '0.7'}
              />
            );
          })}
        </svg>

        {/* Middle Hexagram & Sacred Geometry - Counter-Clockwise */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full animate-[spin_30s_linear_infinite_reverse]"
        >
          <circle
            cx="200"
            cy="200"
            r="142"
            fill="none"
            stroke={accentColor}
            strokeWidth="0.9"
            opacity="0.65"
          />
          <polygon
            points="200,58 323,271 77,271"
            fill="none"
            stroke="#fde68a"
            strokeWidth="0.9"
            opacity="0.55"
          />
          <polygon
            points="200,342 323,129 77,129"
            fill="none"
            stroke={accentColor}
            strokeWidth="0.9"
            opacity="0.55"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return (
              <circle
                key={`node-${deg}`}
                cx={200 + 142 * Math.cos(a)}
                cy={200 + 142 * Math.sin(a)}
                r="4"
                fill="#fde68a"
                opacity="0.8"
              />
            );
          })}
        </svg>

        {/* Inner Core Pulse */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full animate-[spin_20s_linear_infinite]"
        >
          <circle
            cx="200"
            cy="200"
            r="84"
            fill="none"
            stroke={accentColor}
            strokeWidth="1"
            strokeDasharray="3 6"
            opacity="0.7"
          />
          <rect
            x="140"
            y="140"
            width="120"
            height="120"
            fill="none"
            stroke="#fde68a"
            strokeWidth="0.7"
            opacity="0.45"
          />
          <rect
            x="140"
            y="140"
            width="120"
            height="120"
            fill="none"
            stroke={accentColor}
            strokeWidth="0.7"
            transform="rotate(45 200 200)"
            opacity="0.45"
          />
        </svg>
      </div>
    </div>
  );
}
