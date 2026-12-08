import React from 'react';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';

interface SuratBerQrScreenProps {
  documentTitle: string;
  onReturnToTracker: () => void;
}

export const SuratBerQrScreen: React.FC<SuratBerQrScreenProps> = ({
  documentTitle,
  onReturnToTracker,
}) => {
  return (
    <div className="flex-1 bg-[#F5F5F7] flex flex-col justify-between">
      <IosStatusBar time="15:51" />

      {/* Main Document Preview Area (16px outer margins) */}
      <main className="flex-1 px-[16px] py-[16px] flex flex-col justify-center">
        {/* Crisp White A4-Proportioned Official Letter Sheet (12px radius, 1.5px border) */}
        <button
          type="button"
          onClick={onReturnToTracker}
          aria-label={`Pratinjau ${documentTitle}, klik untuk kembali ke Live Tracker`}
          className="w-full min-h-[580px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] p-[24px] flex flex-col justify-between gap-[24px] text-left cursor-pointer hover:opacity-95 transition-opacity duration-120"
        >
          <div className="w-full flex flex-col gap-[24px]">
            {/* 1. Kop Surat (Header) */}
            <header className="pb-[16px] border-b-[1.5px] border-[#1C1C1E] flex items-center gap-[16px]">
              {/* Circular Institution Logo Placeholder (40x40px) */}
              <div
                className="w-10 h-10 rounded-full border-[1.5px] border-[#1C1C1E] shrink-0 flex items-center justify-center"
                aria-label="Logo instansi"
              >
                <div
                  className="w-4 h-4 rounded-full border-[1.5px] border-[#1C1C1E]"
                  aria-hidden="true"
                />
              </div>
              {/* Three Horizontal Institution Letterhead Skeleton Bars */}
              <div className="flex-1 flex flex-col gap-[8px]" aria-hidden="true">
                <div className="h-2.5 w-4/5 bg-[#8E8E93] rounded-full" />
                <div className="h-2 w-full bg-[#C7C7CC] rounded-full" />
                <div className="h-2 w-2/3 bg-[#C7C7CC] rounded-full" />
              </div>
            </header>

            {/* 2. Centered Bold Document Heading */}
            <h1 className="text-[20px] leading-[26px] tracking-[-0.3px] font-bold text-[#1C1C1E] text-center text-balance">
              {documentTitle}
            </h1>

            {/* 3. Body (Isi Surat) Skeleton Lines */}
            <section className="flex flex-col gap-[16px]" aria-label="Isi surat">
              {/* Opening paragraph */}
              <div className="flex flex-col gap-[8px]" aria-hidden="true">
                <div className="h-2.5 w-full bg-[#C7C7CC] rounded-full" />
                <div className="h-2.5 w-11/12 bg-[#C7C7CC] rounded-full" />
                <div className="h-2.5 w-3/4 bg-[#C7C7CC] rounded-full" />
              </div>

              {/* Student details block */}
              <div className="pl-[16px] flex flex-col gap-[8px]" aria-hidden="true">
                <div className="h-2.5 w-2/3 bg-[#8E8E93] rounded-full" />
                <div className="h-2.5 w-3/4 bg-[#C7C7CC] rounded-full" />
                <div className="h-2.5 w-1/2 bg-[#C7C7CC] rounded-full" />
              </div>

              {/* Closing paragraph */}
              <div className="flex flex-col gap-[8px]" aria-hidden="true">
                <div className="h-2.5 w-full bg-[#C7C7CC] rounded-full" />
                <div className="h-2.5 w-5/6 bg-[#C7C7CC] rounded-full" />
              </div>
            </section>
          </div>

          {/* 4. Verification Stamp: Crisp Square Wireframe QR Code (64x64px, 1.5px stroke) */}
          <div className="w-full flex justify-end pt-[16px]">
            <div
              className="w-16 h-16 border-[1.5px] border-[#1C1C1E] rounded-[6px] p-[4px] bg-white flex items-center justify-center text-[#1C1C1E]"
              aria-label="QR Terverifikasi"
            >
              <svg
                width="52"
                height="52"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="6" height="6" />
                <rect x="15" y="3" width="6" height="6" />
                <rect x="3" y="15" width="6" height="6" />
                <line x1="12" y1="4" x2="12" y2="8" />
                <line x1="12" y1="11" x2="12" y2="15" />
                <line x1="4" y1="12" x2="9" y2="12" />
                <line x1="15" y1="12" x2="20" y2="12" />
                <line x1="15" y1="15" x2="15" y2="20" />
                <line x1="18" y1="15" x2="21" y2="15" />
                <line x1="18" y1="18" x2="21" y2="21" />
                <line x1="12" y1="18" x2="12" y2="21" />
              </svg>
            </div>
          </div>
        </button>
      </main>

      <IosHomeIndicator />
    </div>
  );
};
