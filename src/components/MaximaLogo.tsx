import {useState} from 'react';
import {IMAGES} from '../data/maximaData';

interface MaximaLogoProps {
  variant?: 'default' | 'dark-bg';
  className?: string;
}

export function MaximaLogo({variant = 'default', className = ''}: MaximaLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (variant === 'default' && !imgError) {
    return (
      <img
        src={IMAGES.logo}
        alt="Maxima Steam Works"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-11 w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 64 76"
        className="h-10 w-auto shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="msw-red" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D60000" />
            <stop offset="100%" stopColor="#940000" />
          </linearGradient>
          <linearGradient id="msw-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0080B3" />
            <stop offset="100%" stopColor="#06375E" />
          </linearGradient>
        </defs>
        <path
          d="M28 4C27 18 8 28 6 47c-1 14 9 23 22 25-9-7-11-17-6-27 4-9 11-16 11-28 0-5-2-9-5-13z"
          fill="url(#msw-red)"
        />
        <path
          d="M24 31c-6 8-7 17-3 25-7-6-8-16-2-25 3-5 8-9 10-15 1 6-1 10-5 15z"
          fill="url(#msw-red)"
          opacity="0.9"
        />
        <path
          d="M42 18c8 10 14 21 12 34-2 13-13 20-25 19 10-4 15-13 13-24-1-8-5-14-5-21 1 2 3 4 5-8z"
          fill="url(#msw-blue)"
        />
      </svg>
      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display text-[22px] font-bold tracking-[0.06em] ${
            variant === 'dark-bg' ? 'text-white' : 'text-[#0A3C61]'
          }`}
        >
          MAXIMA
        </span>
        <span
          className={`mt-0.5 font-sans text-[10.5px] font-medium tracking-[0.22em] ${
            variant === 'dark-bg' ? 'text-neutral-300' : 'text-[#666667]'
          }`}
        >
          STEAM WORKS
        </span>
      </span>
    </span>
  );
}
