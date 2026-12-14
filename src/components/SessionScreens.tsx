import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  FileText,
  Info,
  MessageSquare,
  Mic,
  MicOff,
  Paperclip,
  PhoneOff,
  Send,
  Star,
  Video,
  VideoOff,
  X,
} from 'lucide-react';
import { ChatMessage, ConsultationSession } from '../types';
import { PsychologistAvatar, VideoCallScene } from './Avatars';
import { TopAppBar } from './TopAppBar';

interface ChatRoomScreenProps {
  session: ConsultationSession;
  messages: ChatMessage[];
  onSendMessage: (text: string, attachment?: ChatMessage['attachment']) => void;
  onBack: () => void;
  onStartVideoCall: () => void;
  onShowToast: (msg: string) => void;
}

export function ChatRoomScreen({
  session,
  messages,
  onSendMessage,
  onBack,
  onStartVideoCall,
  onShowToast,
}: ChatRoomScreenProps) {
  const [draftText, setDraftText] = useState('');
  const [previewPdf, setPreviewPdf] = useState<ChatMessage['attachment'] | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraftText('');
  };

  const handleAttachNote = () => {
    onSendMessage('', {
      name: 'Jurnal-harian.pdf',
      size: '94 KB',
      content:
        'Catatan Harian:\n\nHari ini saya mencoba menarik napas perlahan selama 3 menit sebelum rapat siang, dan itu cukup membantu meredakan ketegangan.',
    });
    onShowToast('Lampiran jurnal terkirim ke ruang konsultasi.');
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      {/* Chat Top Bar */}
      <header className="shrink-0 h-[56px] px-4 bg-[#F7F8F5] border-b border-[#E5EAE5] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali"
            className="android-press w-9 h-9 -ml-1.5 rounded-full flex items-center justify-center text-[#1B2620] hover:bg-[#E8EEE9] shrink-0"
          >
            <ArrowLeft className="w-[18px] h-[18px]" />
          </button>
          <PsychologistAvatar avatarId={session.avatarId} size="sm" />
          <div className="min-w-0">
            <div className="text-[14px] font-semibold text-[#1B2620] truncate">
              {session.psychologistName}
            </div>
            <div className="text-[11px] text-[#5F6D65] truncate tabular-nums">
              Sesi {session.format.toLowerCase()} • {session.shortDateLabel}, {session.timeLabel}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onStartVideoCall}
          aria-label="Mulai sesi video"
          className="android-press w-10 h-10 -mr-1 rounded-full bg-[#E9F0EB] hover:bg-[#D7E4DB] flex items-center justify-center text-[#315C49] shrink-0"
        >
          <Video className="w-[18px] h-[18px]" />
        </button>
      </header>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3.5 space-y-3">
        {/* Privacy Info */}
        <div className="p-3 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] flex items-start gap-2">
          <Info className="w-3.5 h-3.5 text-[#5F6D65] shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed text-[#5F6D65]">
            Percakapan bersifat pribadi. Hindari membagikan data sensitif yang tidak diperlukan. Pengelolaan data mengikuti Kebijakan Privasi.
          </p>
        </div>

        <div className="text-center py-1">
          <span className="text-[11px] font-medium text-[#849189]">
            {session.dateLabel}
          </span>
        </div>

        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          if (msg.attachment) {
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <button
                  type="button"
                  onClick={() => setPreviewPdf(msg.attachment || null)}
                  className="android-press max-w-[82%] text-left p-3 rounded-2xl bg-white border border-[#DCE3DD] hover:border-[#315C49] transition-colors shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#E9F0EB] flex items-center justify-center text-[#315C49] shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-semibold text-[#1B2620] truncate">
                      {msg.attachment.name}
                    </div>
                    <div className="text-[10.5px] text-[#849189] tabular-nums">
                      {msg.attachment.size} • {msg.time} • {msg.status || 'Terkirim'}
                    </div>
                  </div>
                </button>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-[1.45] ${
                  isUser
                    ? 'bg-[#315C49] text-white rounded-br-md'
                    : 'bg-white border border-[#E5EAE5] text-[#1B2620] rounded-bl-md'
                }`}
              >
                <p>{msg.text}</p>
                <div
                  className={`text-[10px] mt-1.5 text-right tabular-nums ${
                    isUser ? 'text-white/75' : 'text-[#849189]'
                  }`}
                >
                  {msg.time}
                  {isUser && msg.status ? ` • ${msg.status}` : ''}
                </div>
              </div>
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      {/* Chat Composer */}
      <div className="shrink-0 bg-[#F7F8F5] border-t border-[#E5EAE5] px-4 pt-2.5 pb-2.5 space-y-1.5">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAttachNote}
            aria-label="Lampirkan catatan refleksi"
            className="android-press w-10 h-10 rounded-full bg-white border border-[#DCE3DD] flex items-center justify-center text-[#5F6D65] hover:text-[#1B2620] shrink-0"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Tulis pesan..."
            className="flex-1 h-10 px-4 rounded-full bg-white border border-[#DCE3DD] text-[13px] text-[#1B2620] placeholder:text-[#88958D] focus:outline-none focus:border-[#315C49]"
          />

          <button
            type="submit"
            aria-label="Kirim pesan"
            className="android-press w-10 h-10 rounded-full bg-[#315C49] hover:bg-[#254839] text-white flex items-center justify-center shrink-0 shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10.5px] text-center text-[#849189]">
          Chat ini mendampingi sesi video. Bukan kanal bantuan darurat.
        </p>
      </div>

      {/* Attachment Preview Sheet */}
      {previewPdf && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-5 sheet-enter space-y-3">
            <div className="w-10 h-1 rounded-full bg-[#DCE3DD] mx-auto" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#315C49]" />
                <h3 className="text-[14.5px] font-semibold text-[#1B2620]">
                  {previewPdf.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPdf(null)}
                className="w-8 h-8 rounded-full hover:bg-[#F2F5F2] flex items-center justify-center text-[#5F6D65]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F7F8F5] border border-[#E5EAE5] text-[12.5px] leading-relaxed text-[#35433B] whitespace-pre-line">
              {previewPdf.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface VideoCallScreenProps {
  session: ConsultationSession;
  onBackToChat: () => void;
  onEndCall: () => void;
}

export function VideoCallScreen({
  session,
  onBackToChat,
  onEndCall,
}: VideoCallScreenProps) {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(12 * 60 + 34);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((s) => Math.min(session.durationMinutes * 60, s + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [session.durationMinutes]);

  const totalSeconds = session.durationMinutes * 60;
  const remainingSeconds = Math.max(0, totalSeconds - elapsedSeconds);

  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#13241C] text-white screen-enter">
      {/* Top Call Bar */}
      <header className="shrink-0 h-[56px] px-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBackToChat}
            aria-label="Kembali ke chat"
            className="android-press w-9 h-9 -ml-1 rounded-full hover:bg-white/10 flex items-center justify-center text-white shrink-0"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <div className="text-[14.5px] font-semibold text-white truncate">
              {session.psychologistName}
            </div>
            <div className="text-[11px] text-white/70 truncate tabular-nums">
              {session.shortDateLabel} • {session.timeLabel}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onBackToChat}
          aria-label="Buka chat konsultasi"
          className="android-press w-10 h-10 -mr-1 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0"
        >
          <MessageSquare className="w-[18px] h-[18px]" />
        </button>
      </header>

      {/* Main Video Frame */}
      <div className="flex-1 px-4 pb-2 min-h-0">
        <VideoCallScene
          cameraOn={cameraOn}
          micOn={micOn}
          psychologistName={session.psychologistName}
        />
      </div>

      {/* Live Timer & Call Controls */}
      <div className="shrink-0 px-5 pt-3 pb-4 space-y-4">
        <div className="text-center text-[12px] font-medium text-white/85 tabular-nums">
          {fmtTime(elapsedSeconds)} berlangsung • {fmtTime(remainingSeconds)} tersisa
        </div>

        <div className="flex items-center justify-center gap-7">
          <button
            type="button"
            onClick={() => setMicOn((v) => !v)}
            className="android-press flex flex-col items-center gap-1.5"
          >
            <span
              className={`w-13 h-13 rounded-full flex items-center justify-center transition-colors ${
                micOn ? 'bg-[#253D32] text-white' : 'bg-white text-[#13241C]'
              }`}
            >
              {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </span>
            <span className="text-[11px] text-white/80">
              {micOn ? 'Mik aktif' : 'Mik mati'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCameraOn((v) => !v)}
            className="android-press flex flex-col items-center gap-1.5"
          >
            <span
              className={`w-13 h-13 rounded-full flex items-center justify-center transition-colors ${
                cameraOn ? 'bg-[#253D32] text-white' : 'bg-white text-[#13241C]'
              }`}
            >
              {cameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </span>
            <span className="text-[11px] text-white/80">
              {cameraOn ? 'Kamera aktif' : 'Kamera mati'}
            </span>
          </button>

          <button
            type="button"
            onClick={onEndCall}
            className="android-press flex flex-col items-center gap-1.5"
          >
            <span className="w-13 h-13 rounded-full bg-[#B7493C] hover:bg-[#A03E32] text-white flex items-center justify-center shadow-lg">
              <PhoneOff className="w-5 h-5" />
            </span>
            <span className="text-[11px] text-white/90 font-medium">Akhiri sesi</span>
          </button>
        </div>

        <p className="text-[11px] text-center text-white/55">
          Pastikan kamu berada di tempat yang cukup privat.
        </p>
      </div>
    </div>
  );
}

interface SessionCompleteScreenProps {
  session: ConsultationSession;
  onBack: () => void;
  onSubmitFeedback: (sessionId: string, rating: number, feedback: string) => void;
  onScheduleNext: () => void;
  onShowToast: (msg: string) => void;
}

export function SessionCompleteScreen({
  session,
  onBack,
  onSubmitFeedback,
  onScheduleNext,
  onShowToast,
}: SessionCompleteScreenProps) {
  const [rating, setRating] = useState<number>(session.ratingGiven || 5);
  const [feedback, setFeedback] = useState<string>(
    session.feedbackText ?? 'Saya merasa didengarkan dan alur sesi jelas.'
  );
  const [submitted, setSubmitted] = useState(Boolean(session.ratingGiven));

  // Sync local rating & feedback state whenever session changes
  useEffect(() => {
    setRating(session.ratingGiven || 5);
    setFeedback(session.feedbackText ?? 'Saya merasa didengarkan dan alur sesi jelas.');
    setSubmitted(Boolean(session.ratingGiven));
  }, [session.id, session.ratingGiven, session.feedbackText]);

  const notes = session.agreedNotes || {
    summary:
      'Hari ini kita membahas tuntutan pekerjaan dan kebutuhan untuk memberi batas pada waktu istirahat.',
    bullets: [
      'Coba tulis satu kebutuhanmu di jurnal malam ini.',
      'Ambil jeda napas ringan bila terasa nyaman.',
    ],
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmitFeedback(session.id, rating, feedback.trim());
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      <TopAppBar
        title="Sesi selesai"
        onBack={onBack}
        onMoreClick={() => onShowToast('Ringkasan sesi tersimpan di Konsultasi saya.')}
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        <div>
          <h2 className="font-serif-display text-[26px] leading-[1.18] font-medium text-[#1B2620]">
            Terima kasih sudah hadir.
          </h2>
          <p className="text-[13px] leading-relaxed text-[#5F6D65] mt-1.5">
            Kamu telah memberi waktu untuk dirimu. Tidak perlu buru-buru melangkah lagi.
          </p>
        </div>

        {/* Completed Session Banner */}
        <div className="p-4 rounded-2xl bg-[#E9F0EB] border border-[#D4E1D8] space-y-2.5">
          <div>
            <div className="text-[14px] font-semibold text-[#1B2620]">
              {session.psychologistName} • {session.format}
            </div>
            <div className="text-[12px] text-[#5F6D65] mt-0.5 tabular-nums">
              {session.dateLabel} • {session.timeLabel}
            </div>
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#315C49] border border-[#CFE0D4] text-[11.5px] font-semibold tabular-nums">
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>Sesi selesai • {session.durationMinutes} menit</span>
            </span>
          </div>
        </div>

        {/* Agreed Notes */}
        <section>
          <h3 className="text-[14px] font-semibold text-[#1B2620] mb-2">
            Catatan yang disepakati
          </h3>
          <div className="p-4 rounded-2xl bg-white border border-[#E5EAE5] space-y-2.5">
            <p className="text-[13px] leading-relaxed text-[#35433B]">{notes.summary}</p>
            <ul className="space-y-1.5">
              {notes.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#35433B]"
                >
                  <span className="text-[#315C49] mt-0.5">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#5F6D65] shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed text-[#5F6D65]">
            Ringkasan ini adalah contoh catatan sesi, bukan diagnosis. Langkah berikutnya disesuaikan bersama psikolog.
          </p>
        </div>

        {/* Rating Section */}
        <section className="space-y-2.5 pt-1">
          <h3 className="text-[14px] font-semibold text-[#1B2620]">
            Bagaimana pengalaman sesimu?
          </h3>

          <div className="flex items-center justify-center gap-3 py-1">
            {[1, 2, 3, 4, 5].map((num) => {
              const active = num <= rating;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setRating(num);
                    setSubmitted(false);
                  }}
                  aria-label={`Beri ${num} bintang`}
                  className="android-press p-1"
                >
                  <Star
                    className={`w-7 h-7 transition-colors ${
                      active
                        ? 'fill-[#C7935B] text-[#C7935B]'
                        : 'fill-transparent text-[#CBD4CD]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <p className="text-[11.5px] text-center text-[#5F6D65] tabular-nums">
            {rating} dari 5 • Penilaianmu bersifat opsional
          </p>

          <div>
            <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
              Masukan layanan (opsional)
            </label>
            <input
              type="text"
              value={feedback}
              onChange={(e) => {
                setFeedback(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Bagikan pengalaman singkatmu..."
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#DCE3DD] text-[13px] text-[#1B2620] focus:outline-none focus:border-[#315C49]"
            />
          </div>
        </section>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={handleSubmit}
            className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
          >
            {submitted ? 'Penilaian terkirim ✓' : 'Kirim penilaian'}
          </button>

          <button
            type="button"
            onClick={onScheduleNext}
            className="android-press w-full h-11 rounded-2xl bg-white border border-[#DCE3DD] hover:bg-[#F2F5F2] text-[#1B2620] text-[13.5px] font-semibold flex items-center justify-center"
          >
            Jadwalkan sesi berikutnya
          </button>
        </div>
      </div>
    </div>
  );
}
