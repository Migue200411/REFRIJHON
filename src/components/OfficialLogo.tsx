import { useState } from 'react';
import { useRefrijhon } from '../context/RefrijhonContext';

interface OfficialLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  darkSurface?: boolean;
}

const SIZE_CLASSES = {
  sm: 'w-9 h-9 p-0.5',
  md: 'w-11 h-11 p-0.5',
  lg: 'w-16 h-16 p-1',
  xl: 'w-24 h-24 sm:w-28 sm:h-28 p-1.5',
};

export function OfficialLogo({
  size = 'md',
  showWordmark = true,
  darkSurface = true,
}: OfficialLogoProps) {
  const { config } = useRefrijhon();
  const [imgError, setImgError] = useState(false);

  return (
    <div className="inline-flex items-center gap-3 shrink-0">
      <div
        className={`${SIZE_CLASSES[size]} rounded-full bg-white flex items-center justify-center overflow-hidden shadow-sm ring-2 ${
          darkSurface ? 'ring-[#C5F4FA]/50' : 'ring-[#00B6CE]/35'
        } shrink-0`}
      >
        {!imgError ? (
          <img
            src={config.logoPath}
            alt="Logo oficial de REFRIJHON Aires Acondicionados"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain rounded-full"
          />
        ) : (
          <span className="font-display font-bold text-[#C51B20] text-lg">
            R
          </span>
        )}
      </div>

      {showWordmark && (
        <span
          className={`font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap ${
            darkSurface ? 'text-white' : 'text-[#071A29]'
          }`}
        >
          {config.companyName}
        </span>
      )}
    </div>
  );
}
