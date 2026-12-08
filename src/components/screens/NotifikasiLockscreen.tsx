import React from 'react';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';

interface NotifikasiLockscreenProps {
  onOpenNotification: () => void;
}

export const NotifikasiLockscreen: React.FC<NotifikasiLockscreenProps> = ({
  onOpenNotification,
}) => {
  return (
    <div className="flex-1 bg-[#F5F5F7] flex flex-col justify-between">
      <IosStatusBar time="15:51" />

      {/* Lock Screen Content */}
      <main className="flex-1 px-[20px] py-[16px] flex flex-col items-center gap-[48px]">
        {/* Top Floating Apple-Style Notification Banner (20px radius) */}
        <button
          type="button"
          onClick={onOpenNotification}
          aria-label="Notifikasi SIA: Surat sudah selesai"
          className="w-full bg-white border-[1.5px] border-[#1C1C1E] rounded-[20px] p-[16px] flex items-center gap-[12px] text-left cursor-pointer hover:opacity-90 transition-opacity duration-120 ease-out"
        >
          <div
            className="w-10 h-10 rounded-full border-[1.5px] border-[#1C1C1E] bg-[#F5F5F7] shrink-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-[12px] leading-[16px] font-normal text-[#1C1C1E]">
              SIA
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[15px] leading-[20px] tracking-[-0.1px] font-semibold text-[#1C1C1E]">
              SIA
            </h2>
            <p className="text-[14px] leading-[20px] font-normal text-[#1C1C1E]">
              Surat sudah selesai
            </p>
          </div>
        </button>

        {/* Large Bold Centered iOS Lock-Screen Digital Clock */}
        <div
          className="pt-[24px] flex flex-col items-center justify-center"
          aria-label="Jam 15:51"
        >
          <svg
            width="220"
            height="80"
            viewBox="0 0 220 80"
            role="img"
            aria-label="15:51"
          >
            <text
              x="110"
              y="62"
              textAnchor="middle"
              fill="#1C1C1E"
              fontFamily="Inter, sans-serif"
              fontSize="68"
              fontWeight="700"
              letterSpacing="-2"
            >
              15:51
            </text>
          </svg>
        </div>
      </main>

      <IosHomeIndicator />
    </div>
  );
};
