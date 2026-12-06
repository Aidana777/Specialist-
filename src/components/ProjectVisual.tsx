import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ProjectVisualProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  isVideo?: boolean;
  previewScenes?: string[];
}

export function ProjectVisual({
  imageSrc,
  imageAlt,
  title,
  isVideo = false,
  previewScenes,
}: ProjectVisualProps) {
  const [hasError, setHasError] = useState(false);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);

  const cycleSources =
    previewScenes && previewScenes.length > 1 ? previewScenes.slice(0, 5) : null;

  useEffect(() => {
    if (!cycleSources) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveSceneIdx((prev) => (prev + 1) % cycleSources.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [cycleSources]);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl bg-[#0B1020] border border-[#29344A]">
      {hasError ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#121A2B] via-[#182338] to-[#0B1020]">
          <ImageOff className="w-7 h-7 text-[#54D6E8] mb-2" aria-hidden="true" />
          <span className="text-sm font-medium text-[#F5F7FC]">{title}</span>
        </div>
      ) : cycleSources ? (
        <div className="relative w-full h-full">
          {cycleSources.map((src, idx) => {
            const isPortrait = src.includes('WhatsApp_Image');
            return (
              <img
                key={src}
                src={src}
                alt={idx === 0 ? imageAlt : `${imageAlt} — ${idx + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (idx === 0) setHasError(true);
                }}
                className={`absolute inset-0 w-full h-full object-cover ${
                  isPortrait ? 'object-[50%_15%]' : 'object-center'
                } animate-ken-burns transition-opacity duration-1000 ${
                  idx === activeSceneIdx ? 'opacity-100' : 'opacity-0'
                }`}
              />
            );
          })}
        </div>
      ) : (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${
            imageSrc.includes('WhatsApp_Image') ? 'object-[50%_15%]' : 'object-center'
          } animate-ken-burns transition-transform duration-500 group-hover:scale-[1.06]`}
        />
      )}

      {/* Subtle studio light highlight sweep across generated artwork */}
      {!hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-sheen-glide"
        />
      )}

      {isVideo && !hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/75 via-transparent to-transparent flex items-center justify-center"
        >
          <div className="w-12 h-12 rounded-full bg-[#0B1020]/85 border border-[#54D6E8]/80 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#F5F7FC] ml-0.5">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
