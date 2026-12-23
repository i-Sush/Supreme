import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'dark' | 'light' | 'auto';
  to?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  iconOnly = false,
  size = 'md',
  variant = 'auto',
  to = '/',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const subtextSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-[11px]',
    xl: 'text-xs',
  };

  // variant="light" -> Used on light/misty-silver backgrounds
  // variant="dark" / "auto" -> Used on dark (#1E1C1C / #2A2A2A) backgrounds
  const isLight = variant === 'light';

  const plateFillClass = isLight ? 'fill-supreme-ink' : 'fill-supreme-obsidian';
  const plateStrokeClass = isLight ? 'stroke-supreme-obsidian' : 'stroke-supreme-mist-light';
  const rivetFillClass = isLight ? 'fill-supreme-mist-light' : 'fill-supreme-silver';
  const insetStrokeClass = isLight ? 'stroke-supreme-crimson' : 'stroke-supreme-coral-red';
  const letterSStrokeClass = 'stroke-supreme-white';
  const letterBStrokeClass = isLight ? 'stroke-supreme-crimson' : 'stroke-supreme-coral-red';
  const terminalPosFillClass = isLight ? 'fill-supreme-crimson' : 'fill-supreme-coral-red';
  const terminalNegFillClass = 'fill-supreme-mist-light';

  const primaryTextClass = isLight ? 'text-supreme-ink' : 'text-supreme-white';
  const accentTextClass = isLight ? 'text-supreme-deep-red' : 'text-supreme-coral-red';
  const subTextClass = isLight ? 'text-supreme-slate' : 'text-supreme-silver';

  const content = (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Heritage Cast Plate Monogram Badge */}
      <div className={`relative flex-shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
          aria-hidden="true"
        >
          {/* Mechanical Rivets */}
          <circle cx="14" cy="14" r="2.5" className={rivetFillClass} opacity="0.65" />
          <circle cx="86" cy="14" r="2.5" className={rivetFillClass} opacity="0.65" />
          <circle cx="14" cy="86" r="2.5" className={rivetFillClass} opacity="0.65" />
          <circle cx="86" cy="86" r="2.5" className={rivetFillClass} opacity="0.65" />

          {/* Chamfered Octagonal Badge Plate */}
          <path
            d="M26 6H74L94 26V74L74 94H26L6 74V26L26 6Z"
            className={`${plateFillClass} ${plateStrokeClass}`}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Inner Inset Mechanical Line */}
          <path
            d="M28 11H72L89 28V72L72 89H28L11 72V28L28 11Z"
            className={insetStrokeClass}
            strokeWidth="1.5"
            strokeOpacity="0.85"
            strokeDasharray="4 2"
          />

          {/* Battery Terminal Indicators */}
          <rect x="22" y="20" width="8" height="2.5" rx="1" className={terminalNegFillClass} />
          <rect x="70" y="20" width="8" height="2.5" rx="1" className={terminalPosFillClass} />
          <rect x="73" y="17" width="2" height="8.5" rx="1" className={terminalPosFillClass} />

          {/* Custom "SB" Monogram */}
          <path
            d="M48 30H34C31.5 30 30 31.8 30 34.5V42C30 44.8 32 46.5 35 47.5L43 49.5C46.5 50.5 48 52.5 48 55.5V64C48 67 46 69 43 69H28M28 69V64"
            className={letterSStrokeClass}
            strokeWidth="5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M52 30H66C70 30 73 32.5 73 37C73 40.5 71 43 67 44.5C72 46 74 48.8 74 53.5C74 58.5 70.5 69 64.5 69H52V30Z"
            className={letterBStrokeClass}
            strokeWidth="5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <line x1="52" y1="47" x2="68" y2="47" className={letterBStrokeClass} strokeWidth="4" />
        </svg>
      </div>

      {/* Wordmark Typography */}
      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-heading tracking-wide uppercase ${primaryTextClass} ${textSizes[size]}`}
            >
              Supreme
            </span>
            <span
              className={`font-heading tracking-wide uppercase ${accentTextClass} ${textSizes[size]}`}
            >
              Batteries
            </span>
          </div>
          <span
            className={`font-sans uppercase font-medium tracking-badge mt-0.5 ${subTextClass} ${subtextSizes[size]}`}
          >
            Kagal &bull; Workshop &bull; Power
          </span>
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="inline-flex items-center rounded-md transition-opacity hover:opacity-90"
      >
        {content}
      </Link>
    );
  }

  return content;
};

export default Logo;
