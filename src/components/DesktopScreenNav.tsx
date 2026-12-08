import React from 'react';
import { SCREEN_META, ScreenId } from '../types';

interface DesktopScreenNavProps {
  currentScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  onReset: () => void;
}

export const DesktopScreenNav: React.FC<DesktopScreenNavProps> = ({
  currentScreen,
  onSelectScreen,
  onReset,
}) => {
  return (
    <aside
      className="hidden lg:flex flex-col gap-[12px] w-[220px] shrink-0"
      aria-label="Navigasi layar prototipe"
    >
      <div className="bg-white border-[1.5px] border-[#1C1C1E] rounded-[16px] p-[16px] flex flex-col gap-[12px]">
        <div className="flex flex-col gap-[2px] pb-[8px] border-b border-[#E5E5EA]">
          <span className="text-[13px] leading-[18px] font-semibold text-[#1C1C1E]">
            SIA UIN Sunan Kalijaga
          </span>
          <span className="text-[12px] leading-[16px] text-[#6E6E73]">
            9 Layar Prototipe
          </span>
        </div>

        <nav className="flex flex-col gap-[4px]">
          {SCREEN_META.map((item) => {
            const active = item.id === currentScreen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectScreen(item.id)}
                aria-current={active ? 'step' : undefined}
                className={`w-full min-h-[36px] px-[10px] py-[6px] rounded-[8px] text-left text-[13px] leading-[18px] transition-colors duration-120 cursor-pointer truncate ${
                  active
                    ? 'bg-[#1C1C1E] text-white font-semibold'
                    : 'bg-transparent text-[#1C1C1E] font-normal hover:bg-[#F5F5F7]'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </nav>

        <div className="pt-[8px] border-t border-[#E5E5EA]">
          <button
            type="button"
            onClick={onReset}
            className="w-full min-h-[36px] px-[10px] py-[6px] rounded-[8px] border-[1.5px] border-[#1C1C1E] bg-white text-[#1C1C1E] text-[13px] leading-[18px] font-medium hover:bg-[#F5F5F7] transition-colors duration-120 cursor-pointer"
          >
            Reset Alur
          </button>
        </div>
      </div>
    </aside>
  );
};
