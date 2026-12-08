interface HeroSceneFallbackProps {
  caption?: string;
}

export function HeroSceneFallback({ caption }: HeroSceneFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full h-[240px] sm:h-[300px] lg:h-[360px] flex items-center justify-center select-none overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-4 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle at 48% 46%, rgba(139, 92, 246, 0.24) 0%, rgba(84, 214, 232, 0.14) 38%, rgba(11, 16, 32, 0) 72%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
        <svg viewBox="0 0 360 360" className="w-52 h-52 sm:w-64 sm:h-64">
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B7A1FF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glassSphere" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#F5F7FC" stopOpacity="0.42" />
              <stop offset="45%" stopColor="#54D6E8" stopOpacity="0.16" />
              <stop offset="85%" stopColor="#8B5CF6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#182338" stopOpacity="0.55" />
            </radialGradient>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#54D6E8" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle cx="180" cy="180" r="140" fill="url(#coreGlow)" opacity="0.45" />
          <ellipse
            cx="180"
            cy="180"
            rx="132"
            ry="46"
            transform="rotate(-24 180 180)"
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="1.25"
            opacity="0.82"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="116"
            ry="40"
            transform="rotate(34 180 180)"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1"
            opacity="0.7"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="148"
            ry="54"
            transform="rotate(6 180 180)"
            fill="none"
            stroke="#AAB5C8"
            strokeWidth="0.9"
            opacity="0.45"
          />
          <circle
            cx="180"
            cy="180"
            r="68"
            fill="url(#glassSphere)"
            stroke="#54D6E8"
            strokeOpacity="0.55"
            strokeWidth="1.25"
          />
          <circle cx="180" cy="180" r="30" fill="#8B5CF6" fillOpacity="0.65" />
          <ellipse
            cx="158"
            cy="154"
            rx="16"
            ry="9"
            transform="rotate(-32 158 154)"
            fill="#F5F7FC"
            fillOpacity="0.28"
          />
          <circle cx="294" cy="126" r="14" fill="url(#glassSphere)" stroke="#54D6E8" strokeWidth="1.1" />
          <circle cx="88" cy="224" r="11" fill="url(#glassSphere)" stroke="#B7A1FF" strokeWidth="1.1" />
          <circle cx="238" cy="252" r="8" fill="url(#glassSphere)" stroke="#54D6E8" strokeWidth="1" />
        </svg>
        {caption && (
          <span className="mt-1 text-[11px] text-[#AAB5C8] tracking-wide">{caption}</span>
        )}
      </div>
    </div>
  );
}
