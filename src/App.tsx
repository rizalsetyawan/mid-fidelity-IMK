/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DesktopScreenNav } from './components/DesktopScreenNav';
import { DashboardSidebarScreen } from './components/screens/DashboardSidebarScreen';
import { KonfirmasiAutofillScreen } from './components/screens/KonfirmasiAutofillScreen';
import { LiveTrackerProsesScreen } from './components/screens/LiveTrackerProsesScreen';
import { LiveTrackerSelesaiScreen } from './components/screens/LiveTrackerSelesaiScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { NotifikasiLockscreen } from './components/screens/NotifikasiLockscreen';
import { PengajuanSuratScreen } from './components/screens/PengajuanSuratScreen';
import { PopupSelesaiModal } from './components/screens/PopupSelesaiModal';
import { SuratBerQrScreen } from './components/screens/SuratBerQrScreen';
import {
  AutoFillData,
  LETTER_OPTIONS,
  LetterOption,
  ScreenId,
  SidebarActiveItem,
} from './types';

const INITIAL_FORM_DATA: AutoFillData = {
  nama: 'Nahrin',
  ttl: '',
  domisili: 'Nologaten',
  nim: '26106050100',
  tambahan: '',
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(1);
  const [lastMainScreen, setLastMainScreen] = useState<ScreenId>(3);
  const [sidebarActiveItem, setSidebarActiveItem] =
    useState<SidebarActiveItem>('pengajuan');

  const [username, setUsername] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<LetterOption>(
    LETTER_OPTIONS[0],
  );
  const [hasAttachment, setHasAttachment] = useState(false);
  const [formData, setFormData] = useState<AutoFillData>(INITIAL_FORM_DATA);
  const [isTrackerCompleted, setIsTrackerCompleted] = useState(false);

  const openSidebarFrom = (fromScreen: ScreenId, active: SidebarActiveItem) => {
    setLastMainScreen(fromScreen);
    setSidebarActiveItem(active);
    setCurrentScreen(2);
  };

  const handleReset = () => {
    setCurrentScreen(1);
    setLastMainScreen(3);
    setSidebarActiveItem('pengajuan');
    setUsername('');
    setSelectedLetter(LETTER_OPTIONS[0]);
    setHasAttachment(false);
    setFormData(INITIAL_FORM_DATA);
    setIsTrackerCompleted(false);
  };

  const handleJumpToScreen = (screen: ScreenId) => {
    if (screen === 8 || screen === 9) {
      setIsTrackerCompleted(true);
    } else if (screen === 6) {
      setIsTrackerCompleted(false);
    }
    if (screen === 6 || screen === 8) {
      setSidebarActiveItem('tracker');
    } else if (screen === 3 || screen === 4 || screen === 5) {
      setSidebarActiveItem('pengajuan');
    }
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 1:
        return (
          <LoginScreen
            username={username}
            onUsernameChange={setUsername}
            onLogin={() => {
              setSidebarActiveItem('pengajuan');
              setLastMainScreen(3);
              setCurrentScreen(2);
            }}
          />
        );
      case 2:
        return (
          <DashboardSidebarScreen
            activeItem={sidebarActiveItem}
            isTrackerCompleted={isTrackerCompleted}
            onSelectPengajuan={() => {
              setSidebarActiveItem('pengajuan');
              setLastMainScreen(3);
              setCurrentScreen(3);
            }}
            onSelectTracker={() => {
              setSidebarActiveItem('tracker');
              const target = isTrackerCompleted ? 8 : 6;
              setLastMainScreen(target);
              setCurrentScreen(target);
            }}
            onCloseDrawer={() => {
              setCurrentScreen(lastMainScreen);
            }}
            onLogout={() => {
              setCurrentScreen(1);
            }}
            onResetPrototype={handleReset}
          />
        );
      case 3:
        return (
          <PengajuanSuratScreen
            selectedLetter={selectedLetter}
            onSelectLetter={setSelectedLetter}
            hasAttachment={hasAttachment}
            onToggleAttachment={() => setHasAttachment((prev) => !prev)}
            onOpenMenu={() => openSidebarFrom(3, 'pengajuan')}
            onConfirm={() => setCurrentScreen(4)}
          />
        );
      case 4:
        return (
          <KonfirmasiAutofillScreen
            formData={formData}
            onChangeFormData={setFormData}
            onOpenMenu={() => openSidebarFrom(4, 'pengajuan')}
            onConfirm={() => setCurrentScreen(5)}
          />
        );
      case 5:
        return (
          <PopupSelesaiModal
            formData={formData}
            onChangeFormData={setFormData}
            onLiveTrack={() => {
              setIsTrackerCompleted(false);
              setSidebarActiveItem('tracker');
              setLastMainScreen(6);
              setCurrentScreen(6);
            }}
            onBackToMenu={() => {
              setSidebarActiveItem('pengajuan');
              setLastMainScreen(3);
              setCurrentScreen(2);
            }}
          />
        );
      case 6:
        return (
          <LiveTrackerProsesScreen
            onOpenMenu={() => openSidebarFrom(6, 'tracker')}
            onAdvanceToNotification={() => setCurrentScreen(7)}
          />
        );
      case 7:
        return (
          <NotifikasiLockscreen
            onOpenNotification={() => {
              setIsTrackerCompleted(true);
              setSidebarActiveItem('tracker');
              setLastMainScreen(8);
              setCurrentScreen(8);
            }}
          />
        );
      case 8:
        return (
          <LiveTrackerSelesaiScreen
            onOpenMenu={() => openSidebarFrom(8, 'tracker')}
            onDownload={() => setCurrentScreen(9)}
          />
        );
      case 9:
        return (
          <SuratBerQrScreen
            documentTitle={selectedLetter.documentTitle}
            onReturnToTracker={() => setCurrentScreen(8)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#E5E5EA] flex items-center justify-center sm:p-[16px]">
      <div className="w-full max-w-[393px] lg:max-w-none flex items-center justify-center gap-[32px]">
        {/* Desktop-only screen jumper outside the 393x852 iOS viewport */}
        <DesktopScreenNav
          currentScreen={currentScreen}
          onSelectScreen={handleJumpToScreen}
          onReset={handleReset}
        />

        {/* Centered 393x852 iOS Viewport Frame */}
        <div
          className="w-full max-w-[393px] min-h-screen sm:min-h-[852px] sm:h-[852px] bg-[#F5F5F7] sm:border-[1.5px] sm:border-[#1C1C1E] sm:rounded-[40px] flex flex-col overflow-hidden shrink-0"
          role="region"
          aria-label="Layar iOS SIA UIN Sunan Kalijaga"
        >
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}
