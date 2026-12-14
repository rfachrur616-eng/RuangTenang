import React, { useState } from 'react';
import {
  AlertCircle,
  Bell,
  ChevronRight,
  Cloud,
  FileText,
  Globe,
  HelpCircle,
  Lock,
  LogOut,
  Pencil,
  Shield,
  User,
  X,
} from 'lucide-react';
import { UserProfile } from '../types';
import { BottomNav, BottomTab } from './BottomNav';
import { TopAppBar } from './TopAppBar';

interface ProfileScreenProps {
  user: UserProfile;
  firebaseConnected: boolean;
  authLoading: boolean;
  onGoogleSignIn: () => void;
  showLogoutSheet: boolean;
  onSetShowLogoutSheet: (show: boolean) => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onBack: () => void;
  onSelectTab: (tab: BottomTab) => void;
  onConfirmLogout: () => void;
  onOpenHelp: () => void;
  onShowToast: (msg: string) => void;
}

type ActiveSettingSheet =
  | null
  | 'account'
  | 'security'
  | 'language'
  | 'privacy'
  | 'terms';

export function ProfileScreen({
  user,
  firebaseConnected,
  authLoading,
  onGoogleSignIn,
  showLogoutSheet,
  onSetShowLogoutSheet,
  onUpdateUser,
  onBack,
  onSelectTab,
  onConfirmLogout,
  onOpenHelp,
  onShowToast,
}: ProfileScreenProps) {
  const [activeSheet, setActiveSheet] = useState<ActiveSettingSheet>(null);
  const [editName, setEditName] = useState(user.fullName);
  const [editNickname, setEditNickname] = useState(user.nickname);

  const initial = (user.nickname || user.fullName || 'O').charAt(0).toUpperCase();

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      fullName: editName.trim() || user.fullName,
      nickname: editNickname.trim() || user.nickname,
    });
    setActiveSheet(null);
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F7F8F5] screen-enter">
      <TopAppBar
        title="Profil & pengaturan"
        onBack={onBack}
        rightElement={
          <button
            type="button"
            onClick={() => {
              setEditName(user.fullName);
              setEditNickname(user.nickname);
              setActiveSheet('account');
            }}
            aria-label="Edit profil"
            className="android-press w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#35433B] hover:bg-[#E8EEE9]"
          >
            <Pencil className="w-[17px] h-[17px]" />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
        {/* User Summary Header */}
        <div className="flex items-center gap-3.5 py-1">
          <div className="w-13 h-13 rounded-full bg-[#DCE6DF] text-[#315C49] flex items-center justify-center text-[19px] font-semibold shrink-0">
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[17px] font-semibold text-[#1B2620] truncate">
              {user.nickname || 'Ojay'}
            </h2>
            <p className="text-[12.5px] text-[#5F6D65] truncate">{user.email}</p>
            <p className="text-[11.5px] font-semibold text-[#315C49] mt-0.5">
              {firebaseConnected
                ? 'Tersinkron ke Firebase • Email terverifikasi'
                : user.emailVerified
                  ? 'Email terverifikasi'
                  : 'Menunggu verifikasi'}
            </p>
          </div>
        </div>

        {/* Google / Firebase Cloud Sync prompt when in local preview */}
        {!firebaseConnected && (
          <div className="p-3.5 rounded-2xl bg-[#E9F0EB] border border-[#CFE0D4] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Cloud className="w-4 h-4 text-[#315C49] shrink-0" />
              <div className="min-w-0">
                <div className="text-[12.5px] font-semibold text-[#1B2620] truncate">
                  Simpan otomatis ke Firebase
                </div>
                <div className="text-[11px] text-[#5F6D65] truncate">
                  Masuk dengan Google agar data tersimpan di cloud
                </div>
              </div>
            </div>
            <button
              type="button"
              disabled={authLoading}
              onClick={onGoogleSignIn}
              className="android-press px-3 py-1.5 rounded-xl bg-[#315C49] hover:bg-[#254839] text-white text-[11.5px] font-semibold whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {authLoading ? 'Memuat...' : 'Hubungkan'}
            </button>
          </div>
        )}

        {/* Akun & preferensi */}
        <section>
          <h3 className="text-[13px] font-semibold text-[#1B2620] mb-2">
            Akun & preferensi
          </h3>
          <div className="rounded-2xl bg-white border border-[#E5EAE5] divide-y divide-[#EFF2EE] overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setEditName(user.fullName);
                setEditNickname(user.nickname);
                setActiveSheet('account');
              }}
              className="android-press w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFBF9]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <User className="w-[18px] h-[18px] text-[#5F6D65] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1B2620]">
                    Data akun
                  </div>
                  <div className="text-[11.5px] text-[#5F6D65] truncate">
                    Nama, email, dan preferensi dukungan
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#849189] shrink-0" />
            </button>

            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Bell className="w-[18px] h-[18px] text-[#5F6D65] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1B2620]">
                    Notifikasi
                  </div>
                  <div className="text-[11.5px] text-[#5F6D65] truncate">
                    {user.notificationsEnabled
                      ? 'Pengingat sesi dan check-in aktif'
                      : 'Pengingat sesi dinonaktifkan'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={user.notificationsEnabled}
                onClick={() => {
                  const next = !user.notificationsEnabled;
                  onUpdateUser({ notificationsEnabled: next });
                }}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                  user.notificationsEnabled ? 'bg-[#315C49]' : 'bg-[#CDD5CE]'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    user.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActiveSheet('security')}
              className="android-press w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFBF9]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Shield className="w-[18px] h-[18px] text-[#5F6D65] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1B2620]">
                    Keamanan akun
                  </div>
                  <div className="text-[11.5px] text-[#5F6D65] truncate">
                    Ubah kata sandi • 1 perangkat aktif
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#849189] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSheet('language')}
              className="android-press w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFBF9]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Globe className="w-[18px] h-[18px] text-[#5F6D65] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1B2620]">
                    Bahasa aplikasi
                  </div>
                  <div className="text-[11.5px] text-[#5F6D65] truncate">
                    {user.language || 'Bahasa Indonesia'}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#849189] shrink-0" />
            </button>
          </div>
        </section>

        {/* Privasi & bantuan */}
        <section>
          <h3 className="text-[13px] font-semibold text-[#1B2620] mb-2">
            Privasi & bantuan
          </h3>
          <div className="rounded-2xl bg-white border border-[#E5EAE5] divide-y divide-[#EFF2EE] overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveSheet('privacy')}
              className="android-press w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFBF9]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Lock className="w-[18px] h-[18px] text-[#5F6D65] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1B2620]">
                    Privasi & data pribadi
                  </div>
                  <div className="text-[11.5px] text-[#5F6D65] truncate">
                    Izin berbagi, unduh, atau hapus data
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#849189] shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenHelp}
              className="android-press w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFBF9]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <HelpCircle className="w-[18px] h-[18px] text-[#5F6D65] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1B2620]">
                    Pusat bantuan
                  </div>
                  <div className="text-[11.5px] text-[#5F6D65] truncate">
                    Sesi, pembayaran, dan penggunaan aplikasi
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#849189] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSheet('terms')}
              className="android-press w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFBF9]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-[18px] h-[18px] text-[#5F6D65] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#1B2620]">
                    Syarat & Kebijakan Privasi
                  </div>
                  <div className="text-[11.5px] text-[#5F6D65] truncate">
                    Pelajari cara data dikelola
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#849189] shrink-0" />
            </button>
          </div>
        </section>

        {/* Emergency Notice */}
        <button
          type="button"
          onClick={onOpenHelp}
          className="w-full text-left p-3.5 rounded-2xl bg-[#FBF6ED] border border-[#EADBC4] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#8C6230] shrink-0 mt-0.5" />
          <p className="text-[11.5px] leading-relaxed text-[#7A582E]">
            RuangTenang bukan layanan darurat. Jika keselamatanmu terancam, hubungi layanan darurat setempat atau orang tepercaya.
          </p>
        </button>

        {/* Logout Button */}
        <button
          type="button"
          onClick={() => onSetShowLogoutSheet(true)}
          className="android-press w-full h-12 rounded-2xl bg-white border border-[#E5C9C5] hover:bg-[#FDF5F4] text-[#B7493C] text-[13.5px] font-semibold flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar dari akun</span>
        </button>

        <p className="text-[11px] text-center leading-relaxed text-[#849189] pb-1">
          RuangTenang • Ruang untuk tumbuh, dengan ritmemu sendiri.
        </p>
      </div>

      <BottomNav activeTab="profil" onSelectTab={onSelectTab} />

      {/* 18. LOGOUT CONFIRMATION BOTTOM SHEET */}
      {showLogoutSheet && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl px-5 pt-3 pb-6 sheet-enter text-center space-y-3.5">
            <div className="w-10 h-1 rounded-full bg-[#DCE3DD] mx-auto" />

            <div className="w-12 h-12 rounded-2xl bg-[#FBF0ED] text-[#B7493C] flex items-center justify-center mx-auto">
              <LogOut className="w-5 h-5" />
            </div>

            <h3 className="font-serif-display text-[22px] font-medium text-[#1B2620]">
              Keluar dari RuangTenang?
            </h3>

            <p className="text-[12.5px] leading-relaxed text-[#5F6D65] px-1">
              Catatan pribadi dan jadwal sesimu tetap tersimpan di akun. Kamu perlu masuk kembali untuk mengaksesnya. Keluar tidak membatalkan sesi yang terjadwal.
            </p>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => onSetShowLogoutSheet(false)}
                className="android-press w-full h-11 rounded-2xl bg-white border border-[#DCE3DD] hover:bg-[#F2F5F2] text-[#1B2620] text-[13.5px] font-semibold"
              >
                Batal, tetap di sini
              </button>
              <button
                type="button"
                onClick={onConfirmLogout}
                className="android-press w-full h-11 rounded-2xl bg-[#B7493C] hover:bg-[#9D3D32] text-white text-[13.5px] font-semibold shadow-sm"
              >
                Ya, keluar dari akun
              </button>
            </div>

            <p className="text-[11px] text-[#849189]">
              Setelah keluar, kamu kembali ke halaman masuk.
            </p>
          </div>
        </div>
      )}

      {/* Sub-Setting Bottom Sheets */}
      {activeSheet && (
        <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-5 sheet-enter space-y-4">
            <div className="w-10 h-1 rounded-full bg-[#DCE3DD] mx-auto" />
            <div className="flex items-center justify-between">
              <h3 className="text-[15.5px] font-semibold text-[#1B2620]">
                {activeSheet === 'account' && 'Data akun'}
                {activeSheet === 'security' && 'Keamanan akun'}
                {activeSheet === 'language' && 'Bahasa aplikasi'}
                {activeSheet === 'privacy' && 'Privasi & data pribadi'}
                {activeSheet === 'terms' && 'Syarat & Kebijakan Privasi'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveSheet(null)}
                className="w-9 h-9 rounded-full hover:bg-[#F2F5F2] flex items-center justify-center text-[#5F6D65]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeSheet === 'account' && (
              <form onSubmit={handleSaveProfile} className="space-y-3">
                <div>
                  <label className="block text-[12px] font-semibold text-[#1B2620] mb-1">
                    Nama lengkap
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3DD] text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#1B2620] mb-1">
                    Nama panggilan
                  </label>
                  <input
                    type="text"
                    value={editNickname}
                    onChange={(e) => setEditNickname(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3DD] text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#1B2620] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    disabled
                    value={user.email}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#EEF1EE] border border-[#DCE3DD] text-[13px] text-[#5F6D65]"
                  />
                </div>
                <button
                  type="submit"
                  className="android-press w-full h-11 rounded-xl bg-[#315C49] text-white text-[13.5px] font-semibold"
                >
                  Simpan perubahan
                </button>
              </form>
            )}

            {activeSheet === 'security' && (
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#F7F8F5] border border-[#E5EAE5]">
                  <div className="text-[13px] font-semibold text-[#1B2620]">
                    Perangkat aktif saat ini
                  </div>
                  <div className="text-[12px] text-[#5F6D65] mt-0.5">
                    Android Web • Aktif sekarang
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSheet(null);
                    onShowToast('Tautan ubah kata sandi dikirim ke emailmu.');
                  }}
                  className="android-press w-full h-11 rounded-xl bg-[#315C49] text-white text-[13.5px] font-semibold"
                >
                  Kirim tautan ubah kata sandi
                </button>
              </div>
            )}

            {activeSheet === 'language' && (
              <div className="space-y-2">
                {['Bahasa Indonesia', 'English', 'Bahasa Indonesia & English'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      onUpdateUser({ language: lang });
                      setActiveSheet(null);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-[13px] font-medium ${
                      user.language === lang
                        ? 'bg-[#E9F0EB] border-[#315C49] text-[#315C49] font-semibold'
                        : 'bg-[#F7F8F5] border-[#DCE3DD] text-[#1B2620]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}

            {activeSheet === 'privacy' && (
              <div className="space-y-3 text-[12.5px] leading-relaxed text-[#5F6D65]">
                <p>
                  Catatan sesi, riwayat chat, dan preferensi topik tersimpan terenkripsi dan hanya dapat diakses oleh kamu dan psikolog yang kamu pilih.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSheet(null);
                    onShowToast('Salinan ringkasan datamu disiapkan.');
                  }}
                  className="android-press w-full h-11 rounded-xl bg-[#E9F0EB] text-[#315C49] text-[13px] font-semibold"
                >
                  Unduh arsip data saya
                </button>
              </div>
            )}

            {activeSheet === 'terms' && (
              <div className="space-y-2.5 text-[12.5px] leading-relaxed text-[#5F6D65]">
                <p>
                  RuangTenang menyediakan layanan konsultasi psikologi terjadwal untuk dukungan kesehatan mental non-darurat.
                </p>
                <p>
                  Seluruh percakapan dan catatan sesi dijaga kerahasiaannya sesuai kode etik profesi dan kebijakan privasi platform.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function HelpCenterSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex flex-col justify-end">
      <div className="bg-white rounded-t-3xl p-5 sheet-enter space-y-4 max-h-[85%] overflow-y-auto no-scrollbar">
        <div className="w-10 h-1 rounded-full bg-[#DCE3DD] mx-auto" />
        <div className="flex items-center justify-between">
          <h3 className="text-[16px] font-semibold text-[#1B2620]">
            Pusat bantuan & panduan layanan
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#F2F5F2] flex items-center justify-center text-[#5F6D65]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FBF6ED] border border-[#EADBC4] space-y-1">
          <div className="text-[12.5px] font-semibold text-[#7A582E]">
            Bantuan darurat (Indonesia)
          </div>
          <p className="text-[12px] leading-relaxed text-[#7A582E]">
            Jika kamu berada dalam krisis atau bahaya mendesak, hubungi 119 (Layanan Kesehatan) atau layanan darurat setempat 112.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="p-3.5 rounded-2xl bg-[#F7F8F5] border border-[#E5EAE5]">
            <div className="text-[13px] font-semibold text-[#1B2620]">
              Kapan ruang konsultasi dibuka?
            </div>
            <p className="text-[12px] text-[#5F6D65] mt-1">
              Ruang chat & panggilan video dapat dibuka mulai 10 menit sebelum jadwal sesi dimulai.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F7F8F5] border border-[#E5EAE5]">
            <div className="text-[13px] font-semibold text-[#1B2620]">
              Bagaimana cara ubah jadwal?
            </div>
            <p className="text-[12px] text-[#5F6D65] mt-1">
              Buka tab Konsultasi → pilih sesi mendatang → ketuk “Ubah jadwal atau batalkan” maksimal 24 jam sebelum sesi.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="android-press w-full h-11 rounded-2xl bg-[#315C49] text-white text-[13.5px] font-semibold"
        >
          Mengerti
        </button>
      </div>
    </div>
  );
}
