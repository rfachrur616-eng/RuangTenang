import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Info,
  Landmark,
  Video,
  Wallet,
  X,
} from 'lucide-react';
import {
  BookingDraft,
  ConsultationSession,
  PaymentMethod,
  Psychologist,
} from '../types';
import { SCHEDULE_DAYS, TIME_END_MAP, TIME_SLOTS, formatRupiah } from '../data/mockData';
import { BotanicalLogo, PsychologistAvatar } from './Avatars';
import { BottomNav, BottomTab } from './BottomNav';
import { TopAppBar } from './TopAppBar';

function getRoomOpenTimeLabel(timeLabel: string): string {
  const match = timeLabel.match(/^(\d{2})\.(\d{2})/);
  if (!match) return '10 menit sebelum jadwal';
  let hour = Number(match[1]);
  let minute = Number(match[2]) - 10;
  if (minute < 0) {
    minute += 60;
    hour = (hour + 23) % 24;
  }
  return `${String(hour).padStart(2, '0')}.${String(minute).padStart(2, '0')} WIB`;
}

function buildIcsDateRange(dateLabel: string, timeLabel: string): { start: string; end: string } {
  const dayMatch = dateLabel.match(/(\d{1,2})\s+Oktober\s+(\d{4})/);
  const dayNum = dayMatch ? Number(dayMatch[1]) : 8;
  const year = dayMatch ? Number(dayMatch[2]) : 2026;

  const timeMatch = timeLabel.match(/^(\d{2})\.(\d{2})/);
  const wibHour = timeMatch ? Number(timeMatch[1]) : 16;
  const wibMinute = timeMatch ? Number(timeMatch[2]) : 0;

  // Convert WIB (UTC+7) to UTC
  const startUtc = new Date(Date.UTC(year, 9, dayNum, wibHour - 7, wibMinute, 0));
  const endUtc = new Date(startUtc.getTime() + 50 * 60 * 1000);

  const fmt = (d: Date) =>
    `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(
      d.getUTCDate()
    ).padStart(2, '0')}T${String(d.getUTCHours()).padStart(2, '0')}${String(
      d.getUTCMinutes()
    ).padStart(2, '0')}00Z`;

  return { start: fmt(startUtc), end: fmt(endUtc) };
}

interface CheckoutScreenProps {
  psychologist: Psychologist;
  draft: BookingDraft;
  onUpdateDraft: (patch: Partial<BookingDraft>) => void;
  onBack: () => void;
  onConfirmPayment: () => void;
  onShowToast: (msg: string) => void;
}

export function CheckoutScreen({
  psychologist,
  draft,
  onUpdateDraft,
  onBack,
  onConfirmPayment,
  onShowToast,
}: CheckoutScreenProps) {
  const serviceFee = 5000;
  const total = psychologist.price + serviceFee;

  const handlePay = () => {
    if (!draft.agreedToTerms) {
      onShowToast('Centang persetujuan ketentuan konsultasi sebelum membayar.');
      return;
    }
    onConfirmPayment();
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      <TopAppBar
        title="Tinjau pemesanan"
        onBack={onBack}
        onMoreClick={() => onShowToast('Pembayaran dilindungi enkripsi standar industri.')}
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        {/* Sage Psychologist Summary Card */}
        <div className="p-4 rounded-2xl bg-[#E9F0EB] border border-[#D4E1D8]">
          <div className="flex items-center gap-3">
            <PsychologistAvatar avatarId={psychologist.avatarId} size="md" />
            <div className="min-w-0">
              <div className="text-[14.5px] font-semibold text-[#1B2620] truncate">
                {psychologist.name}
              </div>
              <div className="text-[12px] text-[#5F6D65]">
                Psikolog • Sesi {draft.format.toLowerCase()}, {psychologist.durationMinutes} menit
              </div>
            </div>
          </div>
          <div className="mt-3.5 pt-3 border-t border-[#D3DFD6] space-y-1.5">
            <div className="flex items-center gap-2 text-[12.5px] text-[#35433B]">
              <Calendar className="w-3.5 h-3.5 text-[#5F6D65] shrink-0" />
              <span>{draft.dateLabel}</span>
            </div>
            <div className="flex items-center gap-2 text-[12.5px] text-[#35433B] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#5F6D65] shrink-0" />
              <span>{TIME_END_MAP[draft.timeSlot] || draft.timeSlot}</span>
            </div>
          </div>
        </div>

        {/* Rincian pembayaran */}
        <section>
          <h2 className="text-[14px] font-semibold text-[#1B2620] mb-2">
            Rincian pembayaran
          </h2>
          <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5] space-y-2.5">
            <div className="flex items-center justify-between text-[13px] text-[#35433B]">
              <span>
                Konsultasi {draft.format.toLowerCase()}, {psychologist.durationMinutes} menit
              </span>
              <span className="font-medium tabular-nums">
                {formatRupiah(psychologist.price)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[13px] text-[#35433B]">
              <span>Biaya layanan</span>
              <span className="font-medium tabular-nums">{formatRupiah(serviceFee)}</span>
            </div>
            <div className="h-px bg-[#EEF1EE]" />
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-semibold text-[#1B2620]">
                Total pembayaran
              </span>
              <span className="text-[17px] font-bold text-[#1B2620] tabular-nums">
                {formatRupiah(total)}
              </span>
            </div>
          </div>
        </section>

        {/* Metode pembayaran */}
        <section>
          <h2 className="text-[14px] font-semibold text-[#1B2620] mb-2">
            Metode pembayaran
          </h2>
          <div className="space-y-2.5">
            {(
              [
                {
                  id: 'transfer' as PaymentMethod,
                  title: 'Transfer bank',
                  subtitle: 'BCA • Rekening virtual',
                  icon: Landmark,
                },
                {
                  id: 'ewallet' as PaymentMethod,
                  title: 'Dompet digital',
                  subtitle: 'GoPay, OVO, Dana, QRIS',
                  icon: Wallet,
                },
              ]
            ).map((method) => {
              const Icon = method.icon;
              const selected = draft.paymentMethod === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => onUpdateDraft({ paymentMethod: method.id })}
                  className={`android-press w-full text-left p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                    selected
                      ? 'bg-[#E9F0EB]/65 border-[#315C49]'
                      : 'bg-white border-[#DCE3DD] hover:bg-[#F9FAF8]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        selected ? 'bg-[#315C49]/10 text-[#315C49]' : 'bg-[#F2F4F2] text-[#5F6D65]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[13.5px] font-semibold text-[#1B2620]">
                        {method.title}
                      </div>
                      <div className="text-[11.5px] text-[#5F6D65]">{method.subtitle}</div>
                    </div>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selected ? 'border-[#315C49]' : 'border-[#C5CFC7]'
                    }`}
                  >
                    {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#315C49]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Cancellation Notice */}
        <div className="p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#5F6D65] shrink-0 mt-0.5" />
          <p className="text-[11.5px] leading-relaxed text-[#5F6D65]">
            Kamu bisa mengubah jadwal paling lambat 24 jam sebelum sesi. Baca ketentuan pembatalan dan pengembalian dana sebelum membayar.
          </p>
        </div>

        {/* Terms Checkbox */}
        <label className="flex items-start gap-2.5 cursor-pointer pt-1">
          <button
            type="button"
            role="checkbox"
            aria-checked={draft.agreedToTerms}
            onClick={() => onUpdateDraft({ agreedToTerms: !draft.agreedToTerms })}
            className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
              draft.agreedToTerms
                ? 'bg-[#315C49] border-[#315C49] text-white'
                : 'bg-white border-[#C5CFC7]'
            }`}
          >
            {draft.agreedToTerms && <Check className="w-3 h-3" strokeWidth={3} />}
          </button>
          <span className="text-[11.5px] leading-snug text-[#46534C]">
            Saya menyetujui ketentuan konsultasi dan memahami bahwa layanan ini bukan untuk keadaan darurat.
          </span>
        </label>

        {/* Primary Pay Button */}
        <button
          type="button"
          onClick={handlePay}
          className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-sm"
        >
          <ArrowRight className="w-4 h-4" />
          <span className="tabular-nums">Bayar {formatRupiah(total)}</span>
        </button>

        <p className="text-[11px] text-center leading-relaxed text-[#849189] px-2">
          Pesanan dikonfirmasi setelah pembayaran diterima. Instruksi pembayaran tampil pada langkah berikutnya.
        </p>
      </div>
    </div>
  );
}

interface ConfirmationScreenProps {
  session: ConsultationSession;
  onBack: () => void;
  onViewConsultations: () => void;
  onGoHome: () => void;
  onShowToast: (msg: string) => void;
}

export function ConfirmationScreen({
  session,
  onBack,
  onViewConsultations,
  onGoHome,
  onShowToast,
}: ConfirmationScreenProps) {
  const [calendarAdded, setCalendarAdded] = useState(false);

  const handleAddToCalendar = () => {
    setCalendarAdded(true);
    const { start, end } = buildIcsDateRange(session.dateLabel, session.timeLabel);
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:Konsultasi RuangTenang - ${session.psychologistName}`,
      `DESCRIPTION:Kode Pemesanan: ${session.bookingCode} (${session.format})`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    try {
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${session.bookingCode}.ics`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // ignore fallback in sandbox
    }
    onShowToast('Jadwal ditambahkan ke kalender perangkatmu.');
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      <TopAppBar
        title="Konfirmasi pemesanan"
        onBack={onBack}
        rightElement={
          <span className="w-9 h-9 flex items-center justify-center text-[#315C49]">
            <Check className="w-[18px] h-[18px]" strokeWidth={2.2} />
          </span>
        }
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        {/* Check Emblem */}
        <div className="pt-2 flex justify-center">
          <div className="w-12 h-12 rounded-full bg-[#E3EDE6] flex items-center justify-center text-[#315C49]">
            <Check className="w-5 h-5" strokeWidth={2.4} />
          </div>
        </div>

        <div>
          <h2 className="font-serif-display text-[26px] leading-[1.18] font-medium text-[#1B2620]">
            Waktumu sudah tersedia.
          </h2>
          <p className="text-[13px] leading-relaxed text-[#5F6D65] mt-1.5">
            Pembayaran diterima. Sesi bersama {session.psychologistName.split(',')[0].split(' ')[0]} telah terjadwal dan detailnya dikirim ke emailmu.
          </p>
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#315C49] text-white text-[11.5px] font-semibold tabular-nums">
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>Lunas • {formatRupiah(session.totalPaid)}</span>
          </span>
        </div>

        {/* Summary Card */}
        <div className="p-4 rounded-2xl bg-[#E9F0EB] border border-[#D4E1D8]">
          <div className="flex items-center gap-3">
            <PsychologistAvatar avatarId={session.avatarId} size="md" />
            <div className="min-w-0">
              <div className="text-[14.5px] font-semibold text-[#1B2620] truncate">
                {session.psychologistName}
              </div>
              <div className="text-[12px] text-[#5F6D65]">
                Psikolog • Sesi {session.format.toLowerCase()}, {session.durationMinutes} menit
              </div>
            </div>
          </div>
          <div className="mt-3.5 pt-3 border-t border-[#D3DFD6] space-y-1.5">
            <div className="flex items-center gap-2 text-[12.5px] text-[#35433B]">
              <Calendar className="w-3.5 h-3.5 text-[#5F6D65]" />
              <span>{session.dateLabel}</span>
            </div>
            <div className="flex items-center gap-2 text-[12.5px] text-[#35433B] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#5F6D65]" />
              <span>{session.timeLabel}</span>
            </div>
          </div>
        </div>

        {/* Booking Code Box */}
        <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5]">
          <div className="text-[11.5px] text-[#5F6D65]">Kode pemesanan</div>
          <div className="text-[16px] font-bold text-[#1B2620] mt-0.5 tabular-nums tracking-tight">
            {session.bookingCode}
          </div>
          <div className="text-[11.5px] text-[#5F6D65] mt-1">
            Pengingat sesi aktif • 30 menit sebelumnya
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#5F6D65] shrink-0 mt-0.5" />
          <p className="text-[11.5px] leading-relaxed text-[#5F6D65]">
            Siapkan ruang yang privat. Ruang sesi dapat dibuka 10 menit sebelum jadwal dimulai.
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={onViewConsultations}
            className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
          >
            Lihat konsultasi saya
          </button>

          <button
            type="button"
            onClick={handleAddToCalendar}
            className="android-press w-full h-11 rounded-2xl bg-white border border-[#DCE3DD] hover:bg-[#F2F5F2] text-[#1B2620] text-[13px] font-semibold flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#315C49]" />
            <span>{calendarAdded ? 'Ditambahkan ke kalender ✓' : 'Tambahkan ke kalender'}</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="w-full h-10 text-[13px] font-semibold text-[#315C49] hover:underline flex items-center justify-center"
          >
            Kembali ke beranda
          </button>
        </div>
      </div>
    </div>
  );
}

interface ConsultationsScreenProps {
  sessions: ConsultationSession[];
  onSelectTab: (tab: BottomTab) => void;
  onOpenChatRoom: (session: ConsultationSession) => void;
  onOpenSummary: (session: ConsultationSession) => void;
  onExploreNew: () => void;
  onRescheduleSession: (
    sessionId: string,
    newDateLabel: string,
    newShortDateLabel: string,
    newTimeLabel: string
  ) => void;
  onCancelSession: (sessionId: string) => void;
  onOpenHelp: () => void;
}

export function ConsultationsScreen({
  sessions,
  onSelectTab,
  onOpenChatRoom,
  onOpenSummary,
  onExploreNew,
  onRescheduleSession,
  onCancelSession,
  onOpenHelp,
}: ConsultationsScreenProps) {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [manageSession, setManageSession] = useState<ConsultationSession | null>(null);
  const [newDayKey, setNewDayKey] = useState(SCHEDULE_DAYS[4].key);
  const [newSlot, setNewSlot] = useState(TIME_SLOTS[1]);

  const upcomingList = sessions.filter((s) => s.status === 'upcoming');
  const completedList = sessions.filter((s) => s.status === 'completed');

  const showUpcoming = filter === 'all' || filter === 'upcoming';
  const showCompleted = filter === 'all' || filter === 'completed';

  const openManageModal = (session: ConsultationSession) => {
    const matchedDay = SCHEDULE_DAYS.find((d) => d.fullLabel === session.dateLabel);
    setNewDayKey(matchedDay?.key || SCHEDULE_DAYS[4].key);
    const matchedSlot = TIME_SLOTS.find((slot) =>
      session.timeLabel.startsWith(slot.slice(0, 5))
    );
    setNewSlot(matchedSlot || TIME_SLOTS[2]);
    setManageSession(session);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      <header className="shrink-0 h-[52px] px-5 flex items-center justify-between bg-[#F7F8F5]">
        <div className="flex items-center gap-2.5">
          <BotanicalLogo />
          <span className="text-[15.5px] font-semibold tracking-tight text-[#1B2620]">
            Konsultasi saya
          </span>
        </div>
        <button
          type="button"
          onClick={onExploreNew}
          aria-label="Jadwalkan konsultasi"
          className="android-press w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#35433B] hover:bg-[#E8EEE9]"
        >
          <Calendar className="w-[18px] h-[18px]" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        <div>
          <h2 className="font-serif-display text-[26px] leading-[1.18] font-medium text-[#1B2620]">
            Setiap cerita punya ruang.
          </h2>
          <p className="text-[13px] text-[#5F6D65] mt-1">
            Kelola sesi dan lihat kembali percakapanmu.
          </p>
        </div>

        {/* Segmented Filter Tabs */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`android-press h-8 px-3.5 rounded-full text-[12px] font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-[#315C49] text-white'
                : 'bg-white border border-[#DCE3DD] text-[#35433B]'
            }`}
          >
            Semua
          </button>
          <button
            type="button"
            onClick={() => setFilter('upcoming')}
            className={`android-press h-8 px-3.5 rounded-full text-[12px] font-semibold tabular-nums transition-colors ${
              filter === 'upcoming'
                ? 'bg-[#315C49] text-white'
                : 'bg-white border border-[#DCE3DD] text-[#35433B]'
            }`}
          >
            Mendatang · {upcomingList.length}
          </button>
          <button
            type="button"
            onClick={() => setFilter('completed')}
            className={`android-press h-8 px-3.5 rounded-full text-[12px] font-semibold tabular-nums transition-colors ${
              filter === 'completed'
                ? 'bg-[#315C49] text-white'
                : 'bg-white border border-[#DCE3DD] text-[#35433B]'
            }`}
          >
            Selesai · {completedList.length}
          </button>
        </div>

        {/* Mendatang Section */}
        {showUpcoming && (
          <section className="space-y-2.5">
            <h3 className="text-[14px] font-semibold text-[#1B2620]">Mendatang</h3>
            {upcomingList.length === 0 ? (
              <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5] text-[12.5px] text-[#5F6D65]">
                Tidak ada sesi mendatang saat ini.
              </div>
            ) : (
              upcomingList.map((session) => (
                <div
                  key={session.id}
                  className="p-4 rounded-2xl bg-[#E9F0EB]/65 border border-[#D4E1D8] space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <PsychologistAvatar avatarId={session.avatarId} size="md" />
                    <div className="min-w-0">
                      <div className="text-[14.5px] font-semibold text-[#1B2620] truncate">
                        {session.psychologistName}
                      </div>
                      <div className="text-[12px] text-[#5F6D65]">
                        Psikolog • Sesi {session.format.toLowerCase()}, {session.durationMinutes} menit
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[12.5px] text-[#35433B]">
                      <Calendar className="w-3.5 h-3.5 text-[#5F6D65]" />
                      <span>{session.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[12.5px] text-[#35433B] tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#5F6D65]" />
                      <span>{session.timeLabel}</span>
                    </div>
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#5F6D65] tabular-nums">
                    {session.bookingCode} • Pembayaran lunas {formatRupiah(session.totalPaid)}. Ruang sesi dibuka mulai{' '}
                    {getRoomOpenTimeLabel(session.timeLabel)}.
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenChatRoom(session)}
                    className="android-press w-full h-11 rounded-xl bg-[#315C49] hover:bg-[#254839] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Video className="w-4 h-4" />
                    <span>Ruang konsultasi</span>
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => openManageModal(session)}
                      className="text-[12.5px] font-semibold text-[#315C49] hover:underline py-1"
                    >
                      Ubah jadwal atau batalkan
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* Selesai Section */}
        {showCompleted && (
          <section className="space-y-2.5">
            <h3 className="text-[14px] font-semibold text-[#1B2620]">Selesai</h3>
            {completedList.length === 0 ? (
              <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5] text-[12.5px] text-[#5F6D65]">
                Belum ada riwayat sesi yang selesai.
              </div>
            ) : (
              completedList.map((session) => (
                <div
                  key={session.id}
                  className="p-4 rounded-2xl bg-white border border-[#E5EAE5] space-y-2.5"
                >
                  <div className="flex items-center gap-3">
                    <PsychologistAvatar avatarId={session.avatarId} size="md" />
                    <div className="min-w-0">
                      <div className="text-[14.5px] font-semibold text-[#1B2620] truncate">
                        {session.psychologistName}
                      </div>
                      <div className="text-[12px] text-[#5F6D65]">
                        Psikolog • Sesi {session.format.toLowerCase()}, {session.durationMinutes} menit
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="flex items-center gap-2 text-[12.5px] text-[#35433B]">
                      <Calendar className="w-3.5 h-3.5 text-[#5F6D65]" />
                      <span>{session.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[12.5px] text-[#35433B] tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#5F6D65]" />
                      <span>{session.timeLabel} • Selesai</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#F0F2F0]">
                    <button
                      type="button"
                      onClick={() => onOpenSummary(session)}
                      className="text-[12.5px] font-semibold text-[#315C49] hover:underline py-0.5"
                    >
                      Lihat ringkasan sesi →
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        <button
          type="button"
          onClick={onOpenHelp}
          className="w-full text-left p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] flex items-start gap-2.5"
        >
          <Info className="w-4 h-4 text-[#5F6D65] shrink-0 mt-0.5" />
          <p className="text-[11.5px] leading-relaxed text-[#5F6D65]">
            Perlu bantuan tentang sesi atau pembayaran? Buka Pusat Bantuan di Profil. Untuk keadaan darurat, hubungi layanan darurat setempat.
          </p>
        </button>

        <button
          type="button"
          onClick={onExploreNew}
          className="android-press w-full h-11 rounded-2xl bg-white border border-[#DCE3DD] hover:bg-[#F2F5F2] text-[#1B2620] text-[13.5px] font-semibold flex items-center justify-center"
        >
          Jadwalkan konsultasi baru
        </button>
      </div>

      <BottomNav activeTab="konsultasi" onSelectTab={onSelectTab} />

      {/* Reschedule / Cancel Sheet */}
      {manageSession && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-5 sheet-enter space-y-4">
            <div className="w-10 h-1 rounded-full bg-[#DCE3DD] mx-auto" />
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-semibold text-[#1B2620]">
                Ubah jadwal sesi
              </h3>
              <button
                type="button"
                onClick={() => setManageSession(null)}
                className="w-9 h-9 rounded-full hover:bg-[#F2F5F2] flex items-center justify-center text-[#5F6D65]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-[12px] font-semibold text-[#5F6D65] mb-1.5">
                  Pilih tanggal pengganti
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {SCHEDULE_DAYS.slice(3).map((d) => (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => setNewDayKey(d.key)}
                      className={`py-2 rounded-xl border text-[12px] font-semibold ${
                        newDayKey === d.key
                          ? 'bg-[#315C49] border-[#315C49] text-white'
                          : 'bg-[#F7F8F5] border-[#DCE3DD] text-[#1B2620]'
                      }`}
                    >
                      {d.dayShort}, {d.dayNum} Okt
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[12px] font-semibold text-[#5F6D65] mb-1.5">
                  Pilih waktu baru
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setNewSlot(slot)}
                      className={`h-9 rounded-xl border text-[12px] font-semibold tabular-nums ${
                        newSlot === slot
                          ? 'bg-[#315C49] border-[#315C49] text-white'
                          : 'bg-[#F7F8F5] border-[#DCE3DD] text-[#1B2620]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const chosenDay =
                    SCHEDULE_DAYS.find((d) => d.key === newDayKey) || SCHEDULE_DAYS[4];
                  onRescheduleSession(
                    manageSession.id,
                    chosenDay.fullLabel,
                    `${chosenDay.dayNum} Oktober`,
                    TIME_END_MAP[newSlot] || newSlot
                  );
                  setManageSession(null);
                }}
                className="android-press w-full h-11 rounded-xl bg-[#315C49] text-white text-[13.5px] font-semibold"
              >
                Simpan jadwal baru
              </button>
              <button
                type="button"
                onClick={() => {
                  onCancelSession(manageSession.id);
                  setManageSession(null);
                }}
                className="android-press w-full h-11 rounded-xl border border-[#E5C9C5] bg-[#FDF5F4] text-[#B7493C] text-[13.5px] font-semibold"
              >
                Batalkan sesi ini
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
