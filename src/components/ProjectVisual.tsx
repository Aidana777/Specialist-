import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ProjectVisualProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  isVideo?: boolean;
  siteUrl?: string;
}

export function ProjectVisual({
  imageSrc,
  imageAlt,
  title,
  isVideo = false,
  siteUrl,
}: ProjectVisualProps) {
  const [hasError, setHasError] = useState(false);

  const cleanHost = siteUrl
    ? siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : undefined;

  if (cleanHost) {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-[#121A2B] via-[#182338] to-[#0B1020] border border-[#29344A] p-3 sm:p-4 flex items-center justify-center">
        {hasError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <ImageOff className="w-7 h-7 text-[#54D6E8] mb-2" aria-hidden="true" />
            <span className="text-sm font-medium text-[#F5F7FC]">{title}</span>
          </div>
        ) : (
          <div className="w-full rounded-lg overflow-hidden border border-[#29344A] bg-white shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
            <div
              aria-hidden="true"
              className="h-6 px-2.5 bg-[#0F172A] border-b border-[#29344A] flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-[#334155]" />
                <span className="w-2 h-2 rounded-full bg-[#334155]" />
                <span className="w-2 h-2 rounded-full bg-[#334155]" />
              </div>
              <span className="font-mono text-[10px] text-[#AAB5C8] truncate">
                {cleanHost}
              </span>
              <span className="w-6 shrink-0" />
            </div>
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-auto block object-contain bg-white"
            />
          </div>
        )}
      </div>
    );
  }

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
