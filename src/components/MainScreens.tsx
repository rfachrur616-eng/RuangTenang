import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Calendar,
  ChevronDown,
  Clock,
  Headphones,
  Heart,
  MessageSquare,
  Search,
  SlidersHorizontal,
  Star,
  Video,
  X,
} from 'lucide-react';
import {
  AppScreen,
  BookingDraft,
  ConsultationFormat,
  ConsultationSession,
  Psychologist,
  UserProfile,
} from '../types';
import {
  SCHEDULE_DAYS,
  TIME_END_MAP,
  TIME_SLOTS,
  TOPIC_OPTIONS,
  formatRupiah,
} from '../data/mockData';
import { BotanicalLogo, PsychologistAvatar } from './Avatars';
import { BottomNav, BottomTab } from './BottomNav';
import { TopAppBar } from './TopAppBar';

interface HomeScreenProps {
  user: UserProfile;
  upcomingSession?: ConsultationSession;
  onNavigate: (screen: AppScreen) => void;
  onSelectTab: (tab: BottomTab) => void;
  onOpenSession: (session: ConsultationSession) => void;
  onOpenHelp: () => void;
  onShowToast: (msg: string) => void;
}

export function HomeScreen({
  user,
  upcomingSession,
  onNavigate,
  onSelectTab,
  onOpenSession,
  onOpenHelp,
}: HomeScreenProps) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      {/* Top Bar */}
      <header className="shrink-0 h-[52px] px-5 flex items-center justify-between bg-[#F7F8F5]">
        <div className="flex items-center gap-2.5">
          <BotanicalLogo />
          <span className="text-[16px] font-semibold tracking-tight text-[#1B2620]">
            RuangTenang
          </span>
        </div>
        <button
          type="button"
          onClick={() => setNotifOpen(true)}
          aria-label="Notifikasi"
          className="android-press relative w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#35433B] hover:bg-[#E8EEE9]"
        >
          <Bell className="w-[19px] h-[19px]" strokeWidth={1.8} />
          {user.notificationsEnabled && (
            <span className="w-2 h-2 rounded-full bg-[#315C49] absolute top-2.5 right-2.5" />
          )}
        </button>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-5">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[#5F6D65] uppercase">
            SELASA, 6 OKTOBER 2026
          </p>
          <h2 className="font-serif-display text-[27px] leading-[1.18] font-medium text-[#1B2620] mt-1">
            Selamat pagi, {user.nickname || 'Ojay'}.
          </h2>
          <p className="text-[13.5px] text-[#5F6D65] mt-1">
            Hari ini, beri dirimu sedikit ruang.
          </p>
        </div>

        {/* Emergency Notice Banner */}
        <button
          type="button"
          onClick={onOpenHelp}
          className="android-press w-full text-left p-3.5 rounded-2xl bg-[#FBF6ED] border border-[#EADBC4] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#8C6230] shrink-0 mt-0.5" />
          <p className="text-[11.5px] leading-[1.48] text-[#7A582E]">
            Butuh bantuan mendesak? Layanan ini bukan untuk keadaan darurat. Hubungi layanan darurat setempat atau orang tepercaya jika keselamatanmu terancam.
          </p>
        </button>

        {/* Upcoming Session */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-[14.5px] font-semibold text-[#1B2620]">Sesi mendatang</h3>
            <button
              type="button"
              onClick={() => onNavigate('consultations')}
              className="text-[12.5px] font-semibold text-[#315C49] hover:underline py-1"
            >
              Lihat semua
            </button>
          </div>

          {upcomingSession ? (
            <button
              type="button"
              onClick={() => onOpenSession(upcomingSession)}
              className="android-press w-full text-left p-4 rounded-2xl bg-white border border-[#E5EAE5] shadow-[0_2px_10px_rgba(27,38,32,0.03)] hover:border-[#C9D6CD] transition-colors"
            >
              <div className="flex items-center gap-3">
                <PsychologistAvatar avatarId={upcomingSession.avatarId} size="md" />
                <div className="min-w-0">
                  <div className="text-[14.5px] font-semibold text-[#1B2620] truncate">
                    {upcomingSession.psychologistName}
                  </div>
                  <div className="text-[12px] text-[#5F6D65] truncate">
                    Psikolog • Sesi {upcomingSession.format.toLowerCase()}, {upcomingSession.durationMinutes} menit
                  </div>
                </div>
              </div>

              <div className="mt-3.5 pt-3 border-t border-[#EFF2EE] space-y-1.5">
                <div className="flex items-center gap-2 text-[12.5px] text-[#35433B]">
                  <Calendar className="w-3.5 h-3.5 text-[#5F6D65] shrink-0" />
                  <span>{upcomingSession.dateLabel}</span>
                </div>
                <div className="flex items-center gap-2 text-[12.5px] text-[#35433B] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#5F6D65] shrink-0" />
                  <span>{upcomingSession.timeLabel}</span>
                </div>
              </div>
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5] text-center space-y-2">
              <p className="text-[13px] text-[#5F6D65]">Belum ada sesi terjadwal.</p>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="text-[12.5px] font-semibold text-[#315C49] hover:underline"
              >
                Cari jadwal psikolog →
              </button>
            </div>
          )}
        </section>

        {/* Ruang untuk dirimu */}
        <section>
          <h3 className="text-[14.5px] font-semibold text-[#1B2620] mb-2.5">
            Ruang untuk dirimu
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="android-press w-full text-left p-4 rounded-2xl bg-white border border-[#E5EAE5] hover:border-[#C9D6CD] transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E9F0EB] flex items-center justify-center text-[#315C49] shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#1B2620]">Konsultasi</div>
                <div className="text-[12px] text-[#5F6D65]">Temukan psikolog</div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#5F6D65]" />
          </button>
        </section>

        {/* Help Link */}
        <button
          type="button"
          onClick={onOpenHelp}
          className="android-press w-full py-2 flex items-center justify-between text-[13px] font-semibold text-[#315C49] hover:underline"
        >
          <span>Pusat bantuan & panduan layanan →</span>
        </button>
      </div>

      <BottomNav activeTab="beranda" onSelectTab={onSelectTab} />

      {/* Notification Bottom Sheet */}
      {notifOpen && (
        <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-5 sheet-enter space-y-4">
            <div className="w-10 h-1 rounded-full bg-[#DCE3DD] mx-auto" />
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-semibold text-[#1B2620]">Notifikasi</h3>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-[#F2F5F2] flex items-center justify-center text-[#5F6D65]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5">
              {upcomingSession && (
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(false);
                    onOpenSession(upcomingSession);
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-[#E9F0EB]/60 border border-[#D4E1D8]"
                >
                  <div className="text-[13px] font-semibold text-[#1B2620]">
                    Pengingat sesi bersama {upcomingSession.psychologistName}
                  </div>
                  <div className="text-[12px] text-[#5F6D65] mt-0.5">
                    {upcomingSession.dateLabel} • {upcomingSession.timeLabel}
                  </div>
                </button>
              )}
              <div className="p-3.5 rounded-2xl bg-[#F7F8F5] border border-[#E5EAE5]">
                <div className="text-[13px] font-semibold text-[#1B2620]">
                  Verifikasi email berhasil
                </div>
                <div className="text-[12px] text-[#5F6D65] mt-0.5">
                  Akun {user.email} sudah siap digunakan untuk konsultasi.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface ExploreScreenProps {
  psychologists: Psychologist[];
  onSelectPsychologist: (psychologist: Psychologist) => void;
  onSelectTab: (tab: BottomTab) => void;
  onShowToast: (msg: string) => void;
}

export function ExploreScreen({
  psychologists,
  onSelectPsychologist,
  onSelectTab,
  onShowToast,
}: ExploreScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('Semua');
  const [priceCap, setPriceCap] = useState<number | null>(300000);
  const [languageFilter, setLanguageFilter] = useState<string>('Indonesia');
  const [availabilityFilter, setAvailabilityFilter] = useState<'week' | 'tomorrow' | 'all'>('week');
  const [formatFilter, setFormatFilter] = useState<'Semua format' | ConsultationFormat>('Semua format');

  const filterTopics = ['Semua', ...TOPIC_OPTIONS];

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedTopic('Semua');
    setPriceCap(null);
    setLanguageFilter('Semua bahasa');
    setAvailabilityFilter('all');
    setFormatFilter('Semua format');
    onShowToast('Filter diatur ulang untuk menampilkan semua psikolog.');
  };

  const filtered = useMemo(() => {
    return psychologists.filter((p) => {
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const hay = `${p.name} ${p.topics.join(' ')} ${p.role}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedTopic !== 'Semua') {
        const matchesTopic = p.topics.some((t) =>
          t.toLowerCase().includes(selectedTopic.toLowerCase().split(' ')[0])
        );
        if (!matchesTopic) return false;
      }
      if (priceCap !== null && p.price > priceCap) {
        return false;
      }
      if (languageFilter === 'Indonesia' && !p.languages.includes('Bahasa Indonesia')) {
        return false;
      }
      if (languageFilter === 'English' && !p.languages.includes('English')) {
        return false;
      }
      if (availabilityFilter === 'tomorrow' && !p.availableDays.includes('2026-10-07')) {
        return false;
      }
      if (availabilityFilter === 'week' && p.availableDays.length === 0) {
        return false;
      }
      if (formatFilter !== 'Semua format' && !p.formats.includes(formatFilter)) {
        return false;
      }
      return true;
    });
  }, [psychologists, searchQuery, selectedTopic, priceCap, languageFilter, availabilityFilter, formatFilter]);

  const cyclePriceCap = () => {
    setPriceCap((prev) => (prev === 300000 ? null : 300000));
  };

  const cycleLanguage = () => {
    setLanguageFilter((prev) =>
      prev === 'Indonesia' ? 'English' : prev === 'English' ? 'Semua bahasa' : 'Indonesia'
    );
  };

  const cycleAvailability = () => {
    setAvailabilityFilter((prev) =>
      prev === 'week' ? 'tomorrow' : prev === 'tomorrow' ? 'all' : 'week'
    );
  };

  const cycleFormat = () => {
    const order: Array<'Semua format' | ConsultationFormat> = ['Semua format', 'Video', 'Audio', 'Chat'];
    const next = order[(order.indexOf(formatFilter) + 1) % order.length];
    setFormatFilter(next);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      {/* Top Bar */}
      <header className="shrink-0 h-[52px] px-5 flex items-center justify-between bg-[#F7F8F5]">
        <div className="flex items-center gap-2.5">
          <BotanicalLogo />
          <span className="text-[15.5px] font-semibold tracking-tight text-[#1B2620]">
            Temukan psikolog
          </span>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          aria-label="Atur ulang semua filter"
          className="android-press w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#35433B] hover:bg-[#E8EEE9]"
        >
          <SlidersHorizontal className="w-[18px] h-[18px]" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        <div>
          <h2 className="font-serif-display text-[26px] leading-[1.18] font-medium text-[#1B2620]">
            Temukan teman bercerita.
          </h2>
          <p className="text-[13px] text-[#5F6D65] mt-1">
            Pilih psikolog sesuai kebutuhan dan kenyamananmu.
          </p>
        </div>

        {/* Search Input */}
        <div>
          <label className="block text-[11.5px] font-semibold text-[#1B2620] mb-1.5">
            Cari psikolog atau topik
          </label>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nama, stres, kecemasan..."
              className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-white border border-[#DCE3DD] text-[13px] text-[#1B2620] placeholder:text-[#88958D] focus:outline-none focus:border-[#315C49]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="w-9 h-9 absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#849189]"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <Search className="w-4 h-4 text-[#849189] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            )}
          </div>
        </div>

        {/* Spesialisasi Horizontal Chips */}
        <div>
          <div className="text-[11.5px] font-semibold text-[#1B2620] mb-2">Spesialisasi</div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {filterTopics.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`android-press whitespace-nowrap shrink-0 h-8 px-3.5 rounded-full text-[12px] font-medium border transition-colors ${
                    active
                      ? 'bg-[#315C49] border-[#315C49] text-white'
                      : 'bg-white border-[#DCE3DD] text-[#35433B] hover:bg-[#EFF3EE]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Interactive Filter Selectors */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={cyclePriceCap}
            className={`android-press h-8 px-3 rounded-full text-[11.5px] font-medium border flex items-center gap-1 whitespace-nowrap ${
              priceCap
                ? 'bg-[#E9F0EB] border-[#C9D8CE] text-[#315C49]'
                : 'bg-white border-[#DCE3DD] text-[#35433B]'
            }`}
          >
            <span>{priceCap ? '< Rp300.000' : 'Semua harga'}</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={cycleLanguage}
            className="android-press h-8 px-3 rounded-full text-[11.5px] font-medium bg-white border border-[#DCE3DD] text-[#35433B] flex items-center gap-1 whitespace-nowrap"
          >
            <span>{languageFilter}</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={cycleAvailability}
            className={`android-press h-8 px-3 rounded-full text-[11.5px] font-medium border flex items-center gap-1 whitespace-nowrap ${
              availabilityFilter === 'tomorrow'
                ? 'bg-[#E9F0EB] border-[#C9D8CE] text-[#315C49]'
                : 'bg-white border-[#DCE3DD] text-[#35433B]'
            }`}
          >
            <span>
              {availabilityFilter === 'week'
                ? 'Minggu ini'
                : availabilityFilter === 'tomorrow'
                  ? 'Besok tersedia'
                  : 'Kapan saja'}
            </span>
            <ChevronDown className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={cycleFormat}
            className={`android-press h-8 px-3 rounded-full text-[11.5px] font-medium border flex items-center gap-1 whitespace-nowrap ${
              formatFilter !== 'Semua format'
                ? 'bg-[#E9F0EB] border-[#C9D8CE] text-[#315C49]'
                : 'bg-white border-[#DCE3DD] text-[#35433B]'
            }`}
          >
            <span>{formatFilter}</span>
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>

        {/* Result Count & Reset */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[13px] font-semibold text-[#1B2620] tabular-nums">
            {filtered.length} psikolog sesuai filter
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="text-[12px] font-semibold text-[#315C49] hover:underline"
          >
            Atur ulang
          </button>
        </div>

        {/* Psychologist Cards */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="p-5 rounded-2xl bg-white border border-[#E5EAE5] text-center space-y-2">
              <p className="text-[13.5px] font-medium text-[#1B2620]">
                Tidak ada psikolog yang cocok dengan filter ini.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-[#315C49] text-white text-[12.5px] font-semibold"
              >
                Tampilkan semua psikolog
              </button>
            </div>
          ) : (
            filtered.map((psych) => (
              <div
                key={psych.id}
                onClick={() => onSelectPsychologist(psych)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectPsychologist(psych);
                }}
                className="android-press p-4 rounded-2xl bg-white border border-[#E5EAE5] hover:border-[#C5D4CA] shadow-[0_2px_8px_rgba(27,38,32,0.02)] cursor-pointer transition-colors"
              >
                <div className="flex items-start gap-3">
                  <PsychologistAvatar avatarId={psych.avatarId} size="md" />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14.5px] font-semibold text-[#1B2620] truncate">
                      {psych.name}
                    </h3>
                    <p className="text-[11.5px] text-[#5F6D65] mt-0.5">
                      Psikolog • {psych.experienceYears} tahun pengalaman*
                    </p>
                    <p className="text-[11.5px] text-[#315C49] font-medium mt-0.5 truncate">
                      {psych.shortTopics}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-[#EFF2EE] flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[15px] font-bold text-[#1B2620] tabular-nums">
                      {formatRupiah(psych.price)}
                    </div>
                    <div className="text-[11px] text-[#849189]">
                      per sesi • {psych.durationMinutes} menit
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F4F6F4] border border-[#E5EAE5] text-[11px] font-medium text-[#35433B] whitespace-nowrap">
                    <Calendar className="w-3 h-3 text-[#5F6D65]" />
                    <span>{psych.availabilityBadge}</span>
                  </span>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#F3F5F3] flex items-center justify-between text-[12.5px] font-semibold text-[#315C49]">
                  <span>Lihat profil & jadwal →</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Conceptual Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] text-[11px] leading-relaxed text-[#5F6D65]">
          *Seluruh nama, pengalaman, kualifikasi, dan tarif di desain ini adalah contoh konseptual, bukan informasi profesional terverifikasi.
        </div>
      </div>

      <BottomNav activeTab="konsultasi" onSelectTab={onSelectTab} />
    </div>
  );
}

interface PsychologistDetailScreenProps {
  psychologist: Psychologist;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onChooseSchedule: (psychologist: Psychologist) => void;
}

export function PsychologistDetailScreen({
  psychologist,
  isFavorite,
  onToggleFavorite,
  onBack,
  onChooseSchedule,
}: PsychologistDetailScreenProps) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      <TopAppBar
        title="Profil psikolog"
        onBack={onBack}
        rightElement={
          <button
            type="button"
            onClick={() => onToggleFavorite(psychologist.id)}
            aria-label={isFavorite ? 'Hapus dari favorit' : 'Simpan psikolog'}
            className="android-press w-10 h-10 -mr-2 rounded-full flex items-center justify-center hover:bg-[#E8EEE9]"
          >
            <Heart
              className={`w-[19px] h-[19px] transition-colors ${
                isFavorite ? 'fill-[#B7493C] text-[#B7493C]' : 'text-[#5F6D65]'
              }`}
            />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        {/* Profile Header */}
        <div className="flex items-center gap-3.5 pt-1">
          <PsychologistAvatar avatarId={psychologist.avatarId} size="lg" />
          <div className="min-w-0">
            <h2 className="text-[17px] font-semibold text-[#1B2620] leading-snug">
              {psychologist.name}
            </h2>
            <p className="text-[12.5px] text-[#5F6D65] mt-0.5">{psychologist.role}</p>
            <p className="text-[12px] text-[#5F6D65] mt-0.5">
              {psychologist.languages.join(' • ')}
            </p>
          </div>
        </div>

        {/* Topic Tags */}
        <div className="flex flex-wrap gap-2">
          {psychologist.topics.map((topic) => (
            <span
              key={topic}
              className="px-3 py-1 rounded-full bg-white border border-[#DCE3DD] text-[12px] font-medium text-[#35433B]"
            >
              {topic}
            </span>
          ))}
        </div>

        {/* Experience & Rating Summary Box */}
        <div className="p-4 rounded-2xl bg-[#E9F0EB] border border-[#D7E3DB] grid grid-cols-2 gap-4">
          <div>
            <div className="text-[18px] font-bold text-[#1B2620] tabular-nums">
              {psychologist.experienceYears} tahun
            </div>
            <div className="text-[11.5px] text-[#5F6D65] mt-0.5">pengalaman praktik*</div>
          </div>
          <div className="text-right">
            <div className="text-[18px] font-bold text-[#1B2620] tabular-nums">
              {psychologist.rating}
            </div>
            <div className="text-[11.5px] text-[#5F6D65] mt-0.5">
              {psychologist.reviewCount} ulasan ilustratif
            </div>
          </div>
        </div>

        {/* About */}
        <section>
          <h3 className="text-[14px] font-semibold text-[#1B2620] mb-1.5">
            Tentang {psychologist.name.split(' ')[0]}
          </h3>
          <p className="text-[13px] leading-[1.6] text-[#35433B]">{psychologist.about}</p>
        </section>

        {/* Qualifications */}
        <section className="p-4 rounded-2xl bg-white border border-[#E5EAE5] space-y-2">
          <h3 className="text-[13.5px] font-semibold text-[#1B2620]">
            Kualifikasi & pendekatan*
          </h3>
          <p className="text-[12.5px] leading-relaxed text-[#5F6D65]">
            {psychologist.qualification}
          </p>
          <p className="text-[12.5px] leading-relaxed text-[#5F6D65]">
            {psychologist.approach}
          </p>
        </section>

        {/* User Stories */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[14px] font-semibold text-[#1B2620]">Cerita pengguna</h3>
            <span className="text-[11.5px] text-[#849189]">Ulasan ilustratif</span>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5] space-y-2">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1B2620]">
              <Star className="w-3.5 h-3.5 fill-[#D99B43] text-[#D99B43]" />
              <span>
                {psychologist.review.rating} • {psychologist.review.author} •{' '}
                {psychologist.review.date}
              </span>
            </div>
            <p className="text-[12.5px] leading-relaxed text-[#35433B]">
              {psychologist.review.quote}
            </p>
          </div>
        </section>

        {/* Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] text-[11px] leading-relaxed text-[#5F6D65]">
          *Profil, kualifikasi, dan ulasan adalah ilustrasi desain, bukan sertifikasi terverifikasi atau jaminan hasil layanan.
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="shrink-0 bg-white border-t border-[#E5EAE5] px-5 pt-3 pb-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[18px] font-bold text-[#1B2620] tabular-nums">
              {formatRupiah(psychologist.price)}
            </div>
            <div className="text-[11px] text-[#849189]">
              {psychologist.durationMinutes} menit / sesi
            </div>
          </div>
          <div className="text-[12px] font-medium text-[#5F6D65] text-right">
            {psychologist.formats.join(', ')}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onChooseSchedule(psychologist)}
          className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-sm"
        >
          <Calendar className="w-4 h-4" />
          <span>Pilih jadwal konsultasi</span>
        </button>
      </div>
    </div>
  );
}

interface ScheduleScreenProps {
  psychologist: Psychologist;
  draft: BookingDraft;
  onUpdateDraft: (patch: Partial<BookingDraft>) => void;
  onBack: () => void;
  onContinueToCheckout: () => void;
  onMoreClick: () => void;
}

export function ScheduleScreen({
  psychologist,
  draft,
  onUpdateDraft,
  onBack,
  onContinueToCheckout,
  onMoreClick,
}: ScheduleScreenProps) {
  const [calendarModalOpen, setCalendarModalOpen] = useState(false);

  // Auto-select valid format if current draft format isn't supported by psychologist
  useEffect(() => {
    if (!psychologist.formats.includes(draft.format)) {
      onUpdateDraft({ format: psychologist.formats[0] || 'Video' });
    }
  }, [psychologist.id, psychologist.formats, draft.format, onUpdateDraft]);

  const activeDayObj =
    SCHEDULE_DAYS.find((d) => d.key === draft.dayKey) || SCHEDULE_DAYS[3];

  const formatNote: Record<ConsultationFormat, string> = {
    Chat: 'Sesi chat berlangsung real-time melalui ruang percakapan privat selama 50 menit.',
    Audio: 'Sesi audio memerlukan mikrofon dan koneksi stabil. Pilih tempat yang tenang.',
    Video:
      'Sesi video memerlukan kamera, mikrofon, dan koneksi stabil. Siapkan tempat yang nyaman dan cukup privasi.',
  };

  const formatIcons: Record<ConsultationFormat, React.ComponentType<{ className?: string }>> = {
    Chat: MessageSquare,
    Audio: Headphones,
    Video: Video,
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      <TopAppBar title="Jadwal & format" onBack={onBack} onMoreClick={onMoreClick} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        {/* Mini Psychologist Header Card */}
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5EAE5] flex items-center gap-3">
          <PsychologistAvatar avatarId={psychologist.avatarId} size="sm" />
          <div className="min-w-0">
            <div className="text-[14px] font-semibold text-[#1B2620] truncate">
              {psychologist.name}
            </div>
            <div className="text-[11.5px] text-[#5F6D65] tabular-nums">
              {formatRupiah(psychologist.price)} • {psychologist.durationMinutes} menit
            </div>
            <div className="text-[11px] text-[#849189]">{psychologist.languages[0]}</div>
          </div>
        </div>

        {/* Month & Day Picker */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15px] font-semibold text-[#1B2620]">Oktober 2026</h2>
            <button
              type="button"
              onClick={() => setCalendarModalOpen(true)}
              className="text-[12.5px] font-semibold text-[#315C49] hover:underline"
            >
              Lihat kalender
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {SCHEDULE_DAYS.map((day) => {
              const selected = day.key === draft.dayKey;
              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() =>
                    onUpdateDraft({
                      dayKey: day.key,
                      dateLabel: day.fullLabel,
                    })
                  }
                  className={`android-press py-2 rounded-xl border flex flex-col items-center justify-center transition-colors ${
                    selected
                      ? 'bg-[#315C49] border-[#315C49] text-white'
                      : 'bg-white border-[#DCE3DD] text-[#1B2620] hover:bg-[#EFF3EE]'
                  }`}
                >
                  <span
                    className={`text-[10.5px] font-medium ${
                      selected ? 'text-white/80' : 'text-[#849189]'
                    }`}
                  >
                    {day.dayShort}
                  </span>
                  <span className="text-[14px] font-semibold mt-0.5 tabular-nums">
                    {day.dayNum}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <p className="text-[12px] font-medium text-[#5F6D65] mb-2">
            {activeDayObj.headerLabel}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => {
              const selected = draft.timeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onUpdateDraft({ timeSlot: slot })}
                  className={`android-press h-10 rounded-xl border text-[12.5px] font-semibold tabular-nums transition-colors ${
                    selected
                      ? 'bg-[#315C49] border-[#315C49] text-white'
                      : 'bg-white border-[#DCE3DD] text-[#1B2620] hover:bg-[#EFF3EE]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        {/* Consultation Format */}
        <div>
          <h3 className="text-[14px] font-semibold text-[#1B2620] mb-2">Format konsultasi</h3>
          <div className="grid grid-cols-3 gap-2.5">
            {(['Chat', 'Audio', 'Video'] as ConsultationFormat[]).map((fmt) => {
              const Icon = formatIcons[fmt];
              const supported = psychologist.formats.includes(fmt);
              const selected = draft.format === fmt && supported;
              return (
                <button
                  key={fmt}
                  type="button"
                  disabled={!supported}
                  onClick={() => onUpdateDraft({ format: fmt })}
                  className={`android-press p-3 rounded-2xl border flex flex-col items-center justify-center text-center transition-colors ${
                    !supported
                      ? 'bg-[#F2F4F2] border-[#E5EAE5] text-[#A2ADA5] opacity-60 cursor-not-allowed'
                      : selected
                        ? 'bg-[#E9F0EB] border-[#315C49] text-[#1B2620]'
                        : 'bg-white border-[#DCE3DD] text-[#35433B] hover:bg-[#EFF3EE]'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 mb-1.5 ${
                      !supported
                        ? 'text-[#A2ADA5]'
                        : selected
                          ? 'text-[#315C49]'
                          : 'text-[#5F6D65]'
                    }`}
                  />
                  <span className="text-[13px] font-semibold">{fmt}</span>
                  <span
                    className={`text-[11px] mt-0.5 ${
                      !supported
                        ? 'text-[#A2ADA5]'
                        : selected
                          ? 'text-[#315C49] font-semibold'
                          : 'text-[#849189]'
                    }`}
                  >
                    {!supported
                      ? 'Tidak tersedia'
                      : selected
                        ? 'Dipilih'
                        : `${psychologist.durationMinutes} menit`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Format Note */}
        <div className="p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] text-[11.5px] leading-relaxed text-[#5F6D65]">
          {formatNote[draft.format]}
        </div>

        {/* Summary Card */}
        <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5]">
          <div className="text-[13.5px] font-semibold text-[#1B2620]">
            {activeDayObj.fullLabel}
          </div>
          <div className="text-[12.5px] text-[#5F6D65] mt-0.5 tabular-nums">
            {TIME_END_MAP[draft.timeSlot] || draft.timeSlot} • {draft.format} •{' '}
            {formatRupiah(psychologist.price)}
          </div>
        </div>

        <button
          type="button"
          onClick={onContinueToCheckout}
          className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
        >
          Lanjut ke pembayaran
        </button>
      </div>

      {/* Calendar Picker Modal */}
      {calendarModalOpen && (
        <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-5 sheet-enter space-y-4">
            <div className="w-10 h-1 rounded-full bg-[#DCE3DD] mx-auto" />
            <div className="flex items-center justify-between">
              <h3 className="text-[15.5px] font-semibold text-[#1B2620]">
                Kalender Oktober 2026
              </h3>
              <button
                type="button"
                onClick={() => setCalendarModalOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-[#F2F5F2] flex items-center justify-center text-[#5F6D65]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[#849189]">
              <span>Sen</span>
              <span>Sel</span>
              <span>Rab</span>
              <span>Kam</span>
              <span>Jum</span>
              <span>Sab</span>
              <span>Min</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {SCHEDULE_DAYS.map((day) => {
                const selected = day.key === draft.dayKey;
                return (
                  <button
                    key={day.key}
                    type="button"
                    onClick={() => {
                      onUpdateDraft({ dayKey: day.key, dateLabel: day.fullLabel });
                      setCalendarModalOpen(false);
                    }}
                    className={`h-10 rounded-xl text-[13px] font-semibold tabular-nums ${
                      selected
                        ? 'bg-[#315C49] text-white'
                        : 'bg-[#F4F6F4] text-[#1B2620] hover:bg-[#E9F0EB]'
                    }`}
                  >
                    {day.dayNum}
                  </button>
                );
              })}
            </div>
            <p className="text-[11.5px] text-[#5F6D65] text-center">
              Pilih tanggal yang tersedia pada pekan ini untuk konsultasi dengan {psychologist.name}.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
