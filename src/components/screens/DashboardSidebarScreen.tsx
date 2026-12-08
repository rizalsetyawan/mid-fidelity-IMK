import React, { useState } from 'react';
import { SidebarActiveItem } from '../../types';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';

interface DashboardSidebarScreenProps {
  activeItem: SidebarActiveItem;
  isTrackerCompleted: boolean;
  onSelectPengajuan: () => void;
  onSelectTracker: () => void;
  onCloseDrawer: () => void;
  onLogout: () => void;
  onResetPrototype: () => void;
}

export const DashboardSidebarScreen: React.FC<DashboardSidebarScreenProps> = ({
  activeItem,
  isTrackerCompleted,
  onSelectPengajuan,
  onSelectTracker,
  onCloseDrawer,
  onLogout,
  onResetPrototype,
}) => {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="flex-1 bg-white flex flex-col justify-between relative overflow-hidden">
      <IosStatusBar
        time={isTrackerCompleted ? '15:51' : '09:41'}
        className="relative z-20"
      />

      {/* Split Workspace: Open Left Sidebar (75%) + Visible Main Header/Base (25%) */}
      <div className="flex-1 flex min-h-0">
        {/* Open Left Navigation Drawer (~75% width) */}
        <aside
          className="w-3/4 bg-[#F5F5F7] border-r-[1.5px] border-[#1C1C1E] px-[20px] py-[16px] flex flex-col justify-between"
          aria-label="Menu navigasi"
        >
          <div className="flex flex-col gap-[24px]">
            {/* Profile Picture Placeholder (48x48px) */}
            <div className="flex items-center gap-[12px]">
              <div
                className="w-12 h-12 rounded-full border-[1.5px] border-[#1C1C1E] bg-white shrink-0 flex items-center justify-center text-[#1C1C1E]"
                aria-label="Foto profil"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8.5" r="3.5" />
                  <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" />
                </svg>
              </div>
            </div>

            {/* Three Horizontal Wireframe Skeleton Menu Items */}
            <nav className="flex flex-col gap-[16px]" aria-label="Pilihan menu lain">
              <div className="h-3 w-4/5 bg-[#C7C7CC] rounded-full" aria-hidden="true" />
              <div className="h-3 w-3/4 bg-[#C7C7CC] rounded-full" aria-hidden="true" />
              <div className="h-3 w-5/6 bg-[#C7C7CC] rounded-full" aria-hidden="true" />
            </nav>

            {/* Full-width 1px Horizontal Divider */}
            <div className="h-px w-full bg-[#E5E5EA]" aria-hidden="true" />

            {/* Active Section: Persuratan */}
            <div className="flex flex-col gap-[12px]">
              <h2 className="text-[16px] leading-[22px] tracking-[-0.2px] font-semibold text-[#1C1C1E]">
                Persuratan
              </h2>
              <div className="pl-[12px] flex flex-col gap-[12px]">
                <div className="h-3 w-3/4 bg-[#C7C7CC] rounded-full" aria-hidden="true" />
                <div className="h-3 w-2/3 bg-[#C7C7CC] rounded-full" aria-hidden="true" />

                {/* Pengajuan surat */}
                <button
                  type="button"
                  onClick={onSelectPengajuan}
                  aria-current={activeItem === 'pengajuan' ? 'page' : undefined}
                  className={
                    activeItem === 'pengajuan'
                      ? 'min-h-[44px] py-[8px] px-[12px] -ml-[12px] rounded-[12px] bg-white border-[1.5px] border-[#1C1C1E] flex items-center text-left cursor-pointer'
                      : 'min-h-[44px] py-[4px] flex items-center text-left hover:underline cursor-pointer'
                  }
                >
                  <span
                    className={
                      activeItem === 'pengajuan'
                        ? 'text-[15px] leading-[20px] tracking-[-0.1px] font-semibold text-[#1C1C1E]'
                        : 'text-[14px] leading-[20px] font-normal text-[#1C1C1E]'
                    }
                  >
                    Pengajuan surat
                  </span>
                </button>

                {/* Live tracker */}
                <button
                  type="button"
                  onClick={onSelectTracker}
                  aria-current={activeItem === 'tracker' ? 'page' : undefined}
                  className={
                    activeItem === 'tracker'
                      ? 'min-h-[44px] py-[8px] px-[12px] -ml-[12px] rounded-[12px] bg-white border-[1.5px] border-[#1C1C1E] flex items-center text-left cursor-pointer'
                      : 'min-h-[44px] py-[4px] flex items-center text-left hover:underline cursor-pointer'
                  }
                >
                  <span
                    className={
                      activeItem === 'tracker'
                        ? 'text-[15px] leading-[20px] tracking-[-0.1px] font-semibold text-[#1C1C1E]'
                        : 'text-[14px] leading-[20px] font-normal text-[#1C1C1E]'
                    }
                  >
                    Live tracker
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-pinned Utility Item: Setting */}
          <div className="pt-[16px] border-t border-[#E5E5EA]">
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="w-full min-h-[44px] flex items-center gap-[12px] py-[8px] text-[#1C1C1E] hover:opacity-75 transition-opacity duration-120 cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
              <span className="text-[15px] leading-[20px] tracking-[-0.1px] font-semibold text-[#1C1C1E]">
                Setting
              </span>
            </button>
          </div>
        </aside>

        {/* Visible Right Dashboard Strip (25%) with Top-Right Hamburger Toggle */}
        <main className="w-1/4 bg-white p-[12px] flex flex-col items-end">
          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label="Tutup menu navigasi"
            className="w-11 h-11 rounded-[12px] flex items-center justify-center text-[#1C1C1E] hover:bg-[#F5F5F7] transition-colors duration-120 cursor-pointer"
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
        </main>
      </div>

      <IosHomeIndicator className="relative z-20" />

      {/* Monochrome Setting Dialog */}
      {showSettings && (
        <div
          className="absolute inset-0 bg-[#E5E5EA]/65 px-[20px] flex items-center justify-center z-30"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
        >
          <div className="w-full bg-white border-[1.5px] border-[#1C1C1E] rounded-[24px] p-[24px] flex flex-col gap-[16px]">
            <div className="flex flex-col gap-[4px]">
              <h2
                id="settings-title"
                className="text-[16px] leading-[22px] tracking-[-0.2px] font-semibold text-[#1C1C1E]"
              >
                Setting
              </h2>
              <p className="text-[13px] leading-[18px] text-[#6E6E73] tabular-nums">
                Nahrin · NIM 26106050100
              </p>
            </div>
            <div className="flex flex-col gap-[8px]">
              <button
                type="button"
                onClick={() => {
                  setShowSettings(false);
                  onResetPrototype();
                }}
                className="w-full h-11 px-[16px] bg-white text-[#1C1C1E] border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[14px] font-semibold flex items-center justify-center hover:bg-[#F5F5F7] transition-colors duration-120 cursor-pointer"
              >
                Reset prototipe
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSettings(false);
                  onLogout();
                }}
                className="w-full h-11 px-[16px] bg-white text-[#1C1C1E] border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[14px] font-semibold flex items-center justify-center hover:bg-[#F5F5F7] transition-colors duration-120 cursor-pointer"
              >
                Keluar (Login)
              </button>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="w-full h-11 px-[16px] bg-[#1C1C1E] text-white rounded-[12px] text-[14px] font-semibold flex items-center justify-center hover:opacity-90 transition-opacity duration-120 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
