import React, { useState } from 'react';
import {
  ChevronLeft,
  Cloud,
  CloudOff,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  Signal,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { AppScreen } from '../types';
import { SCREEN_DIRECTORY } from '../data/mockData';

interface AndroidShellProps {
  children: React.ReactNode;
  currentScreen: AppScreen;
  showLogoutSheet: boolean;
  canGoBack: boolean;
  firebaseEmail: string | null;
  authLoading: boolean;
  onGoogleSignIn: () => void;
  onAndroidBack: () => void;
  onAndroidHome: () => void;
  onJumpToScreen: (screenId: string) => void;
  onResetPrototype: () => void;
  toastMessage: string | null;
}

export function AndroidShell({
  children,
  currentScreen,
  showLogoutSheet,
  canGoBack,
  firebaseEmail,
  authLoading,
  onGoogleSignIn,
  onAndroidBack,
  onAndroidHome,
  onJumpToScreen,
  onResetPrototype,
  toastMessage,
}: AndroidShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [fullViewDesktop, setFullViewDesktop] = useState(false);

  const isDarkStatusBar = currentScreen === 'video-call';
  const activeDirectoryId = showLogoutSheet ? 'logout-sheet' : currentScreen;

  const groupedScreens = SCREEN_DIRECTORY.reduce<Record<string, typeof SCREEN_DIRECTORY>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-dvh w-full bg-[#E8ECE7] flex flex-col lg:flex-row items-stretch lg:items-center lg:justify-center lg:gap-8 lg:p-5">
      {/* Desktop Prototype Flow Navigator (hidden on actual mobile/Android viewports) */}
      {!fullViewDesktop && (
        <aside
          className={`hidden lg:flex flex-col bg-white/95 backdrop-blur-md border border-[#DCE3DD] rounded-3xl shadow-sm transition-all duration-200 overflow-hidden ${
            sidebarOpen
              ? 'w-[332px] h-[min(824px,calc(100dvh-2.5rem))]'
              : 'w-[72px] h-[min(824px,calc(100dvh-2.5rem))]'
          }`}
        >
          <div className="p-4 border-b border-[#E5EAE5] flex items-center justify-between gap-2 shrink-0">
            {sidebarOpen ? (
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#315C49] shrink-0" />
                  <h2 className="text-sm font-semibold text-[#1B2620] truncate">
                    Prototipe RuangTenang
                  </h2>
                </div>
                <p className="text-xs text-[#5F6D65] mt-0.5 truncate">
                  18 layar Android interaktif
                </p>
              </div>
            ) : (
              <Smartphone className="w-5 h-5 text-[#315C49] mx-auto" />
            )}

            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              title={sidebarOpen ? 'Ciutkan panel' : 'Buka panel layar'}
              className="w-9 h-9 rounded-xl hover:bg-[#F2F5F2] flex items-center justify-center text-[#5F6D65] transition-colors shrink-0"
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>

          {sidebarOpen && (
            <>
              {/* Firebase Cloud Sync Bar */}
              <div className="px-3.5 py-2.5 border-b border-[#EEF2EE] bg-[#FAFBF9] shrink-0">
                {firebaseEmail ? (
                  <div className="flex items-center gap-2 text-xs text-[#315C49]">
                    <Cloud className="w-4 h-4 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold truncate">Tersambung ke Firebase</div>
                      <div className="text-[11px] text-[#5F6D65] truncate">{firebaseEmail}</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 text-xs text-[#5F6D65]">
                      <CloudOff className="w-4 h-4 shrink-0 text-[#849189]" />
                      <span className="truncate">Mode pratinjau lokal</span>
                    </div>
                    <button
                      type="button"
                      disabled={authLoading}
                      onClick={onGoogleSignIn}
                      className="px-2.5 py-1.5 rounded-lg bg-[#315C49] hover:bg-[#254839] text-white text-[11px] font-semibold whitespace-nowrap shrink-0 disabled:opacity-60"
                    >
                      {authLoading ? 'Memuat...' : 'Masuk Google'}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-4 no-scrollbar">
                {Object.entries(groupedScreens).map(([groupName, items]) => (
                  <div key={groupName}>
                    <div className="px-2 pb-1.5 text-[11px] font-semibold text-[#5F6D65] tracking-wide">
                      {groupName}
                    </div>
                    <div className="space-y-1">
                      {items.map((item) => {
                        const isActive = activeDirectoryId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onJumpToScreen(item.id)}
                            className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between gap-2 ${
                              isActive
                                ? 'bg-[#315C49] text-white'
                                : 'hover:bg-[#EFF3EE] text-[#1B2620]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold truncate">{item.label}</div>
                              <div
                                className={`text-[11px] truncate ${
                                  isActive ? 'text-white/80' : 'text-[#5F6D65]'
                                }`}
                              >
                                {item.subtitle}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-[#E5EAE5] flex items-center gap-2 bg-[#FAFBF9] shrink-0">
                <button
                  type="button"
                  onClick={onResetPrototype}
                  className="flex-1 min-h-[40px] px-3 py-2 rounded-xl border border-[#DCE3DD] bg-white hover:bg-[#F2F5F2] text-xs font-medium text-[#1B2620] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset data</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFullViewDesktop(true)}
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-[#E9F0EB] hover:bg-[#DCE7DF] text-xs font-medium text-[#315C49] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Fokus HP</span>
                </button>
              </div>
            </>
          )}
        </aside>
      )}

      {/* Main Android Device Viewport */}
      <div className="relative flex flex-col items-center justify-center w-full lg:w-auto">
        {fullViewDesktop && (
          <button
            type="button"
            onClick={() => setFullViewDesktop(false)}
            className="hidden lg:inline-flex items-center gap-1.5 mb-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DCE3DD] text-xs font-medium text-[#1B2620] shadow-sm hover:bg-[#F5F7F4] transition-colors"
          >
            <Minimize2 className="w-3.5 h-3.5 text-[#315C49]" />
            <span>Tampilkan daftar 18 layar</span>
          </button>
        )}

        {/* Android Device Shell: full-screen on mobile (< lg), responsive Android frame on desktop (lg+) */}
        <div
          className={`relative w-full min-h-dvh lg:min-h-0 lg:w-[392px] ${
            fullViewDesktop
              ? 'lg:h-[min(824px,calc(100dvh-4.5rem))]'
              : 'lg:h-[min(824px,calc(100dvh-2.5rem))]'
          } bg-[#F7F8F5] lg:rounded-[44px] lg:border-[10px] lg:border-[#1E2421] lg:shadow-[0_28px_70px_rgba(20,30,24,0.22)] flex flex-col overflow-hidden`}
        >
          {/* Android Status Bar (with centered punch-hole camera on desktop) */}
          <div
            className={`shrink-0 h-8 px-5 flex items-center justify-between text-[11px] font-semibold select-none transition-colors z-40 ${
              isDarkStatusBar
                ? 'bg-[#13241C] text-white'
                : 'bg-[#F7F8F5] text-[#1B2620]'
            }`}
          >
            <span className="tabular-nums tracking-tight">9:41</span>

            <div
              className="hidden lg:block w-3 h-3 rounded-full bg-[#101412] ring-1 ring-white/10"
              aria-hidden="true"
            />

            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" strokeWidth={2.2} />
              <Wifi className="w-3.5 h-3.5" strokeWidth={2.2} />
              <div className="flex items-center gap-0.5">
                <div
                  className={`w-[18px] h-[10px] rounded-[2.5px] border p-[1.5px] flex items-center ${
                    isDarkStatusBar ? 'border-white/80' : 'border-[#1B2620]/80'
                  }`}
                >
                  <div
                    className={`w-[11px] h-full rounded-[1px] ${
                      isDarkStatusBar ? 'bg-white' : 'bg-[#1B2620]'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Screen Content Container */}
          <div className="relative flex-1 flex flex-col overflow-hidden">
            {children}

            {/* Floating Android Toast */}
            {toastMessage && (
              <div className="absolute bottom-20 left-4 right-4 z-50 flex justify-center pointer-events-none">
                <div className="px-4 py-2.5 rounded-2xl bg-[#1E2B24] text-white text-xs font-medium shadow-lg text-center max-w-[330px] sheet-enter">
                  {toastMessage}
                </div>
              </div>
            )}
          </div>

          {/* Android System Gesture / Navigation Bar */}
          <div
            className={`shrink-0 h-6 px-6 flex items-center justify-between select-none transition-colors z-40 ${
              isDarkStatusBar
                ? 'bg-[#13241C] text-white/60'
                : 'bg-white border-t border-[#EEF1EE] text-[#5F6D65]'
            }`}
          >
            <button
              type="button"
              onClick={onAndroidBack}
              disabled={!canGoBack}
              aria-label="Tombol kembali Android"
              className={`p-1 rounded-md transition-opacity ${
                canGoBack ? 'opacity-80 hover:opacity-100 cursor-pointer' : 'opacity-20 cursor-default'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onAndroidHome}
              aria-label="Gesture bar beranda Android"
              className={`w-24 h-1 rounded-full transition-colors ${
                isDarkStatusBar ? 'bg-white/40 hover:bg-white/70' : 'bg-[#1B2620]/25 hover:bg-[#1B2620]/45'
              }`}
            />

            <span className="w-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
