import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  KeyRound,
  Leaf,
  Mail,
  MessageCircle,
  Sparkles,
  Wind,
} from 'lucide-react';
import { AppScreen, UserProfile } from '../types';
import { TOPIC_OPTIONS } from '../data/mockData';
import { BotanicalLogo, WelcomeBotanicalIllustration } from './Avatars';
import { TopAppBar } from './TopAppBar';

interface AuthScreensProps {
  screen: 'welcome' | 'login' | 'register' | 'recover' | 'verify' | 'onboarding';
  user: UserProfile;
  authLoading: boolean;
  onGoogleSignIn: () => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onNavigate: (screen: AppScreen) => void;
  onBack: () => void;
  onShowToast: (msg: string) => void;
  onOpenHelp: () => void;
}

export function AuthScreens({
  screen,
  user,
  authLoading,
  onGoogleSignIn,
  onUpdateUser,
  onNavigate,
  onBack,
  onShowToast,
  onOpenHelp,
}: AuthScreensProps) {
  // Login state
  const [loginEmail, setLoginEmail] = useState(user.email || 'fachrur24@email.com');
  const [loginPassword, setLoginPassword] = useState('RuangTenang2026');
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Register state
  const [regName, setRegName] = useState(user.fullName || 'Fachrur Rozi Mustofa');
  const [regEmail, setRegEmail] = useState(user.email || 'fachrur24@email.com');
  const [regPassword, setRegPassword] = useState('RuangTenang2026');
  const [showRegPass, setShowRegPass] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreeUpdates, setAgreeUpdates] = useState(false);

  // Recover state
  const [recoverEmail, setRecoverEmail] = useState(user.email || 'fachrur24@email.com');
  const [recoverSent, setRecoverSent] = useState(false);

  // Verify OTP state
  const [otpDigits, setOtpDigits] = useState<string[]>(['2', '4', '8', '6', '1', '9']);
  const [resendSeconds, setResendSeconds] = useState(42);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Onboarding preferences state
  const [nickname, setNickname] = useState(user.nickname || 'Ojay');
  const [selectedTopics, setSelectedTopics] = useState<string[]>(
    user.topics.length ? user.topics : ['Stres kerja', 'Kecemasan']
  );
  const [language, setLanguage] = useState(user.language || 'Bahasa Indonesia');
  const [reminderOn, setReminderOn] = useState(user.sessionReminder);

  // Sync local form fields whenever Firestore updates user profile
  useEffect(() => {
    setLoginEmail(user.email || 'fachrur24@email.com');
    setRecoverEmail(user.email || 'fachrur24@email.com');
    setNickname(user.nickname || 'Ojay');
    setSelectedTopics(user.topics.length ? user.topics : ['Stres kerja', 'Kecemasan']);
    setLanguage(user.language || 'Bahasa Indonesia');
    setReminderOn(user.sessionReminder);
  }, [user]);

  useEffect(() => {
    if (screen !== 'verify') return;
    if (resendSeconds <= 0) return;
    const t = setInterval(() => setResendSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [screen, resendSeconds]);

  const handleOtpChange = (index: number, value: string) => {
    const digitsOnly = value.replace(/\D/g, '');
    if (digitsOnly.length > 1) {
      const next = [...otpDigits];
      for (let i = 0; i < 6; i++) {
        if (index + i < 6 && digitsOnly[i]) {
          next[index + i] = digitsOnly[i];
        }
      }
      setOtpDigits(next);
      const focusIdx = Math.min(5, index + digitsOnly.length - 1);
      otpRefs.current[focusIdx]?.focus();
      return;
    }
    const clean = digitsOnly.slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  // 1. WELCOME SCREEN
  if (screen === 'welcome') {
    return (
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-[#F7F8F5] px-5 pb-5 screen-enter">
        <header className="h-[52px] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <BotanicalLogo />
            <span className="text-[16px] font-semibold tracking-tight text-[#1B2620]">
              RuangTenang
            </span>
          </div>
          <button
            type="button"
            onClick={() => onShowToast('Ruang aman untuk menjaga kesehatan mentalmu.')}
            aria-label="Tentang RuangTenang"
            className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#5F6D65] hover:bg-[#E8EEE9] transition-colors"
          >
            <Sparkles className="w-[18px] h-[18px]" strokeWidth={1.7} />
          </button>
        </header>

        <div className="mt-1">
          <WelcomeBotanicalIllustration />
        </div>

        <div className="mt-5 flex-1 flex flex-col">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#5F6D65] uppercase">
            RUANG UNTUK DIRIMU
          </p>
          <h2 className="font-serif-display text-[28px] leading-[1.18] font-medium text-[#1B2620] mt-2">
            Tak harus menjalani semuanya sendiri.
          </h2>
          <p className="text-[13.5px] leading-[1.55] text-[#5F6D65] mt-3">
            Temukan dukungan yang sesuai, satu percakapan dan satu langkah kecil pada waktunya.
          </p>

          <ul className="mt-5 space-y-2.5">
            <li className="flex items-center gap-3 text-[13px] text-[#35433B]">
              <span className="w-7 h-7 rounded-full bg-[#E9F0EB] flex items-center justify-center text-[#315C49] shrink-0">
                <MessageCircle className="w-3.5 h-3.5" />
              </span>
              <span>Konsultasi dengan psikolog</span>
            </li>
            <li className="flex items-center gap-3 text-[13px] text-[#35433B]">
              <span className="w-7 h-7 rounded-full bg-[#E9F0EB] flex items-center justify-center text-[#315C49] shrink-0">
                <BookOpen className="w-3.5 h-3.5" />
              </span>
              <span>Kenali perasaan lewat jurnal & mood</span>
            </li>
            <li className="flex items-center gap-3 text-[13px] text-[#35433B]">
              <span className="w-7 h-7 rounded-full bg-[#E9F0EB] flex items-center justify-center text-[#315C49] shrink-0">
                <Wind className="w-3.5 h-3.5" />
              </span>
              <span>Latihan sederhana untuk jeda sehari-hari</span>
            </li>
          </ul>
        </div>

        <div className="mt-6 space-y-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
          >
            Mulai dengan daftar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="android-press w-full h-12 rounded-2xl bg-white border border-[#DCE3DD] hover:bg-[#F2F5F2] text-[#1B2620] text-[13.5px] font-semibold flex items-center justify-center"
          >
            Sudah punya akun? Masuk
          </button>
          <p className="text-[11px] leading-[1.45] text-[#849189] text-center pt-1 px-2">
            RuangTenang adalah konsep aplikasi. Nama, profil profesional, dan ulasan merupakan contoh ilustratif.
          </p>
        </div>
      </div>
    );
  }

  // 2. LOGIN SCREEN
  if (screen === 'login') {
    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (!loginEmail.trim() || !loginPassword.trim()) {
        onShowToast('Mohon isi alamat email dan kata sandi.');
        return;
      }
      onUpdateUser({ email: loginEmail.trim() });
      onShowToast(`Selamat datang kembali, ${user.nickname || 'Ojay'}.`);
      onNavigate('home');
    };

    return (
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-[#F7F8F5] screen-enter">
        <TopAppBar
          title="Masuk"
          onBack={onBack}
          onMoreClick={() => onShowToast('Gunakan "Masuk dengan Google" untuk sinkronisasi Firebase.')}
        />

        <form onSubmit={handleLogin} className="flex-1 flex flex-col px-5 pt-2 pb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#E9F0EB] flex items-center justify-center text-[#315C49]">
            <Leaf className="w-5 h-5" />
          </div>

          <h2 className="font-serif-display text-[26px] leading-tight font-medium text-[#1B2620] mt-4">
            Selamat datang kembali.
          </h2>
          <p className="text-[13.5px] text-[#5F6D65] mt-1.5">
            Ambil jeda. Ruangmu tetap ada di sini.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
                Alamat email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full h-12 pl-3.5 pr-10 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] focus:outline-none focus:border-[#315C49] focus:ring-2 focus:ring-[#315C49]/10"
                />
                <Mail className="w-4 h-4 text-[#849189] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
                Kata sandi
              </label>
              <div className="relative">
                <input
                  type={showLoginPass ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full h-12 pl-3.5 pr-11 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] focus:outline-none focus:border-[#315C49] focus:ring-2 focus:ring-[#315C49]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPass((v) => !v)}
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                  className="w-10 h-10 absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#849189] hover:text-[#1B2620]"
                >
                  {showLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => onNavigate('recover')}
                className="text-[12.5px] font-semibold text-[#315C49] hover:underline py-1"
              >
                Lupa kata sandi?
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <button
              type="submit"
              className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
            >
              Masuk ke RuangTenang
            </button>

            <div className="flex items-center gap-3 py-1">
              <div className="h-px flex-1 bg-[#E5EAE5]" />
              <span className="text-[11.5px] text-[#849189]">atau</span>
              <div className="h-px flex-1 bg-[#E5EAE5]" />
            </div>

            <button
              type="button"
              disabled={authLoading}
              onClick={onGoogleSignIn}
              className="android-press w-full h-12 rounded-2xl bg-white border border-[#DCE3DD] hover:bg-[#F2F5F2] text-[#1B2620] text-[13.5px] font-semibold flex items-center justify-center gap-2.5 disabled:opacity-60"
            >
              <span className="font-bold text-[15px] text-[#315C49]">G</span>
              <span>{authLoading ? 'Menghubungkan Google...' : 'Masuk dengan Google'}</span>
            </button>
          </div>

          <div className="mt-auto pt-6 text-center space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="text-[13px] font-semibold text-[#315C49] hover:underline"
            >
              Belum punya akun? Daftar
            </button>
            <p className="text-[11px] leading-relaxed text-[#849189] px-3">
              Dengan masuk, kamu menyetujui Syarat Layanan dan Kebijakan Privasi RuangTenang.
            </p>
          </div>
        </form>
      </div>
    );
  }

  // 3. REGISTER SCREEN
  if (screen === 'register') {
    const handleRegister = (e: React.FormEvent) => {
      e.preventDefault();
      if (!regName.trim() || !regEmail.trim() || regPassword.length < 8) {
        onShowToast('Pastikan nama, email, dan sandi minimal 8 karakter terisi.');
        return;
      }
      if (!agreeTerms) {
        onShowToast('Setujui Syarat Layanan & Kebijakan Privasi untuk melanjutkan.');
        return;
      }
      const firstWord = regName.trim().split(' ')[0];
      onUpdateUser({
        fullName: regName.trim(),
        email: regEmail.trim(),
        nickname: user.nickname || firstWord,
      });
      setResendSeconds(42);
      onNavigate('verify');
    };

    return (
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-[#F7F8F5] screen-enter">
        <TopAppBar title="Buat akun" onBack={onBack} onMoreClick={() => onOpenHelp()} />

        <form onSubmit={handleRegister} className="flex-1 flex flex-col px-5 pt-2 pb-6">
          <h2 className="font-serif-display text-[25px] leading-[1.2] font-medium text-[#1B2620]">
            Langkah kecil, awal yang berarti.
          </h2>
          <p className="text-[13.5px] text-[#5F6D65] mt-1.5">
            Buat ruang pribadi untuk mulai merawat dirimu.
          </p>

          <div className="mt-5 space-y-3.5">
            <div>
              <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
                Nama lengkap
              </label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] focus:outline-none focus:border-[#315C49]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
                Alamat email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] focus:outline-none focus:border-[#315C49]"
                />
                <Mail className="w-4 h-4 text-[#849189] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
                Kata sandi
              </label>
              <div className="relative">
                <input
                  type={showRegPass ? 'text' : 'password'}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full h-11 pl-3.5 pr-11 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] focus:outline-none focus:border-[#315C49]"
                />
                <button
                  type="button"
                  onClick={() => setShowRegPass((v) => !v)}
                  aria-label="Lihat kata sandi"
                  className="w-10 h-10 absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#849189]"
                >
                  {showRegPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[11px] text-[#849189] mt-1.5">
                Minimal 8 karakter, gunakan kombinasi huruf dan angka.
              </p>
            </div>

            <div className="pt-1 space-y-2.5">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={agreeTerms}
                  onClick={() => setAgreeTerms((v) => !v)}
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                    agreeTerms
                      ? 'bg-[#315C49] border-[#315C49] text-white'
                      : 'bg-white border-[#C5CFC7]'
                  }`}
                >
                  {agreeTerms && <Check className="w-3 h-3" strokeWidth={3} />}
                </button>
                <span className="text-[11.5px] leading-snug text-[#46534C]">
                  Saya berusia 18 tahun atau lebih dan menyetujui Syarat Layanan serta Kebijakan Privasi.
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={agreeUpdates}
                  onClick={() => setAgreeUpdates((v) => !v)}
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                    agreeUpdates
                      ? 'bg-[#315C49] border-[#315C49] text-white'
                      : 'bg-white border-[#C5CFC7]'
                  }`}
                >
                  {agreeUpdates && <Check className="w-3 h-3" strokeWidth={3} />}
                </button>
                <span className="text-[11.5px] leading-snug text-[#5F6D65]">
                  Saya ingin menerima tips dan pembaruan RuangTenang (opsional).
                </span>
              </label>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="submit"
              className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
            >
              Daftar & verifikasi email
            </button>
            <div className="text-center">
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-[13px] font-semibold text-[#315C49] hover:underline py-1"
              >
                Sudah punya akun? Masuk
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  // 4. RECOVER ACCOUNT SCREEN
  if (screen === 'recover') {
    const handleRecover = (e: React.FormEvent) => {
      e.preventDefault();
      if (!recoverEmail.trim()) {
        onShowToast('Masukkan email terdaftar terlebih dahulu.');
        return;
      }
      setRecoverSent(true);
      onShowToast('Tautan pemulihan telah dikirim ke emailmu.');
    };

    return (
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-[#F7F8F5] screen-enter">
        <TopAppBar title="Pulihkan akun" onBack={onBack} onMoreClick={() => onOpenHelp()} />

        <form onSubmit={handleRecover} className="flex-1 flex flex-col px-5 pt-3 pb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#E9F0EB] flex items-center justify-center text-[#315C49]">
            <KeyRound className="w-5 h-5" />
          </div>

          <h2 className="font-serif-display text-[26px] leading-tight font-medium text-[#1B2620] mt-4">
            Mari kembali ke ruangmu.
          </h2>
          <p className="text-[13.5px] leading-relaxed text-[#5F6D65] mt-2">
            Masukkan email yang terdaftar. Kami akan mengirim tautan untuk membuat kata sandi baru.
          </p>

          <div className="mt-5">
            <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
              Alamat email terdaftar
            </label>
            <div className="relative">
              <input
                type="email"
                value={recoverEmail}
                onChange={(e) => setRecoverEmail(e.target.value)}
                className="w-full h-12 pl-3.5 pr-10 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] focus:outline-none focus:border-[#315C49]"
              />
              <Mail className="w-4 h-4 text-[#849189] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <button
            type="submit"
            className="android-press mt-4 w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
          >
            {recoverSent ? 'Kirim ulang tautan pemulihan' : 'Kirim tautan pemulihan'}
          </button>

          <div className="mt-4 p-3.5 rounded-2xl bg-[#FBF6ED] border border-[#EADBC4] text-[12px] leading-relaxed text-[#7A582E]">
            {recoverSent
              ? `Tautan pemulihan dikirim ke ${recoverEmail}. Berlaku selama 15 menit.`
              : 'Jika email terdaftar, tautan akan dikirim dan berlaku selama 15 menit. Periksa juga folder spam.'}
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-white border border-[#E5EAE5]">
            <h3 className="text-[13px] font-semibold text-[#1B2620]">
              Tidak bisa mengakses email?
            </h3>
            <p className="text-[12px] leading-relaxed text-[#5F6D65] mt-1">
              Pusat bantuan dapat memandu pemulihan akses akunmu.
            </p>
            <button
              type="button"
              onClick={onOpenHelp}
              className="mt-2.5 text-[12.5px] font-semibold text-[#315C49] hover:underline inline-flex items-center gap-1"
            >
              <span>Hubungi pusat bantuan →</span>
            </button>
          </div>

          <div className="mt-auto pt-6 text-center">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="text-[13px] font-semibold text-[#315C49] hover:underline"
            >
              Kembali ke halaman masuk
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 5. VERIFY ACCOUNT (OTP)
  if (screen === 'verify') {
    const formattedTimer = `00:${String(resendSeconds).padStart(2, '0')}`;

    const handleVerify = () => {
      if (otpDigits.some((d) => !d)) {
        onShowToast('Masukkan 6 digit kode verifikasi.');
        return;
      }
      onUpdateUser({ emailVerified: true });
      onShowToast('Email berhasil diverifikasi.');
      onNavigate('onboarding');
    };

    return (
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-[#F7F8F5] screen-enter">
        <TopAppBar title="Verifikasi akun" onBack={onBack} onMoreClick={() => onOpenHelp()} />

        <div className="flex-1 flex flex-col px-5 pt-3 pb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#E9F0EB] flex items-center justify-center text-[#315C49]">
            <Mail className="w-5 h-5" />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#5F6D65] uppercase mt-4">
            SATU LANGKAH LAGI
          </p>
          <h2 className="font-serif-display text-[26px] leading-tight font-medium text-[#1B2620] mt-1">
            Cek kotak masukmu.
          </h2>
          <p className="text-[13.5px] leading-relaxed text-[#5F6D65] mt-1.5">
            Masukkan 6 digit kode yang kami kirim ke{' '}
            <span className="font-semibold text-[#1B2620]">{user.email}</span>
          </p>

          <div className="mt-5">
            <label className="block text-[12px] font-semibold text-[#1B2620] mb-2">
              Kode verifikasi
            </label>
            <div className="grid grid-cols-6 gap-2">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  aria-label={`Digit OTP ke-${idx + 1}`}
                  className="h-12 rounded-xl bg-white border border-[#DCE3DD] text-center text-[18px] font-semibold text-[#1B2620] tabular-nums focus:outline-none focus:border-[#315C49] focus:ring-2 focus:ring-[#315C49]/15"
                />
              ))}
            </div>
            <p className="text-[11.5px] text-[#849189] mt-2">
              Kode berlaku 10 menit. Jangan bagikan kepada siapa pun.
            </p>
          </div>

          <button
            type="button"
            onClick={handleVerify}
            className="android-press mt-5 w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
          >
            Verifikasi & lanjutkan
          </button>

          <div className="mt-4 text-center space-y-2">
            <p className="text-[12px] text-[#5F6D65]">
              Belum menerima kode?{' '}
              {resendSeconds > 0 ? (
                <span className="tabular-nums font-medium text-[#1B2620]">
                  Kirim ulang dalam {formattedTimer}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setResendSeconds(42);
                    onShowToast('Kode baru telah dikirim ke emailmu.');
                  }}
                  className="font-semibold text-[#315C49] hover:underline"
                >
                  Kirim ulang sekarang
                </button>
              )}
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="text-[12.5px] font-semibold text-[#315C49] hover:underline"
              >
                Ubah alamat email
              </button>
            </div>
          </div>

          <div className="mt-auto pt-5">
            <div className="p-3.5 rounded-2xl bg-[#EEF2EE] border border-[#E0E6E0] text-[11.5px] leading-relaxed text-[#5F6D65]">
              Kode ini hanya untuk mengonfirmasi email saat membuat akun, bukan untuk pembayaran atau konsultasi.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 6. ONBOARDING PREFERENCES SCREEN ("Kenali kebutuhanmu")
  const handleSaveOnboarding = () => {
    onUpdateUser({
      nickname: nickname.trim() || 'Ojay',
      topics: selectedTopics,
      language,
      sessionReminder: reminderOn,
    });
    onNavigate('home');
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-[#F7F8F5] screen-enter">
      <TopAppBar
        title="Kenali kebutuhanmu"
        onBack={onBack}
        onMoreClick={() => onShowToast('Preferensi dapat diubah kapan saja di Profil.')}
      />

      <div className="flex-1 flex flex-col px-5 pt-2 pb-6">
        <p className="text-[11px] font-semibold tracking-[0.08em] text-[#5F6D65] uppercase">
          PROFIL & PREFERENSI
        </p>
        <h2 className="font-serif-display text-[25px] leading-[1.18] font-medium text-[#1B2620] mt-1">
          Dukungan yang terasa pas.
        </h2>
        <p className="text-[13px] leading-relaxed text-[#5F6D65] mt-1.5">
          Pilih yang ingin kamu bahas. Kamu boleh mengubahnya kapan saja.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
              Nama panggilan
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Contoh: Ojay"
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] focus:outline-none focus:border-[#315C49]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#1B2620] mb-2">
              Apa yang ingin kamu beri ruang?
            </label>
            <div className="flex flex-wrap gap-2">
              {TOPIC_OPTIONS.map((topic) => {
                const active = selectedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`android-press min-h-[38px] px-3.5 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors ${
                      active
                        ? 'bg-[#315C49] border-[#315C49] text-white'
                        : 'bg-white border-[#DCE3DD] text-[#3B4840] hover:bg-[#EFF3EE]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#1B2620] mb-1.5">
              Bahasa konsultasi
            </label>
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-white border border-[#DCE3DD] text-[13.5px] text-[#1B2620] appearance-none focus:outline-none focus:border-[#315C49]"
              >
                <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                <option value="English">English</option>
                <option value="Bahasa Indonesia & English">Bahasa Indonesia & English</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#5F6D65] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-[#E5EAE5] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#E9F0EB] flex items-center justify-center text-[#315C49] shrink-0">
                <Bell className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-[#1B2620]">Pengingat sesi</div>
                <div className="text-[11.5px] text-[#5F6D65] truncate">
                  Aktifkan notifikasi terjadwal
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={reminderOn}
              onClick={() => setReminderOn((v) => !v)}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                reminderOn ? 'bg-[#315C49]' : 'bg-[#CDD5CE]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  reminderOn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <p className="text-[11px] leading-relaxed text-[#849189]">
            Mikrofon dan kamera hanya diminta saat sesi. Kamu dapat menolak izin di pengaturan perangkat.
          </p>
        </div>

        <div className="mt-auto pt-5 space-y-2">
          <button
            type="button"
            onClick={handleSaveOnboarding}
            className="android-press w-full h-12 rounded-2xl bg-[#315C49] hover:bg-[#254839] text-white text-[14px] font-semibold flex items-center justify-center shadow-sm"
          >
            Simpan & masuk ke beranda
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full h-10 text-[13px] font-medium text-[#5F6D65] hover:text-[#1B2620] flex items-center justify-center"
          >
            Lewati untuk sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
