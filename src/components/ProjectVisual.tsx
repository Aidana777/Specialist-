import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ProjectVisualProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  isVideo?: boolean;
}

export function ProjectVisual({
  imageSrc,
  imageAlt,
  title,
  isVideo = false,
}: ProjectVisualProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl bg-[#0B1020] border border-[#29344A]">
      {hasError ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#121A2B] via-[#182338] to-[#0B1020]">
          <ImageOff className="w-7 h-7 text-[#54D6E8] mb-2" aria-hidden="true" />
          <span className="text-sm font-medium text-[#F5F7FC]">{title}</span>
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
          } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
        />
      )}

      {!hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/55 via-transparent to-transparent opacity-65 group-hover:opacity-85 transition-opacity duration-300"
        />
      )}

      {isVideo && !hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-13 h-13 rounded-full bg-[#0B1020]/85 border border-[#54D6E8]/85 flex items-center justify-center shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:border-[#8B5CF6]">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#F5F7FC] ml-0.5">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

