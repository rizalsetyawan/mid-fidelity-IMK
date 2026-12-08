import React, { useState } from 'react';
import { LETTER_OPTIONS, LetterOption } from '../../types';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';
import { TopBarHeader } from '../TopBarHeader';

interface PengajuanSuratScreenProps {
  selectedLetter: LetterOption;
  onSelectLetter: (option: LetterOption) => void;
  hasAttachment: boolean;
  onToggleAttachment: () => void;
  onOpenMenu: () => void;
  onConfirm: () => void;
}

export const PengajuanSuratScreen: React.FC<PengajuanSuratScreenProps> = ({
  selectedLetter,
  onSelectLetter,
  hasAttachment,
  onToggleAttachment,
  onOpenMenu,
  onConfirm,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="flex-1 bg-[#F5F5F7] flex flex-col justify-between">
      {/* Top Chrome: Status Bar + Minimal Hamburger Header */}
      <div>
        <IosStatusBar time="09:41" />
        <TopBarHeader onOpenMenu={onOpenMenu} />
      </div>

      {/* Main Content Stack */}
      <main className="flex-1 px-[20px] py-[24px] flex flex-col justify-between gap-[24px]">
        <div className="flex flex-col gap-[24px]">
          {/* 1. Dropdown Selector: Surat aktif */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="w-full h-12 px-[16px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-[12px] min-w-0">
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
                  className="shrink-0 text-[#1C1C1E]"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span className="text-[15px] leading-[20px] tracking-[-0.1px] font-semibold text-[#1C1C1E] truncate">
                  {selectedLetter.label}
                </span>
              </span>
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
                className={`shrink-0 text-[#1C1C1E] transition-transform duration-120 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {dropdownOpen && (
              <ul
                role="listbox"
                aria-label="Jenis surat"
                className="absolute left-0 right-0 top-[54px] z-20 bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] overflow-hidden"
              >
                {LETTER_OPTIONS.map((option, idx) => {
                  const isSelected = option.id === selectedLetter.id;
                  return (
                    <li key={option.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onSelectLetter(option);
                          setDropdownOpen(false);
                        }}
                        className={`w-full min-h-[44px] px-[16px] py-[10px] text-left text-[14px] leading-[20px] flex items-center justify-between transition-colors duration-120 cursor-pointer ${
                          idx > 0 ? 'border-t border-[#E5E5EA]' : ''
                        } ${
                          isSelected
                            ? 'bg-[#F5F5F7] font-semibold text-[#1C1C1E]'
                            : 'bg-white font-normal text-[#1C1C1E] hover:bg-[#F5F5F7]'
                        }`}
                      >
                        <span>{option.label}</span>
                        {isSelected && (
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
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* 2. Section Heading & Numbered List: Persyaratan */}
          <section className="flex flex-col gap-[12px]">
            <h1 className="text-[20px] leading-[26px] tracking-[-0.3px] font-bold text-[#1C1C1E]">
              Persyaratan
            </h1>
            <ol className="flex flex-col gap-[12px]">
              {selectedLetter.requirements.map((req, index) => (
                <li key={req} className="flex items-center gap-[8px]">
                  <span className="text-[14px] leading-[20px] font-normal text-[#1C1C1E]">
                    {index + 1}. {req}
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-[8px]">
                <span className="text-[14px] leading-[20px] font-normal text-[#1C1C1E]">
                  3.
                </span>
                <span
                  className="h-3 w-36 bg-[#C7C7CC] rounded-full inline-block"
                  aria-hidden="true"
                />
              </li>
              <li className="flex items-center gap-[8px]">
                <span className="text-[14px] leading-[20px] font-normal text-[#1C1C1E]">
                  4.
                </span>
                <span
                  className="h-3 w-32 bg-[#C7C7CC] rounded-full inline-block"
                  aria-hidden="true"
                />
              </li>
            </ol>
          </section>

          {/* 3. Upload Dropzone Card */}
          <button
            type="button"
            onClick={onToggleAttachment}
            className="w-full bg-white border-[1.5px] border-dashed border-[#1C1C1E] rounded-[16px] p-[24px] flex flex-col items-center justify-center gap-[8px] text-center cursor-pointer hover:bg-[#F5F5F7] transition-colors duration-120 ease-out"
          >
            <div className="w-10 h-10 rounded-[12px] border-[1.5px] border-[#1C1C1E] flex items-center justify-center text-[#1C1C1E]">
              {hasAttachment ? (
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
                  <path d="M5 13l4 4L19 7" />
                </svg>
              ) : (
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
                  <path d="M12 16V4" />
                  <path d="M7 9l5-5 5 5" />
                  <path d="M4 20h16" />
                </svg>
              )}
            </div>
            <h2 className="text-[16px] leading-[22px] tracking-[-0.2px] font-semibold text-[#1C1C1E]">
              Upload
            </h2>
            <p className="text-[12px] leading-[16px] font-normal text-[#6E6E73]">
              {hasAttachment ? 'berkas_persyaratan.pdf' : 'Upload persyaratan'}
            </p>
          </button>
        </div>

        {/* 4. Bottom Full-Width Primary Button */}
        <button
          type="button"
          onClick={onConfirm}
          className="w-full h-12 px-[16px] bg-[#1C1C1E] text-white rounded-[12px] text-[15px] leading-[20px] tracking-[-0.1px] font-semibold flex items-center justify-center hover:opacity-90 transition-opacity duration-120 ease-out cursor-pointer"
        >
          Konfirmasi
        </button>
      </main>

      <IosHomeIndicator />
    </div>
  );
};
