import React from 'react';
import { Home, MessageSquare, User } from 'lucide-react';

export type BottomTab = 'beranda' | 'konsultasi' | 'profil';

interface BottomNavProps {
  activeTab: BottomTab;
  onSelectTab: (tab: BottomTab) => void;
}

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  const items: Array<{ id: BottomTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }> = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'konsultasi', label: 'Konsultasi', icon: MessageSquare },
    { id: 'profil', label: 'Profil', icon: User },
  ];

  return (
    <nav
      aria-label="Navigasi utama"
      className="shrink-0 bg-white/95 backdrop-blur-md border-t border-[#E5EAE5] px-4 pt-1.5 pb-2 grid grid-cols-3 items-center z-30"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            className={`android-press min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
              isActive
                ? 'text-[#315C49]'
                : 'text-[#849189] hover:text-[#315C49]'
            }`}
          >
            <span
              className={`px-4 py-1 rounded-full transition-colors ${
                isActive ? 'bg-[#E9F0EB]' : 'bg-transparent'
              }`}
            >
              <Icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.2 : 1.7} />
            </span>
            <span className={`text-[11px] leading-none tracking-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
