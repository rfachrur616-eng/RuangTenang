import React from 'react';

export function BotanicalLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-full bg-[#E8EFEA] flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#315C49]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    </div>
  );
}

export function WelcomeBotanicalIllustration() {
  return (
    <div className="w-full h-40 rounded-2xl bg-[#D9E5DD] overflow-hidden relative flex items-center justify-center border border-[#CEDCD2]">
      <svg viewBox="0 0 320 160" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="320" height="160" fill="#D9E5DD" />
        {/* Soft sunlit circle */}
        <circle cx="240" cy="48" r="24" fill="#F6F7F2" opacity="0.72" />
        {/* Rolling sage hill */}
        <path
          d="M0 132 C55 82, 130 78, 195 114 C242 138, 285 130, 320 112 L320 160 L0 160 Z"
          fill="#99B7A5"
          opacity="0.55"
        />
        {/* Deep calm stone / pond */}
        <ellipse cx="160" cy="128" rx="74" ry="20" fill="#2A5144" />
        <ellipse cx="152" cy="124" rx="46" ry="10" fill="#3B6B5A" opacity="0.5" />
        {/* Sprout stem & leaves */}
        <path
          d="M160 126 C158 100, 159 74, 162 46"
          stroke="#234438"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Left leaf */}
        <path
          d="M159 86 C140 82, 127 72, 124 62 C139 60, 153 69, 159 86 Z"
          fill="#7FA58E"
        />
        {/* Right top leaf */}
        <path
          d="M161 62 C173 48, 187 43, 198 46 C192 59, 177 67, 161 62 Z"
          fill="#5B866E"
        />
        {/* Tiny bud */}
        <path
          d="M162 46 C156 36, 160 28, 166 24 C170 32, 168 41, 162 46 Z"
          fill="#3E6B56"
        />
      </svg>
    </div>
  );
}

export function PsychologistAvatar({
  avatarId,
  size = 'md',
  className = '',
}: {
  avatarId: 'aulia' | 'bima' | 'clarissa';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClasses = {
    sm: 'w-10 h-10 rounded-xl',
    md: 'w-12 h-12 rounded-2xl',
    lg: 'w-16 h-16 rounded-2xl',
  }[size];

  if (avatarId === 'aulia') {
    return (
      <div className={`${sizeClasses} overflow-hidden shrink-0 bg-[#E7DED1] border border-[#DCE3DD] ${className}`}>
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-label="Aulia Putri, M.Psi.">
          <rect width="80" height="80" fill="#ECE4D8" />
          {/* Soft room window light */}
          <rect x="4" y="6" width="24" height="44" rx="4" fill="#F8F5EE" opacity="0.65" />
          {/* Shoulders / Cream Cardigan */}
          <path d="M14 80 C16 61, 27 54, 40 54 C53 54, 64 61, 66 80 Z" fill="#C9B29B" />
          <path d="M27 57 L40 76 L53 57" fill="#F5EFE6" />
          {/* Hijab outer drape */}
          <path d="M22 36 C22 20, 30 13, 40 13 C50 13, 58 20, 58 36 C58 50, 54 62, 40 64 C26 62, 22 50, 22 36 Z" fill="#DFD1C0" />
          {/* Face */}
          <ellipse cx="40" cy="35" rx="12" ry="14" fill="#E8C2A6" />
          {/* Hijab inner frame */}
          <path d="M26 34 C26 21, 32 16, 40 16 C48 16, 54 21, 54 34 C54 27, 48 21, 40 21 C32 21, 26 27, 26 34 Z" fill="#D4C2AE" />
          {/* Eyes & gentle smile */}
          <circle cx="35.5" cy="34" r="1.4" fill="#2F2621" />
          <circle cx="44.5" cy="34" r="1.4" fill="#2F2621" />
          <path d="M36 40.5 Q40 43.5 44 40.5" stroke="#8C5947" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Subtle blush */}
          <ellipse cx="32" cy="38" rx="2.5" ry="1.4" fill="#DFA291" opacity="0.45" />
          <ellipse cx="48" cy="38" rx="2.5" ry="1.4" fill="#DFA291" opacity="0.45" />
        </svg>
      </div>
    );
  }

  if (avatarId === 'bima') {
    return (
      <div className={`${sizeClasses} overflow-hidden shrink-0 bg-[#DDE3DC] border border-[#DCE3DD] ${className}`}>
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-label="Bima Pradana, M.Psi.">
          <rect width="80" height="80" fill="#E2E7E1" />
          {/* Plant silhouette */}
          <path d="M12 80 C12 62, 18 52, 22 48" stroke="#9DB5A4" strokeWidth="2" fill="none" />
          {/* Shirt & Blazer */}
          <path d="M14 80 C16 61, 27 55, 40 55 C53 55, 64 61, 66 80 Z" fill="#3B5248" />
          <path d="M32 55 L40 67 L48 55" fill="#F7F8F5" />
          {/* Neck */}
          <rect x="35" y="46" width="10" height="11" rx="4" fill="#D9AE8E" />
          {/* Face */}
          <ellipse cx="40" cy="35" rx="12.5" ry="14" fill="#DFB595" />
          {/* Hair */}
          <path d="M27 33 C27 19, 34 15, 41 15 C49 15, 54 20, 53 33 C51 25, 45 23, 39 23 C33 23, 29 26, 27 33 Z" fill="#2A2726" />
          {/* Glasses */}
          <rect x="31.5" y="31.5" width="7" height="5" rx="1.5" stroke="#363230" strokeWidth="1.2" fill="none" />
          <rect x="41.5" y="31.5" width="7" height="5" rx="1.5" stroke="#363230" strokeWidth="1.2" fill="none" />
          <line x1="38.5" y1="34" x2="41.5" y2="34" stroke="#363230" strokeWidth="1.2" />
          {/* Eyes & smile */}
          <circle cx="35" cy="34" r="1.2" fill="#26201D" />
          <circle cx="45" cy="34" r="1.2" fill="#26201D" />
          <path d="M36 41 Q40 43.5 44 41" stroke="#855543" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${sizeClasses} overflow-hidden shrink-0 bg-[#E6E2EC] border border-[#DCE3DD] ${className}`}>
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-label="Clarissa Wijaya, M.Psi.">
        <rect width="80" height="80" fill="#EAE6E1" />
        <path d="M14 80 C16 61, 27 55, 40 55 C53 55, 64 61, 66 80 Z" fill="#5D7468" />
        <path d="M25 32 C24 19, 32 14, 40 14 C48 14, 56 19, 55 32 L57 52 C53 54, 49 54, 47 51 L47 40 L33 40 L33 51 C31 54, 27 54, 23 52 Z" fill="#2F2624" />
        <ellipse cx="40" cy="35" rx="11.5" ry="13.5" fill="#EAC7AE" />
        <circle cx="35.5" cy="34" r="1.3" fill="#26201D" />
        <circle cx="44.5" cy="34" r="1.3" fill="#26201D" />
        <path d="M36.5 40.5 Q40 43 43.5 40.5" stroke="#9B6353" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}

export function VideoCallScene({
  cameraOn,
  micOn,
  psychologistName,
}: {
  cameraOn: boolean;
  micOn: boolean;
  psychologistName: string;
}) {
  return (
    <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-[#2A3B33] border border-white/10 shadow-2xl">
      {/* Main Psychologist Video Feed */}
      <svg
        viewBox="0 0 360 520"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-label={`Tampilan video ${psychologistName}`}
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EBE6DC" />
            <stop offset="100%" stopColor="#D6CFC2" />
          </linearGradient>
          <linearGradient id="windowGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#EFE9DC" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {/* Warm counseling office background */}
        <rect width="360" height="520" fill="url(#wallGrad)" />
        {/* Subtle bookshelf / window frame */}
        <rect x="20" y="34" width="96" height="190" rx="6" fill="url(#windowGlow)" />
        <line x1="68" y1="34" x2="68" y2="224" stroke="#DFD7C8" strokeWidth="3" />
        <line x1="20" y1="128" x2="116" y2="128" stroke="#DFD7C8" strokeWidth="3" />
        {/* Framed botanical wall art */}
        <rect x="260" y="56" width="76" height="102" rx="4" fill="#F7F4EC" stroke="#C8BFA9" strokeWidth="2" />
        <path d="M298 136 C298 112, 298 92, 302 78" stroke="#537A65" strokeWidth="2" fill="none" />
        <path d="M299 108 C286 104, 281 95, 283 89 C291 91, 297 99, 299 108 Z" fill="#7CA08A" />
        <path d="M300 94 C312 88, 317 80, 314 74 C306 77, 301 85, 300 94 Z" fill="#537A65" />
        {/* Indoor plant behind */}
        <path d="M46 390 C42 330, 56 290, 74 265" stroke="#4D705B" strokeWidth="3" fill="none" />
        <ellipse cx="42" cy="306" rx="18" ry="8" transform="rotate(-25 42 306)" fill="#628A73" />
        <ellipse cx="64" cy="285" rx="16" ry="7" transform="rotate(20 64 285)" fill="#4D705B" />
        {/* Wooden desk */}
        <rect x="0" y="395" width="360" height="125" fill="#B5936F" />
        <rect x="0" y="395" width="360" height="8" fill="#C9A884" />
        {/* Ceramic mug & notebook on desk */}
        <rect x="38" y="366" width="28" height="32" rx="4" fill="#F2ECE1" />
        <rect x="242" y="382" width="76" height="14" rx="2" fill="#E6DED0" />
        {/* Psychologist figure (Aulia Putri) */}
        {/* Cream Blazer */}
        <path d="M84 410 C92 315, 130 288, 180 288 C230 288, 268 315, 276 410 Z" fill="#C7B29A" />
        <path d="M142 292 L180 375 L218 292 Z" fill="#F4EDE2" />
        {/* Folded hands on desk */}
        <ellipse cx="180" cy="396" rx="40" ry="14" fill="#E3BC9E" />
        {/* Hijab drape */}
        <path d="M128 200 C128 134, 152 108, 180 108 C208 108, 232 134, 232 200 C232 262, 218 308, 180 314 C142 308, 128 262, 128 200 Z" fill="#DFD1BF" />
        <path d="M138 228 C142 266, 160 296, 180 302 C200 296, 218 266, 222 228" fill="#D1C0AA" opacity="0.65" />
        {/* Face */}
        <ellipse cx="180" cy="196" rx="37" ry="44" fill="#EAC2A4" />
        {/* Inner hijab curve */}
        <path d="M141 190 C142 148, 158 134, 180 134 C202 134, 218 148, 219 190 C216 164, 200 148, 180 148 C160 148, 144 164, 141 190 Z" fill="#CFC0AC" />
        {/* Eyebrows */}
        <path d="M156 180 Q164 176 172 179" stroke="#4D372C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M188 179 Q196 176 204 180" stroke="#4D372C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Warm eyes */}
        <ellipse cx="164" cy="191" rx="3.4" ry="3.8" fill="#2A201B" />
        <ellipse cx="196" cy="191" rx="3.4" ry="3.8" fill="#2A201B" />
        <circle cx="165" cy="189.6" r="1.1" fill="#FFFFFF" />
        <circle cx="197" cy="189.6" r="1.1" fill="#FFFFFF" />
        {/* Gentle nose & attentive smile */}
        <path d="M180 194 L178 206 L183 207" stroke="#C89B7C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M169 216 Q180 224 191 216" stroke="#9B614F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </svg>

      {/* Top Centered Connection Status */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#13241C]/80 backdrop-blur-md text-[11px] font-medium text-[#E9F2EC] border border-white/10 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5AD18A] animate-pulse" />
          <span>Terhubung • Sesi video dimulai</span>
        </div>
      </div>

      {/* Bottom Right Self-View Picture-in-Picture */}
      <div className="absolute bottom-3 right-3 w-[84px] h-[112px] rounded-2xl overflow-hidden border-2 border-white/25 shadow-lg bg-[#1A2D24]">
        {cameraOn ? (
          <svg viewBox="0 0 84 112" className="w-full h-full" aria-label="Tampilan kamera Anda">
            <rect width="84" height="112" fill="#D5DDD7" />
            <rect x="8" y="14" width="24" height="32" rx="2" fill="#EAEFE9" />
            <path d="M14 112 C16 82, 26 74, 42 74 C58 74, 68 82, 70 112 Z" fill="#315C49" />
            <rect x="36" y="64" width="12" height="14" rx="4" fill="#D7AC8C" />
            <ellipse cx="42" cy="50" rx="14" ry="17" fill="#DFB595" />
            <path d="M27 47 C27 31, 34 25, 43 25 C52 25, 57 32, 57 47 C54 38, 48 35, 42 35 C35 35, 30 38, 27 47 Z" fill="#23201F" />
            <circle cx="37" cy="49" r="1.5" fill="#231D1A" />
            <circle cx="47" cy="49" r="1.5" fill="#231D1A" />
            <path d="M38 56 Q42 59 46 56" stroke="#8C5947" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </svg>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#182B22] text-white/75 gap-1 p-2 text-center">
            <div className="w-8 h-8 rounded-full bg-[#315C49] flex items-center justify-center text-xs font-semibold text-white">
              O
            </div>
            <span className="text-[10px] leading-tight">Kamera mati</span>
          </div>
        )}
        {!micOn && (
          <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#B7493C] flex items-center justify-center text-white text-[9px] font-bold">
            ×
          </div>
        )}
      </div>
    </div>
  );
}
