import React from 'react';

interface TopBarHeaderProps {
  onOpenMenu?: () => void;
  disabled?: boolean;
}

export const TopBarHeader: React.FC<TopBarHeaderProps> = ({
  onOpenMenu,
  disabled = false,
}) => {
  return (
    <div className="h-12 px-[20px] flex items-center border-b border-[#E5E5EA] shrink-0">
      <button
        type="button"
        onClick={onOpenMenu}
        disabled={disabled}
        aria-label="Buka menu navigasi"
        className="w-11 h-11 -ml-[8px] rounded-[12px] flex items-center justify-center text-[#1C1C1E] hover:bg-[#E5E5EA] transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1E] cursor-pointer disabled:pointer-events-none"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>
    </div>
  );
};
