import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  to?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  iconOnly = false,
  size = 'md',
  to = '/',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const subtextSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-xs',
    xl: 'text-sm',
  };

  const content = (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* High-Impact Automotive Power Shield SVG */}
      <div className={`relative flex-shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(22,139,255,0.4)]"
        >
          <defs>
            <linearGradient id="logoShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#168BFF" />
              <stop offset="100%" stopColor="#0052A3" />
            </linearGradient>
            <linearGradient id="logoMetalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#BFC5CC" />
              <stop offset="100%" stopColor="#626A74" />
            </linearGradient>
          </defs>

          {/* Top Battery Terminals */}
          <rect x="28" y="8" width="13" height="6" rx="2" fill="#BFC5CC" stroke="#090B0D" strokeWidth="1.5" />
          <rect x="59" y="8" width="13" height="6" rx="2" fill="#BFC5CC" stroke="#090B0D" strokeWidth="1.5" />
          <path d="M63 5V9M61 7H65" stroke="#168BFF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M32 7H37" stroke="#BFC5CC" strokeWidth="1.5" strokeLinecap="round" />

          {/* Heavy-Duty Outer Shield */}
          <path
            d="M50 14L86 25V55C86 73 70 88 50 94C30 88 14 73 14 55V25L50 14Z"
            fill="#111315"
            stroke="url(#logoMetalGrad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Inner Recessed Core */}
          <path
            d="M50 19L80 28V53C80 68 67 81 50 87C33 81 20 68 20 53V28L50 19Z"
            fill="#16191D"
            stroke="#282F38"
            strokeWidth="1.5"
          />

          {/* Precision Energy Bolt */}
          <path
            d="M55 24L34 50H49L42 76L67 46H51L55 24Z"
            fill="url(#logoShieldGrad)"
          />
        </svg>
      </div>

      {/* Typography */}
      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-heading font-extrabold tracking-wider text-white ${textSizes[size]}`}
            >
              SUPREME
            </span>
            <span
              className={`font-heading font-bold tracking-wider text-supreme-blue ${textSizes[size]}`}
            >
              BATTERIES
            </span>
          </div>
          <span
            className={`font-semibold tracking-[0.22em] uppercase text-supreme-grey mt-0.5 ${subtextSizes[size]}`}
          >
            Power &bull; Service &bull; Repair
          </span>
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="inline-flex transition-transform hover:opacity-95">
        {content}
      </Link>
    );
  }

  return content;
};

export default Logo;
