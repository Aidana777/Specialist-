interface HeroSceneFallbackProps {
  ariaLabel: string;
  caption: string;
}

export function HeroSceneFallback({ ariaLabel, caption }: HeroSceneFallbackProps) {
  return (
    <div
      className="relative w-full h-[320px] sm:h-[400px] lg:h-[480px] flex items-center justify-center select-none overflow-hidden"
      role="img"
      aria-label={ariaLabel}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle at 48% 46%, rgba(139, 92, 246, 0.24) 0%, rgba(84, 214, 232, 0.14) 38%, rgba(11, 16, 32, 0) 72%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-6">
        <svg
          viewBox="0 0 360 360"
          className="w-64 h-64 sm:w-80 sm:h-80"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B7A1FF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#54D6E8" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle cx="180" cy="180" r="140" fill="url(#coreGlow)" opacity="0.5" />
          <ellipse
            cx="180"
            cy="180"
            rx="132"
            ry="48"
            transform="rotate(-24 180 180)"
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="1.5"
            opacity="0.85"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="116"
            ry="42"
            transform="rotate(34 180 180)"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1.25"
            opacity="0.7"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="148"
            ry="56"
            transform="rotate(6 180 180)"
            fill="none"
            stroke="#AAB5C8"
            strokeWidth="1"
            opacity="0.45"
          />
          <polygon
            points="180,104 242,144 242,216 180,256 118,216 118,144"
            fill="#182338"
            fillOpacity="0.7"
            stroke="#54D6E8"
            strokeWidth="1.5"
          />
          <polygon
            points="180,136 214,180 180,224 146,180"
            fill="#8B5CF6"
            fillOpacity="0.55"
            stroke="#B7A1FF"
            strokeWidth="1.5"
          />
          <circle cx="292" cy="128" r="5" fill="#54D6E8" />
          <circle cx="88" cy="224" r="4" fill="#B7A1FF" />
        </svg>
        <span className="mt-2 text-xs text-[#AAB5C8] tracking-wide">{caption}</span>
      </div>
    </div>
  );
}
