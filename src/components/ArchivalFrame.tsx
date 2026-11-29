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
}

/**
 * Moldura curatorial do portal Piratini — Nossa História, Nossa Cidade.
 * Exibe fotografia real verificada quando disponível; caso contrário, mantém
 * espaço visual sóbrio aguardando imagem autêntica (sem desenhos ilustrativos substitutos).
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
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  const showRealImage = Boolean(imageSrc) && !imgError;

  if (showRealImage) {
    return (
      <figure
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#060908] border border-[#C9A86A]/30 select-none`}
      >
        <img
          src={imageSrc}
          alt={imageAlt ?? label}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${objectPosition} transition-transform duration-500 group-hover:scale-[1.02]`}
        />

        {/* Measured dark scrim for guaranteed text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A09]/92 via-[#070A09]/25 to-[#070A09]/55"
        />

        {/* Subtle inner brass border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#C9A86A]/20"
        />

        {/* Top archival classification */}
        <div className="absolute top-3.5 inset-x-4 z-10 flex items-center justify-between gap-2 text-[11px] font-mono tracking-wider text-[#DFC28D]">
          <span className="truncate drop-shadow">{label}</span>
          <span className="shrink-0 text-[#EAE6DF]/85 drop-shadow">
            PIRATINI · RS
          </span>
        </div>

        {/* Bottom verified caption / credit */}
        <figcaption className="absolute bottom-3.5 inset-x-4 z-10 border-t border-[#C9A86A]/25 pt-2">
          <p
            className={`${
              compact ? 'text-[11px]' : 'text-xs'
            } text-[#EAE6DF]/95 leading-snug drop-shadow`}
          >
            {photoCredit ?? sublabel}
          </p>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-gradient-to-br from-[#0D1A15] via-[#09110E] to-[#060908] border border-[#C9A86A]/25 flex flex-col justify-between p-4 sm:p-5 select-none`}
    >
      {/* Subtle architectural dark grid (texture only, not an illustration) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #C9A86A 1px, transparent 1px), linear-gradient(to bottom, #C9A86A 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Inner museum mat border */}
      <div
        className="pointer-events-none absolute inset-2.5 border border-[#C9A86A]/15"
        aria-hidden="true"
      />
      <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#C9A86A]/50" />
      <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#C9A86A]/50" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#C9A86A]/50" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#C9A86A]/50" />

      {/* Top archival classification */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono tracking-wider text-[#C9A86A]/85 px-1">
        <span className="truncate">{label}</span>
        <span className="shrink-0 text-[#A2ACA6]">PIRATINI · RS</span>
      </div>

      {/* Clean typographic reserved notice (no golden drawings/illustrations) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 py-3 gap-2.5">
        <div className="w-9 h-9 border border-[#C9A86A]/25 bg-[#070A09]/75 flex items-center justify-center text-[#C9A86A]/80">
          <Camera className="w-4 h-4" aria-hidden="true" />
        </div>
        <p className="text-xs font-mono tracking-wider text-[#DFC28D]/85">
          ACERVO FOTOGRÁFICO EM EXPANSÃO
        </p>
      </div>

      {/* Bottom curatorial reserve caption */}
      <div className="relative z-10 border-t border-[#C9A86A]/15 pt-2.5 px-1">
        <p
          className={`${
            compact ? 'text-[11px]' : 'text-xs'
          } text-[#A2ACA6] leading-snug`}
        >
          {sublabel}
        </p>
      </div>
    </div>
  );
};
