import React, { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { FrameMotif } from '../types/portal';

interface ArchivalFrameProps {
  motif?: FrameMotif;
  label: string;
  sublabel?: string;
  aspectClass?: string;
  compact?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  photoCredit?: string;
  objectPosition?: string;
  rounded?: boolean;
}

/**
 * Moldura curatorial do portal Piratini — Nossa História, Nossa Cidade.
 * Exibe fotografia real verificada quando disponível; caso contrário, mantém
 * espaço visual sóbrio aguardando imagem autêntica.
 */
export const ArchivalFrame: React.FC<ArchivalFrameProps> = ({
  label,
  sublabel = 'Espaço reservado aguardando fotografia autêntica de Piratini, RS',
  aspectClass = 'aspect-[4/3]',
  compact = false,
  imageSrc,
  imageAlt,
  photoCredit,
  objectPosition = 'object-center',
  rounded = true,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  const showRealImage = Boolean(imageSrc) && !imgError;
  const radiusClass = rounded ? 'rounded-xl' : '';

  if (showRealImage) {
    return (
      <figure
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#0A120D] border border-[#243B2C] ${radiusClass} select-none`}
      >
        <img
          src={imageSrc}
          alt={imageAlt ?? label}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${objectPosition} transition-transform duration-500 group-hover:scale-[1.02]`}
        />

        {/* Measured dark forest gradient scrim for legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A110C]/90 via-[#0A110C]/15 to-[#0A110C]/45"
        />

        {/* Top subtle classification */}
        <div className="absolute top-3 inset-x-3.5 z-10 flex items-center justify-between gap-2 text-[11px] font-medium text-[#F2F4F0]">
          <span className="truncate px-2.5 py-1 rounded-full bg-[#0A110C]/75 backdrop-blur-sm border border-[#243B2C] text-[#3CD08E]">
            {label}
          </span>
        </div>

        {/* Bottom verified caption / credit */}
        <figcaption className="absolute bottom-3 inset-x-3.5 z-10">
          <p
            className={`${
              compact ? 'text-[11px]' : 'text-xs'
            } text-[#EAECE7] leading-snug drop-shadow`}
          >
            {photoCredit ?? sublabel}
          </p>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-gradient-to-br from-[#13251B] via-[#0E1A13] to-[#0A110C] border border-[#243B2C] ${radiusClass} flex flex-col justify-between p-4 sm:p-5 select-none`}
    >
      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-medium text-[#3CD08E]">
        <span className="truncate">{label}</span>
        <span className="shrink-0 text-[#9BA89F]">Piratini · RS</span>
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 py-3 gap-2.5">
        <div className="w-10 h-10 rounded-full border border-[#2A4535] bg-[#134D32]/60 flex items-center justify-center text-[#42D392]">
          <Camera className="w-4 h-4" aria-hidden="true" />
        </div>
        <p className="text-xs font-medium tracking-wide text-[#D4A843]">
          Acervo Fotográfico em Expansão
        </p>
      </div>

      <div className="relative z-10 border-t border-[#243B2C] pt-2.5">
        <p
          className={`${
            compact ? 'text-[11px]' : 'text-xs'
          } text-[#9BA89F] leading-snug`}
        >
          {sublabel}
        </p>
      </div>
    </div>
  );
};
