import React, { useState } from 'react';
import { IosHomeIndicator, IosStatusBar } from '../IosChrome';

interface LoginScreenProps {
  username: string;
  onUsernameChange: (value: string) => void;
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  username,
  onUsernameChange,
  onLogin,
}) => {
  const [password, setPassword] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="flex-1 bg-[#F5F5F7] flex flex-col justify-between relative">
      <IosStatusBar time="09:41" className="relative z-20" />

      <main className="flex-1 px-[20px] py-[48px] flex flex-col justify-center">
        <div className="flex flex-col items-center text-center mb-[32px] gap-[16px]">
          {/* Circular Wireframe Logo Placeholder (80x80px) */}
          <div
            className="w-20 h-20 rounded-full border-[1.5px] border-[#1C1C1E] bg-white flex items-center justify-center"
            aria-label="Logo UIN Sunan Kalijaga"
          >
            <span className="text-[13px] leading-[18px] font-medium text-[#6E6E73]">
              LOGO
            </span>
          </div>
          <h1 className="text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-[#1C1C1E] text-balance max-w-[240px]">
            Sistem Informasi Akademik
          </h1>
        </div>

        {/* Login Form Stack */}
        <form className="flex flex-col gap-[12px]" onSubmit={handleSubmit}>
          {/* Username Input */}
          <label className="block">
            <span className="sr-only">Username</span>
            <div className="h-12 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] flex items-center gap-[12px] focus-within:ring-1 focus-within:ring-[#1C1C1E]">
              <span aria-hidden="true" className="text-[#1C1C1E] shrink-0">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 20a7 7 0 0 1 14 0" />
                </svg>
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => onUsernameChange(e.target.value)}
                placeholder="Username"
                autoComplete="username"
                className="w-full bg-transparent border-0 p-0 text-[14px] leading-[20px] text-[#1C1C1E] placeholder:text-[#6E6E73] focus:outline-none focus:ring-0"
              />
            </div>
          </label>

          {/* Password Input */}
          <label className="block">
            <span className="sr-only">Password</span>
            <div className="h-12 px-[12px] bg-white border-[1.5px] border-[#1C1C1E] rounded-[12px] flex items-center gap-[12px] focus-within:ring-1 focus-within:ring-[#1C1C1E]">
              <span aria-hidden="true" className="text-[#1C1C1E] shrink-0">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="8" cy="14" r="3.5" />
                  <path d="M11 11.5L19 4" />
                  <path d="M16 7l2 2" />
                  <path d="M18.5 4.5l2 2" />
                </svg>
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
                className="w-full bg-transparent border-0 p-0 text-[14px] leading-[20px] text-[#1C1C1E] placeholder:text-[#6E6E73] focus:outline-none focus:ring-0"
              />
            </div>
          </label>

          {/* Forgot Password Link */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowForgotModal(true)}
              className="min-h-[44px] px-[4px] flex items-center text-[13px] leading-[18px] font-medium text-[#1C1C1E] hover:underline cursor-pointer"
            >
              Lupa password?
            </button>
          </div>

          {/* Primary Login Button */}
          <div className="pt-[4px]">
            <button
              type="submit"
              className="w-full h-12 px-[16px] bg-[#1C1C1E] text-white rounded-[12px] text-[15px] leading-[20px] tracking-[-0.1px] font-semibold flex items-center justify-center transition-opacity duration-120 ease-out hover:opacity-90 cursor-pointer"
            >
              Login
            </button>
          </div>
        </form>
      </main>

      <IosHomeIndicator className="relative z-20" />

      {/* Monochrome Lupa Password Dialog */}
      {showForgotModal && (
        <div
          className="absolute inset-0 bg-[#E5E5EA]/65 px-[20px] flex items-center justify-center z-30"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-password-title"
        >
          <div className="w-full bg-white border-[1.5px] border-[#1C1C1E] rounded-[24px] p-[24px] flex flex-col gap-[16px]">
            <h2
              id="forgot-password-title"
              className="text-[16px] leading-[22px] tracking-[-0.2px] font-semibold text-[#1C1C1E]"
            >
              Lupa password?
            </h2>
            <p className="text-[14px] leading-[20px] text-[#6E6E73]">
              Silakan hubungi layanan PTIPD atau Bagian Akademik Fakultas untuk melakukan reset password akun SIA UIN Sunan Kalijaga.
            </p>
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="w-full h-12 px-[16px] bg-[#1C1C1E] text-white rounded-[12px] text-[15px] leading-[20px] font-semibold flex items-center justify-center hover:opacity-90 transition-opacity duration-120 cursor-pointer"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
