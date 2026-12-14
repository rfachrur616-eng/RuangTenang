import React from 'react';
import { ArrowLeft, MoreHorizontal } from 'lucide-react';

interface TopAppBarProps {
  title: string;
  onBack?: () => void;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  onMoreClick?: () => void;
  dark?: boolean;
}

export function TopAppBar({
  title,
  onBack,
  leftElement,
  rightElement,
  onMoreClick,
  dark = false,
}: TopAppBarProps) {
  return (
    <header
      className={`shrink-0 h-[52px] px-4 flex items-center justify-between gap-3 sticky top-0 z-30 ${
        dark ? 'bg-[#13241C] text-white' : 'bg-[#F7F8F5]/95 backdrop-blur-sm text-[#1B2620]'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        {leftElement ? (
          leftElement
        ) : onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali"
            className={`android-press w-10 h-10 -ml-2 rounded-full flex items-center justify-center transition-colors ${
              dark ? 'hover:bg-white/10 text-white' : 'hover:bg-[#E8EEE9] text-[#1B2620]'
            }`}
          >
            <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2} />
          </button>
        ) : null}

        <h1 className="text-[15px] font-semibold truncate tracking-tight">{title}</h1>
      </div>

      <div className="flex items-center shrink-0">
        {rightElement ? (
          rightElement
        ) : onMoreClick ? (
          <button
            type="button"
            onClick={onMoreClick}
            aria-label="Menu lainnya"
            className={`android-press w-10 h-10 -mr-2 rounded-full flex items-center justify-center transition-colors ${
              dark ? 'hover:bg-white/10 text-white/80' : 'hover:bg-[#E8EEE9] text-[#5F6D65]'
            }`}
          >
            <MoreHorizontal className="w-[18px] h-[18px]" />
          </button>
        ) : null}
      </div>
    </header>
  );
}
