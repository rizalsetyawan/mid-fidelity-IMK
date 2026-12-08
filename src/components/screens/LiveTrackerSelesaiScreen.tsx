import React from 'react';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';
import { TopBarHeader } from '../TopBarHeader';

interface LiveTrackerSelesaiScreenProps {
  onOpenMenu: () => void;
  onDownload: () => void;
}

const COMPLETED_STEPS = [
  'Masuk ke sistem (selesai)',
  'Verifikasi TU (selesai)',
  'Pembuatan QR (selesai)',
  'Surat sudah selesai (selesai)',
];

export const LiveTrackerSelesaiScreen: React.FC<LiveTrackerSelesaiScreenProps> = ({
  onOpenMenu,
  onDownload,
}) => {
  return (
    <div className="flex-1 bg-[#F5F5F7] flex flex-col justify-between">
      {/* Top Chrome: Status Bar + Hamburger Header */}
      <div>
        <IosStatusBar time="15:51" />
        <TopBarHeader onOpenMenu={onOpenMenu} />
      </div>

      {/* Main Content */}
      <main className="flex-1 px-[20px] py-[24px] flex flex-col justify-between gap-[24px]">
        <div className="flex flex-col gap-[32px]">
          <h1 className="text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-[#1C1C1E] text-balance">
            Live tracker Pengajuan Surat
          </h1>

          {/* Vertical Stepper Timeline (All 4 Completed) */}
          <ol
            className="relative flex flex-col gap-[24px]"
            aria-label="Status pengajuan surat selesai"
          >
            {/* Continuous 1.5px vertical connector line */}
            <div
              className="absolute left-4 top-4 bottom-4 w-[1.5px] bg-[#1C1C1E]"
              aria-hidden="true"
            />

            {COMPLETED_STEPS.map((label) => (
              <li key={label} className="relative z-10 flex items-center gap-[16px]">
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
                  {label}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom Enabled Primary Download Button */}
        <button
          type="button"
          onClick={onDownload}
          className="w-full h-12 px-[16px] bg-[#1C1C1E] text-white rounded-[12px] text-[15px] leading-[20px] tracking-[-0.1px] font-semibold flex items-center justify-center transition-opacity duration-120 ease-out hover:opacity-90 cursor-pointer"
        >
          Download
        </button>
      </main>

      <IosHomeIndicator />
    </div>
  );
};
