import React from 'react';
import { AutoFillData } from '../../types';
import { KonfirmasiAutofillScreen } from './KonfirmasiAutofillScreen';

interface PopupSelesaiModalProps {
  formData: AutoFillData;
  onChangeFormData: (next: AutoFillData) => void;
  onLiveTrack: () => void;
  onBackToMenu: () => void;
}

export const PopupSelesaiModal: React.FC<PopupSelesaiModalProps> = ({
  formData,
  onChangeFormData,
  onLiveTrack,
  onBackToMenu,
}) => {
  return (
    <div className="flex-1 flex flex-col relative">
      {/* Underlying Screen 4 */}
      <KonfirmasiAutofillScreen
        formData={formData}
        onChangeFormData={onChangeFormData}
        onOpenMenu={onBackToMenu}
        onConfirm={onLiveTrack}
        isObscured
      />

      {/* Dimmed Overlay (#E5E5EA at 65% opacity) + Center Apple-Style Modal */}
      <div className="absolute top-11 bottom-5 inset-x-0 bg-[#E5E5EA]/65 px-[20px] flex items-center justify-center z-10">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-selesai-title"
          className="w-full bg-white border-[1.5px] border-[#1C1C1E] rounded-[24px] p-[24px] flex flex-col items-center text-center gap-[16px]"
        >
          {/* 64x64px Circular Checkmark Outline Icon */}
          <div className="w-16 h-16 rounded-full border-[1.5px] border-[#1C1C1E] flex items-center justify-center text-[#1C1C1E]">
            <svg
              width="32"
              height="32"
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

          <h1
            id="popup-selesai-title"
            className="text-[16px] leading-[22px] tracking-[-0.2px] font-semibold text-[#1C1C1E] text-balance"
          >
            Surat telah berhasil diajukan
          </h1>

          {/* Stacked Action Buttons */}
          <div className="w-full flex flex-col gap-[12px] pt-[4px]">
            <button
              type="button"
              onClick={onLiveTrack}
              className="w-full h-12 px-[16px] bg-[#1C1C1E] text-white rounded-[12px] text-[15px] leading-[20px] tracking-[-0.1px] font-semibold flex items-center justify-center hover:opacity-90 transition-opacity duration-120 ease-out cursor-pointer"
            >
              Live track
            </button>
            <button
              type="button"
              onClick={onBackToMenu}
              className="w-full h-12 px-[16px] bg-white text-[#1C1C1E] border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[15px] leading-[20px] tracking-[-0.1px] font-semibold flex items-center justify-center hover:bg-[#F5F5F7] transition-colors duration-120 ease-out cursor-pointer"
            >
              Kembali ke menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
