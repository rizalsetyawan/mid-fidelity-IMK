import React from 'react';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';
import { TopBarHeader } from '../TopBarHeader';

interface LiveTrackerProsesScreenProps {
  onOpenMenu: () => void;
  onAdvanceToNotification: () => void;
}

export const LiveTrackerProsesScreen: React.FC<LiveTrackerProsesScreenProps> = ({
  onOpenMenu,
  onAdvanceToNotification,
}) => {
  return (
    <div className="flex-1 bg-[#F5F5F7] flex flex-col justify-between">
      {/* Top Chrome: Status Bar + Hamburger Header */}
      <div>
        <IosStatusBar time="09:41" />
        <TopBarHeader onOpenMenu={onOpenMenu} />
      </div>

      {/* Main Content */}
      <main className="flex-1 px-[20px] py-[24px] flex flex-col justify-between gap-[24px]">
        <div className="flex flex-col gap-[32px]">
          <h1 className="text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-[#1C1C1E] text-balance">
            Live tracker Pengajuan Surat
          </h1>

          {/* Vertical Stepper Timeline */}
          <ol className="relative flex flex-col gap-[24px]" aria-label="Status pengajuan surat">
            {/* Continuous 1.5px vertical connector line */}
            <div
              className="absolute left-4 top-4 bottom-4 w-[1.5px] bg-[#1C1C1E]"
              aria-hidden="true"
            />

            {/* Node 1: Completed */}
            <li className="relative z-10 flex items-center gap-[16px]">
              <div className="w-8 h-8 rounded-full bg-white border-[1.5px] border-[#1C1C1E] flex items-center justify-center shrink-0 text-[#1C1C1E]">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[14px] leading-[20px] font-normal text-[#1C1C1E]">
                Masuk ke sistem (selesai)
              </span>
            </li>

            {/* Node 2: In Progress (Radial Spinner) — tap to advance to lock-screen notification */}
            <li className="relative z-10">
              <button
                type="button"
                onClick={onAdvanceToNotification}
                className="w-full min-h-[44px] flex items-center gap-[16px] text-left cursor-pointer hover:opacity-75 transition-opacity duration-120 ease-out"
              >
                <div className="w-8 h-8 rounded-full bg-white border-[1.5px] border-[#1C1C1E] flex items-center justify-center shrink-0 text-[#1C1C1E]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="animate-sia-spinner"
                  >
                    <line x1="12" y1="3" x2="12" y2="6" />
                    <line x1="12" y1="18" x2="12" y2="21" />
                    <line x1="3" y1="12" x2="6" y2="12" />
                    <line x1="18" y1="12" x2="21" y2="12" />
                    <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
                    <line x1="16.2" y1="16.2" x2="18.4" y2="18.4" />
                    <line x1="18.4" y1="5.6" x2="16.2" y2="7.8" />
                    <line x1="7.8" y1="16.2" x2="5.6" y2="18.4" />
                  </svg>
                </div>
                <span className="text-[14px] leading-[20px] font-normal text-[#1C1C1E]">
                  Verifikasi TU (diproses)
                </span>
              </button>
            </li>

            {/* Node 3: Pending (Empty Circle) */}
            <li className="relative z-10 flex items-center gap-[16px]">
              <div
                className="w-8 h-8 rounded-full bg-white border-[1.5px] border-[#1C1C1E] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[14px] leading-[20px] font-normal text-[#6E6E73]">
                Pembuatan QR (belum)
              </span>
            </li>

            {/* Node 4: Pending (Empty Circle) */}
            <li className="relative z-10 flex items-center gap-[16px]">
              <div
                className="w-8 h-8 rounded-full bg-white border-[1.5px] border-[#1C1C1E] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[14px] leading-[20px] font-normal text-[#6E6E73]">
                Surat selesai dibuat (belum)
              </span>
            </li>
          </ol>
        </div>

        {/* Bottom Disabled Download Button */}
        <button
          type="button"
          disabled
          className="w-full h-12 px-[16px] bg-[#E5E5EA] text-[#1C1C1E] rounded-[12px] text-[15px] leading-[20px] tracking-[-0.1px] font-semibold flex items-center justify-center cursor-not-allowed"
        >
          Download
        </button>
      </main>

      <IosHomeIndicator />
    </div>
  );
};
