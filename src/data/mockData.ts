import { ChatMessage, ConsultationSession, Psychologist, UserProfile } from '../types';

export const TOPIC_OPTIONS = [
  'Stres kerja',
  'Kecemasan',
  'Relasi',
  'Tidur',
  'Pengembangan diri',
];

export const SCHEDULE_DAYS = [
  { key: '2026-10-05', dayShort: 'Sen', dayNum: '5', fullLabel: 'Senin, 5 Oktober 2026', headerLabel: 'Senin, 5 Oktober • Waktu Indonesia Barat' },
  { key: '2026-10-06', dayShort: 'Sel', dayNum: '6', fullLabel: 'Selasa, 6 Oktober 2026', headerLabel: 'Selasa, 6 Oktober • Waktu Indonesia Barat' },
  { key: '2026-10-07', dayShort: 'Rab', dayNum: '7', fullLabel: 'Rabu, 7 Oktober 2026', headerLabel: 'Rabu, 7 Oktober • Waktu Indonesia Barat' },
  { key: '2026-10-08', dayShort: 'Kam', dayNum: '8', fullLabel: 'Kamis, 8 Oktober 2026', headerLabel: 'Kamis, 8 Oktober • Waktu Indonesia Barat' },
  { key: '2026-10-09', dayShort: 'Jum', dayNum: '9', fullLabel: 'Jumat, 9 Oktober 2026', headerLabel: 'Jumat, 9 Oktober • Waktu Indonesia Barat' },
  { key: '2026-10-10', dayShort: 'Sab', dayNum: '10', fullLabel: 'Sabtu, 10 Oktober 2026', headerLabel: 'Sabtu, 10 Oktober • Waktu Indonesia Barat' },
  { key: '2026-10-11', dayShort: 'Min', dayNum: '11', fullLabel: 'Minggu, 11 Oktober 2026', headerLabel: 'Minggu, 11 Oktober • Waktu Indonesia Barat' },
];

export const TIME_SLOTS = ['10.00 WIB', '13.00 WIB', '16.00 WIB', '19.00 WIB'];

export const TIME_END_MAP: Record<string, string> = {
  '10.00 WIB': '10.00–10.50 WIB',
  '13.00 WIB': '13.00–13.50 WIB',
  '16.00 WIB': '16.00–16.50 WIB',
  '19.00 WIB': '19.00–19.50 WIB',
};

export const INITIAL_PSYCHOLOGISTS: Psychologist[] = [
  {
    id: 'aulia-putri',
    name: 'Aulia Putri, M.Psi.',
    role: 'Psikolog • Dewasa',
    experienceYears: 6,
    rating: '4,9 / 5',
    reviewCount: 24,
    languages: ['Bahasa Indonesia'],
    topics: ['Stres kerja', 'Kecemasan', 'Kelelahan kerja'],
    shortTopics: 'Stres • Kecemasan • Kelelahan',
    price: 250000,
    durationMinutes: 50,
    availabilityBadge: 'Kamis tersedia',
    availableDays: ['2026-10-08', '2026-10-09', '2026-10-10'],
    formats: ['Chat', 'Audio', 'Video'],
    about:
      '“Saya menyediakan ruang untuk membicarakan tuntutan kerja, kekhawatiran, dan perubahan hidup. Kita akan menyusun tujuan sesi bersama, mengikuti kebutuhan serta ritmemu.”',
    qualification: 'Magister Psikologi Profesi • bidang klinis dewasa (contoh konseptual).',
    approach:
      'Pendekatan kolaboratif, berpusat pada individu, dengan teknik refleksi dan kognitif-perilaku sesuai kebutuhan.',
    review: {
      id: 'rev-1',
      rating: '5,0',
      author: 'Rani',
      date: 'September 2024',
      quote:
        '“Saya merasa punya kesempatan bercerita tanpa terburu-buru. Penjelasan alur sesinya juga jelas.”',
    },
    avatarId: 'aulia',
  },
  {
    id: 'bima-pradana',
    name: 'Bima Pradana, M.Psi.',
    role: 'Psikolog • Dewasa & Karier',
    experienceYears: 7,
    rating: '4,8 / 5',
    reviewCount: 19,
    languages: ['Bahasa Indonesia', 'English'],
    topics: ['Relasi', 'Pengembangan diri', 'Tidur'],
    shortTopics: 'Relasi • Pengembangan diri',
    price: 225000,
    durationMinutes: 50,
    availabilityBadge: 'Besok tersedia',
    availableDays: ['2026-10-07', '2026-10-08', '2026-10-11'],
    formats: ['Chat', 'Audio', 'Video'],
    about:
      '“Bersama kita mengeksplorasi dinamika relasi, transisi karier, dan pola kebiasaan harian agar kamu merasa lebih terarah dan tenang dalam mengambil keputusan.”',
    qualification: 'Magister Psikologi Profesi • bidang psikologi sosial & konseling (contoh konseptual).',
    approach:
      'Pendekatan humanistik dan berbasis kekuatan diri (strengths-based) dengan latihan langkah kecil mingguan.',
    review: {
      id: 'rev-2',
      rating: '4,9',
      author: 'Dimas',
      date: 'Agustus 2024',
      quote:
        '“Diskusinya terasa hangat dan praktis. Saya jadi lebih paham cara membangun batasan yang sehat.”',
    },
    avatarId: 'bima',
  },
  {
    id: 'clarissa-wijaya',
    name: 'Clarissa Wijaya, M.Psi.',
    role: 'Psikolog • Klinis & Mindfulness',
    experienceYears: 9,
    rating: '4,9 / 5',
    reviewCount: 31,
    languages: ['Bahasa Indonesia', 'English'],
    topics: ['Kecemasan', 'Tidur', 'Stres kerja'],
    shortTopics: 'Kecemasan • Tidur • Mindfulness',
    price: 325000,
    durationMinutes: 50,
    availabilityBadge: 'Jumat tersedia',
    availableDays: ['2026-10-09', '2026-10-10'],
    formats: ['Audio', 'Video'],
    about:
      '“Saya mendampingi individu yang mengalami kecemasan berkepanjangan dan kesulitan tidur melalui pendekatan regulasi emosi serta kesadaran penuh (mindfulness).”',
    qualification: 'Magister Psikologi Profesi • bidang klinis & intervensi mindfulness (contoh konseptual).',
    approach:
      'Acceptance and Commitment Therapy (ACT) serta latihan regulasi napas yang mudah dipraktikkan sehari-hari.',
    review: {
      id: 'rev-3',
      rating: '5,0',
      author: 'Sinta',
      date: 'September 2024',
      quote:
        '“Sesi bersama Mba Clarissa sangat menenangkan. Saya belajar tidak menghakimi pikiran saya sendiri.”',
    },
    avatarId: 'clarissa',
  },
];

export const INITIAL_USER: UserProfile = {
  fullName: 'Fachrur Rozi Mustofa',
  nickname: 'Ojay',
  email: 'fachrur24@email.com',
  emailVerified: true,
  topics: ['Stres kerja', 'Kecemasan'],
  language: 'Bahasa Indonesia',
  sessionReminder: true,
  notificationsEnabled: true,
  favorites: ['aulia-putri'],
};

export const INITIAL_SESSIONS: ConsultationSession[] = [
  {
    id: 'ses-upcoming-1',
    bookingCode: 'RT-081026-042',
    psychologistId: 'aulia-putri',
    psychologistName: 'Aulia Putri, M.Psi.',
    psychologistRole: 'Psikolog • Sesi video, 50 menit',
    avatarId: 'aulia',
    format: 'Video',
    dateLabel: 'Kamis, 8 Oktober 2026',
    shortDateLabel: '8 Oktober',
    timeLabel: '16.00–16.50 WIB',
    durationMinutes: 50,
    price: 250000,
    serviceFee: 5000,
    totalPaid: 255000,
    paymentMethod: 'transfer',
    status: 'upcoming',
    agreedNotes: {
      summary:
        'Hari ini kita membahas tuntutan pekerjaan dan kebutuhan untuk memberi batas pada waktu istirahat.',
      bullets: [
        'Coba tulis satu kebutuhanmu di jurnal malam ini.',
        'Ambil jeda napas ringan bila terasa nyaman.',
      ],
    },
  },
  {
    id: 'ses-completed-1',
    bookingCode: 'RT-280926-019',
    psychologistId: 'aulia-putri',
    psychologistName: 'Aulia Putri, M.Psi.',
    psychologistRole: 'Psikolog • Sesi video, 50 menit',
    avatarId: 'aulia',
    format: 'Video',
    dateLabel: 'Senin, 28 September 2026',
    shortDateLabel: '28 September',
    timeLabel: '14.00–14.50 WIB',
    durationMinutes: 50,
    price: 250000,
    serviceFee: 5000,
    totalPaid: 255000,
    paymentMethod: 'transfer',
    status: 'completed',
    agreedNotes: {
      summary:
        'Hari ini kita membahas tuntutan pekerjaan dan kebutuhan untuk memberi batas pada waktu istirahat.',
      bullets: [
        'Coba tulis satu kebutuhanmu di jurnal malam ini.',
        'Ambil jeda napas ringan bila terasa nyaman.',
      ],
    },
    ratingGiven: 5,
    feedbackText: 'Saya merasa didengarkan dan alur sesi jelas.',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'psychologist',
    text: 'Halo, Ojay. Selamat datang. Sebelum sesi video dimulai, adakah hal yang ingin kamu ceritakan lebih dulu?',
    time: '15.51',
  },
  {
    id: 'msg-2',
    sender: 'user',
    text: 'Halo, Kak Aulia. Akhir-akhir ini saya merasa kewalahan dengan pekerjaan.',
    time: '15.53',
    status: 'Terkirim',
  },
  {
    id: 'msg-3',
    sender: 'psychologist',
    text: 'Terima kasih sudah berbagi. Kita bisa mulai dari situ, dengan ritme yang nyaman untukmu.',
    time: '15.55',
  },
  {
    id: 'msg-4',
    sender: 'user',
    attachment: {
      name: 'Catatan-refleksi.pdf',
      size: '128 KB',
      content:
        'Refleksi Pekan Ini (Ojay):\n\n1. Pemicu stres utama: tenggat waktu bersamaan di awal minggu.\n2. Kondisi fisik: bahu terasa tegang dan sulit berhenti memikirkan pekerjaan setelah pukul 19.00.\n3. Harapan sesi: menyusun batasan kerja yang realistis tanpa rasa bersalah.',
    },
    time: '15.56',
    status: 'Terkirim',
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp' + amount.toLocaleString('id-ID');
}

export const SCREEN_DIRECTORY: Array<{
  id: string;
  group: string;
  label: string;
  subtitle: string;
}> = [
  { id: 'welcome', group: 'Onboarding & Akun', label: '1. Selamat Datang', subtitle: 'Landing RuangTenang' },
  { id: 'login', group: 'Onboarding & Akun', label: '2. Masuk', subtitle: 'Login email & Google' },
  { id: 'register', group: 'Onboarding & Akun', label: '3. Buat Akun', subtitle: 'Registrasi akun baru' },
  { id: 'recover', group: 'Onboarding & Akun', label: '4. Pulihkan Akun', subtitle: 'Lupa kata sandi' },
  { id: 'verify', group: 'Onboarding & Akun', label: '5. Verifikasi Akun', subtitle: 'Kode OTP 6 digit' },
  { id: 'onboarding', group: 'Onboarding & Akun', label: '6. Kenali Kebutuhanmu', subtitle: 'Preferensi & topik' },
  { id: 'home', group: 'Beranda & Eksplorasi', label: '7. Beranda', subtitle: 'Ringkasan & sesi terdekat' },
  { id: 'explore', group: 'Beranda & Eksplorasi', label: '8. Temukan Psikolog', subtitle: 'Filter & cari psikolog' },
  { id: 'psychologist-detail', group: 'Beranda & Eksplorasi', label: '9. Profil Psikolog', subtitle: 'Aulia Putri, M.Psi.' },
  { id: 'schedule', group: 'Beranda & Eksplorasi', label: '10. Jadwal & Format', subtitle: 'Pilih tanggal, jam, & sesi' },
  { id: 'checkout', group: 'Pemesanan & Sesi', label: '11. Tinjau Pemesanan', subtitle: 'Pembayaran & syarat' },
  { id: 'confirmation', group: 'Pemesanan & Sesi', label: '12. Konfirmasi Pemesanan', subtitle: 'Kode booking & kalender' },
  { id: 'consultations', group: 'Pemesanan & Sesi', label: '13. Konsultasi Saya', subtitle: 'Daftar mendatang & selesai' },
  { id: 'chat-room', group: 'Pemesanan & Sesi', label: '14. Ruang Konsultasi', subtitle: 'Chat & lampiran refleksi' },
  { id: 'video-call', group: 'Pemesanan & Sesi', label: '15. Sesi Video Aktif', subtitle: 'Panggilan video live' },
  { id: 'session-complete', group: 'Pemesanan & Sesi', label: '16. Sesi Selesai', subtitle: 'Catatan & ulasan bintang' },
  { id: 'profile', group: 'Profil & Pengaturan', label: '17. Profil & Pengaturan', subtitle: 'Akun, privasi, & bantuan' },
  { id: 'logout-sheet', group: 'Profil & Pengaturan', label: '18. Konfirmasi Keluar', subtitle: 'Bottom sheet keluar' },
];
