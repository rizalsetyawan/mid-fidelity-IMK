import React, { useState } from 'react';
import { AutoFillData } from '../../types';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';
import { TopBarHeader } from '../TopBarHeader';

interface KonfirmasiAutofillScreenProps {
  formData: AutoFillData;
  onChangeFormData: (next: AutoFillData) => void;
  onOpenMenu: () => void;
  onConfirm: () => void;
  isObscured?: boolean;
}

export const KonfirmasiAutofillScreen: React.FC<KonfirmasiAutofillScreenProps> = ({
  formData,
  onChangeFormData,
  onOpenMenu,
  onConfirm,
  isObscured = false,
}) => {
  const [editingTtl, setEditingTtl] = useState(false);
  const [editingTambahan, setEditingTambahan] = useState(false);

  const hasMissingFields =
    !formData.nama.trim() ||
    !formData.ttl.trim() ||
    !formData.domisili.trim() ||
    !formData.nim.trim() ||
    !formData.tambahan.trim();

  return (
    <div className="flex-1 bg-[#F5F5F7] flex flex-col justify-between relative">
      {/* Top Chrome: Status Bar + Minimal Hamburger Header */}
      <div>
        <IosStatusBar time="09:41" className="relative z-20" />
        <TopBarHeader onOpenMenu={onOpenMenu} disabled={isObscured} />
      </div>

      {/* Main Content */}
      <main
        className={`flex-1 px-[20px] py-[16px] flex flex-col justify-between gap-[16px] ${
          isObscured ? 'opacity-40 pointer-events-none select-none' : ''
        }`}
        aria-hidden={isObscured}
      >
        <div className="flex flex-col gap-[16px]">
          {/* Title & Compact Document Preview Box */}
          <div className="flex flex-col gap-[12px]">
            <h1 className="text-[20px] leading-[26px] tracking-[-0.3px] font-bold text-[#1C1C1E]">
              Konfirmasi auto-fill data
            </h1>
            <div
              className="w-20 h-20 rounded-[12px] border-[1.5px] border-[#1C1C1E] bg-white p-[8px] flex flex-col justify-center gap-[4px]"
              aria-label="Pratinjau dokumen"
            >
              <div className="h-1.5 w-10 bg-[#C7C7CC] rounded-full" />
              <div className="h-1.5 w-14 bg-[#C7C7CC] rounded-full" />
              <div className="h-1.5 w-12 bg-[#C7C7CC] rounded-full" />
              <div className="h-1.5 w-8 bg-[#C7C7CC] rounded-full" />
            </div>
          </div>

          {/* Auto-Fill Form (2-column label-to-input alignment with *) */}
          <form
            className="flex flex-col gap-[12px]"
            onSubmit={(e) => {
              e.preventDefault();
              onConfirm();
            }}
          >
            {/* 1. Nama */}
            <label className="flex items-center gap-[12px]">
              <span className="w-20 shrink-0 text-[13px] leading-[18px] font-medium text-[#1C1C1E]">
                Nama
              </span>
              <div className="flex-1 flex items-center gap-[8px]">
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) =>
                    onChangeFormData({ ...formData, nama: e.target.value })
                  }
                  className="w-full h-10 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[14px] leading-[20px] text-[#1C1C1E] focus:outline-none focus:ring-1 focus:ring-[#1C1C1E]"
                />
                <span className="text-[13px] leading-[18px] font-medium text-[#1C1C1E] shrink-0">
                  *
                </span>
              </div>
            </label>

            {/* 2. TTL (skeleton bar inside input until clicked/filled) */}
            <div className="flex items-center gap-[12px]">
              <span className="w-20 shrink-0 text-[13px] leading-[18px] font-medium text-[#1C1C1E]">
                TTL
              </span>
              <div className="flex-1 flex items-center gap-[8px]">
                {editingTtl || formData.ttl ? (
                  <input
                    type="text"
                    autoFocus={editingTtl}
                    value={formData.ttl}
                    placeholder="Tempat, tanggal lahir"
                    onChange={(e) =>
                      onChangeFormData({ ...formData, ttl: e.target.value })
                    }
                    onBlur={() => setEditingTtl(false)}
                    className="w-full h-10 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[14px] leading-[20px] text-[#1C1C1E] placeholder:text-[#6E6E73] focus:outline-none focus:ring-1 focus:ring-[#1C1C1E]"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingTtl(true)}
                    aria-label="Input TTL belum terisi"
                    className="w-full h-10 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] flex items-center cursor-text"
                  >
                    <div className="h-2.5 w-3/4 bg-[#C7C7CC] rounded-full" />
                  </button>
                )}
                <span className="text-[13px] leading-[18px] font-medium text-[#1C1C1E] shrink-0">
                  *
                </span>
              </div>
            </div>

            {/* 3. Domisili */}
            <label className="flex items-center gap-[12px]">
              <span className="w-20 shrink-0 text-[13px] leading-[18px] font-medium text-[#1C1C1E]">
                Domisili
              </span>
              <div className="flex-1 flex items-center gap-[8px]">
                <input
                  type="text"
                  value={formData.domisili}
                  onChange={(e) =>
                    onChangeFormData({ ...formData, domisili: e.target.value })
                  }
                  className="w-full h-10 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[14px] leading-[20px] text-[#1C1C1E] focus:outline-none focus:ring-1 focus:ring-[#1C1C1E]"
                />
                <span className="text-[13px] leading-[18px] font-medium text-[#1C1C1E] shrink-0">
                  *
                </span>
              </div>
            </label>

            {/* 4. NIM */}
            <label className="flex items-center gap-[12px]">
              <span className="w-20 shrink-0 text-[13px] leading-[18px] font-medium text-[#1C1C1E]">
                NIM
              </span>
              <div className="flex-1 flex items-center gap-[8px]">
                <input
                  type="text"
                  value={formData.nim}
                  onChange={(e) =>
                    onChangeFormData({ ...formData, nim: e.target.value })
                  }
                  className="w-full h-10 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[14px] leading-[20px] text-[#1C1C1E] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#1C1C1E]"
                />
                <span className="text-[13px] leading-[18px] font-medium text-[#1C1C1E] shrink-0">
                  *
                </span>
              </div>
            </label>

            {/* 5. Wireframe label bar -> empty/skeleton input */}
            <div className="flex items-center gap-[12px]">
              <div className="w-20 shrink-0 flex flex-col gap-[4px]" aria-hidden="true">
                <div className="h-2.5 w-16 bg-[#C7C7CC] rounded-full" />
                <div className="h-2.5 w-12 bg-[#C7C7CC] rounded-full" />
              </div>
              <div className="flex-1 flex items-center gap-[8px]">
                {editingTambahan || formData.tambahan ? (
                  <input
                    type="text"
                    autoFocus={editingTambahan}
                    value={formData.tambahan}
                    placeholder="Data tambahan"
                    onChange={(e) =>
                      onChangeFormData({ ...formData, tambahan: e.target.value })
                    }
                    onBlur={() => setEditingTambahan(false)}
                    className="w-full h-10 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] text-[14px] leading-[20px] text-[#1C1C1E] placeholder:text-[#6E6E73] focus:outline-none focus:ring-1 focus:ring-[#1C1C1E]"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingTambahan(true)}
                    aria-label="Input tambahan kosong"
                    className="w-full h-10 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] flex items-center cursor-text"
                  >
                    <div className="h-2.5 w-1/2 bg-[#C7C7CC] rounded-full" />
                  </button>
                )}
                <span className="text-[13px] leading-[18px] font-medium text-[#1C1C1E] shrink-0">
                  *
                </span>
              </div>
            </div>
          </form>
        </div>

        {/* Footer Action with Inline Validation Helper */}
        <div className="flex flex-col gap-[8px]">
          <p className="text-[13px] leading-[18px] font-medium text-[#6E6E73]">
            {hasMissingFields
              ? '* masih ada data yang belum diisi'
              : '* semua data telah terisi'}
          </p>
          <button
            type="button"
            onClick={onConfirm}
            className="w-full h-12 px-[16px] bg-[#1C1C1E] text-white rounded-[12px] text-[15px] leading-[20px] tracking-[-0.1px] font-semibold flex items-center justify-center hover:opacity-90 transition-opacity duration-120 ease-out cursor-pointer"
          >
            Konfirmasi
          </button>
        </div>
      </main>

      <IosHomeIndicator className="relative z-20" />
    </div>
  );
};
