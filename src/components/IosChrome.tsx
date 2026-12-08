import React from 'react';

interface IosStatusBarProps {
  time?: string;
  className?: string;
}

export const IosStatusBar: React.FC<IosStatusBarProps> = ({
  time = '09:41',
  className = '',
}) => {
  return (
    <header
      className={`h-11 px-[20px] flex items-center justify-between shrink-0 select-none ${className}`}
      aria-label="Status bar"
    >
      <span className="text-[13px] leading-[18px] font-medium text-[#1C1C1E] tabular-nums">
        {time}
      </span>
      <div
        className="w-24 h-6 bg-[#1C1C1E] rounded-full"
        aria-hidden="true"
      />
      <div
        className="flex items-center gap-[4px] text-[#1C1C1E]"
        aria-hidden="true"
      >
        {/* Cellular signal */}
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <line x1="2" y1="10" x2="2" y2="8" />
          <line x1="6" y1="10" x2="6" y2="6" />
          <line x1="10" y1="10" x2="10" y2="4" />
          <line x1="14" y1="10" x2="14" y2="2" />
        </svg>
        {/* Wi-Fi */}
        <svg
          width="15"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M2 4.5a8.5 8.5 0 0 1 12 0" />
          <path d="M4.8 7.5a4.5 4.5 0 0 1 6.4 0" />
          <circle cx="8" cy="10.2" r="0.8" fill="currentColor" />
        </svg>
        {/* Battery */}
        <svg
          width="22"
          height="12"
          viewBox="0 0 22 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="1" y="1.5" width="17" height="9" rx="2.5" />
          <rect
            x="3"
            y="3.5"
            width="11"
            height="5"
            rx="1"
            fill="currentColor"
            stroke="none"
          />
          <line x1="20" y1="4.5" x2="20" y2="7.5" strokeLinecap="round" />
        </svg>
      </div>
    </header>
  );
};

interface IosHomeIndicatorProps {
  className?: string;
}

export const IosHomeIndicator: React.FC<IosHomeIndicatorProps> = ({
  className = '',
}) => {
  return (
    <footer
      className={`py-[8px] flex justify-center shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="w-32 h-1 bg-[#1C1C1E] rounded-full" />
    </footer>
  );
};
