import React, { useEffect, useRef, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  AppScreen,
  BookingDraft,
  ChatMessage,
  ConsultationSession,
  Psychologist,
  UserProfile,
} from './types';
import {
  INITIAL_CHAT_MESSAGES,
  INITIAL_PSYCHOLOGISTS,
  INITIAL_SESSIONS,
  INITIAL_USER,
  SCHEDULE_DAYS,
  TIME_END_MAP,
  TIME_SLOTS,
} from './data/mockData';
import { auth, googleProvider } from './firebase';
import {
  cancelSessionInFirestore,
  completeSessionInFirestore,
  createChatMessageInFirestore,
  createSessionInFirestore,
  ensureUserProfileAndSeed,
  fetchSessionMessages,
  rescheduleSessionInFirestore,
  submitSessionFeedbackInFirestore,
  updateUserProfileInFirestore,
} from './services/firestoreService';
import { AndroidShell } from './components/AndroidShell';
import { AuthScreens } from './components/AuthScreens';
import {
  ExploreScreen,
  HomeScreen,
  PsychologistDetailScreen,
  ScheduleScreen,
} from './components/MainScreens';
import {
  CheckoutScreen,
  ConfirmationScreen,
  ConsultationsScreen,
} from './components/BookingScreens';
import {
  ChatRoomScreen,
  SessionCompleteScreen,
  VideoCallScreen,
} from './components/SessionScreens';
import { HelpCenterSheet, ProfileScreen } from './components/ProfileScreens';
import { BottomTab } from './components/BottomNav';

const STORAGE_KEY = 'ruangtenang_prototype_v1';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [history, setHistory] = useState<AppScreen[]>([]);
  const [showLogoutSheet, setShowLogoutSheet] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Firebase Auth readiness & user state
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [psychologists] = useState<Psychologist[]>(INITIAL_PSYCHOLOGISTS);
  const [selectedPsychologistId, setSelectedPsychologistId] = useState<string>('aulia-putri');
  const [sessions, setSessions] = useState<ConsultationSession[]>(INITIAL_SESSIONS);
  const [activeSessionId, setActiveSessionId] = useState<string>('ses-upcoming-1');
  const [messagesBySession, setMessagesBySession] = useState<Record<string, ChatMessage[]>>({
    'ses-upcoming-1': INITIAL_CHAT_MESSAGES,
  });

  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    psychologistId: 'aulia-putri',
    dayKey: SCHEDULE_DAYS[3].key,
    dateLabel: SCHEDULE_DAYS[3].fullLabel,
    timeSlot: TIME_SLOTS[2],
    format: 'Video',
    paymentMethod: 'transfer',
    agreedToTerms: true,
  });

  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userRef = useRef(user);
  userRef.current = user;

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  // Load local preview fallback before Firebase auth resolves
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user) setUser(parsed.user);
        if (parsed.sessions) setSessions(parsed.sessions);
        if (parsed.messagesBySession) setMessagesBySession(parsed.messagesBySession);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist local preview state when unauthenticated
  useEffect(() => {
    if (firebaseUser) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, sessions, messagesBySession })
      );
    } catch {
      // ignore storage errors
    }
  }, [user, sessions, messagesBySession, firebaseUser]);

  // Firebase Auth Gate & Firestore Hydrate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        try {
          const hydrated = await ensureUserProfileAndSeed(fbUser, userRef.current);
          setUser(hydrated.profile);
          setSessions(hydrated.sessions);
          setMessagesBySession((prev) => ({
            ...prev,
            ...hydrated.messagesBySession,
          }));
          const firstUpcoming =
            hydrated.sessions.find((s) => s.status === 'upcoming') ||
            hydrated.sessions[0];
          if (firstUpcoming) {
            setActiveSessionId(firstUpcoming.id);
          }
        } catch (err) {
          console.error('Gagal memuat data Firebase:', err);
          showToast('Gagal memuat data dari Firebase.');
        }
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user) {
        showToast('Berhasil masuk! Data tersinkron ke Firebase.');
        if (['welcome', 'login', 'register'].includes(screen)) {
          navigate('home');
        }
      }
    } catch (err) {
      console.error('Google Sign-In failed:', err);
      showToast('Gagal masuk dengan Google. Silakan coba lagi.');
    } finally {
      setAuthLoading(false);
    }
  };

  const navigate = (nextScreen: AppScreen) => {
    setShowLogoutSheet(false);
    if (nextScreen === screen) return;
    setHistory((prev) => [...prev.slice(-15), screen]);
    setScreen(nextScreen);
  };

  const goBack = () => {
    if (showLogoutSheet) {
      setShowLogoutSheet(false);
      return;
    }
    setHistory((prev) => {
      if (prev.length === 0) {
        if (screen !== 'welcome' && screen !== 'home') {
          setScreen('home');
        }
        return prev;
      }
      const next = prev[prev.length - 1];
      setScreen(next);
      return prev.slice(0, -1);
    });
  };

  const handleSelectTab = (tab: BottomTab) => {
    setShowLogoutSheet(false);
    if (tab === 'beranda') navigate('home');
    if (tab === 'konsultasi') navigate('consultations');
    if (tab === 'profil') navigate('profile');
  };

  const handleJumpToScreen = (screenId: string) => {
    if (screenId === 'logout-sheet') {
      setScreen('profile');
      setShowLogoutSheet(true);
      return;
    }
    setShowLogoutSheet(false);
    navigate(screenId as AppScreen);
  };

  const handleResetPrototype = () => {
    setUser(INITIAL_USER);
    setSessions(INITIAL_SESSIONS);
    setMessagesBySession({ 'ses-upcoming-1': INITIAL_CHAT_MESSAGES });
    setActiveSessionId('ses-upcoming-1');
    setSelectedPsychologistId('aulia-putri');
    setShowLogoutSheet(false);
    setHistory([]);
    setScreen('welcome');
    localStorage.removeItem(STORAGE_KEY);
    showToast('Prototipe dikembalikan ke kondisi awal.');
  };

  const selectedPsychologist =
    psychologists.find((p) => p.id === selectedPsychologistId) || psychologists[0];

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) || sessions[0] || INITIAL_SESSIONS[0];

  const upcomingSession = sessions.find((s) => s.status === 'upcoming');

  const activeMessages =
    messagesBySession[activeSession.id] ||
    (activeSession.id === 'ses-upcoming-1' ? INITIAL_CHAT_MESSAGES : []);

  const handleOpenChatRoom = async (ses: ConsultationSession) => {
    setActiveSessionId(ses.id);
    if (authReady && firebaseUser) {
      try {
        const msgs = await fetchSessionMessages(firebaseUser.uid, ses.id);
        if (msgs.length > 0) {
          setMessagesBySession((prev) => ({ ...prev, [ses.id]: msgs }));
        }
      } catch (err) {
        console.error('Gagal mengambil pesan sesi:', err);
      }
    }
    navigate('chat-room');
  };

  const handleUpdateUser = async (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
    if (authReady && firebaseUser) {
      try {
        await updateUserProfileInFirestore(firebaseUser.uid, patch);
        showToast('Perubahan tersimpan di Firebase.');
      } catch (err) {
        console.error('Gagal menyimpan profil ke Firebase:', err);
        showToast('Gagal menyimpan ke Firebase.');
      }
    } else {
      showToast('Tersimpan lokal • Masuk Google untuk sinkron Firebase.');
    }
  };

  const handleToggleFavorite = async (psychId: string) => {
    const exists = user.favorites.includes(psychId);
    const nextFavs = exists
      ? user.favorites.filter((id) => id !== psychId)
      : [...user.favorites, psychId];

    setUser((prev) => ({ ...prev, favorites: nextFavs }));
    if (authReady && firebaseUser) {
      try {
        await updateUserProfileInFirestore(firebaseUser.uid, { favorites: nextFavs });
        showToast(exists ? 'Dihapus dari favorit (Firebase).' : 'Disimpan ke favorit (Firebase).');
      } catch (err) {
        console.error('Gagal menyimpan favorit:', err);
      }
    } else {
      showToast(exists ? 'Dihapus dari daftar simpan.' : 'Psikolog disimpan ke favorit.');
    }
  };

  const handleConfirmPayment = async () => {
    const psych =
      psychologists.find((p) => p.id === bookingDraft.psychologistId) ||
      selectedPsychologist;
    const serviceFee = 5000;
    const dd = bookingDraft.dayKey.slice(8, 10);
    const mm = bookingDraft.dayKey.slice(5, 7);
    const code = `RT-${dd}${mm}26-${String(Math.floor(100 + Math.random() * 899))}`;

    const newSession: ConsultationSession = {
      id: `ses-${Date.now()}`,
      bookingCode: code,
      psychologistId: psych.id,
      psychologistName: psych.name,
      psychologistRole: `Psikolog • Sesi ${bookingDraft.format.toLowerCase()}, ${psych.durationMinutes} menit`,
      avatarId: psych.avatarId,
      format: bookingDraft.format,
      dateLabel: bookingDraft.dateLabel,
      shortDateLabel: bookingDraft.dateLabel.split(', ')[1]?.replace(' 2026', '') || '8 Oktober',
      timeLabel: TIME_END_MAP[bookingDraft.timeSlot] || bookingDraft.timeSlot,
      durationMinutes: psych.durationMinutes,
      price: psych.price,
      serviceFee,
      totalPaid: psych.price + serviceFee,
      paymentMethod: bookingDraft.paymentMethod,
      status: 'upcoming',
      agreedNotes: {
        summary:
          'Hari ini kita membahas tuntutan pekerjaan dan kebutuhan untuk memberi batas pada waktu istirahat.',
        bullets: [
          'Coba tulis satu kebutuhanmu di jurnal malam ini.',
          'Ambil jeda napas ringan bila terasa nyaman.',
        ],
      },
    };

    const greetingMsg: ChatMessage = {
      id: `msg-welcome-${Date.now()}`,
      sender: 'psychologist',
      text: `Halo, ${user.nickname || 'Sahabat'}. Sesi ${newSession.format.toLowerCase()} kita sudah terjadwal pada ${newSession.dateLabel}. Kamu boleh mulai menuliskan hal yang ingin dibahas di sini.`,
      time: '15.50',
    };

    setSessions((prev) => [newSession, ...prev]);
    setMessagesBySession((prev) => ({
      ...prev,
      [newSession.id]: [greetingMsg],
    }));
    setActiveSessionId(newSession.id);

    if (authReady && firebaseUser) {
      try {
        await createSessionInFirestore(firebaseUser.uid, newSession);
        await createChatMessageInFirestore(firebaseUser.uid, newSession.id, greetingMsg);
        showToast('Pemesanan tersimpan di Firebase.');
      } catch (err) {
        console.error('Gagal menyimpan pemesanan ke Firebase:', err);
        showToast('Gagal menyimpan pemesanan ke Firebase.');
      }
    }

    navigate('confirmation');
  };

  const handleSendMessage = async (
    text: string,
    attachment?: ChatMessage['attachment']
  ) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const targetSessionId = activeSession.id;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: text || undefined,
      attachment,
      time: `${hh}.${mm}`,
      status: 'Terkirim',
    };

    setMessagesBySession((prev) => ({
      ...prev,
      [targetSessionId]: [...(prev[targetSessionId] || activeMessages), newMsg],
    }));

    if (authReady && firebaseUser) {
      try {
        await createChatMessageInFirestore(firebaseUser.uid, targetSessionId, newMsg);
      } catch (err) {
        console.error('Gagal menyimpan pesan:', err);
      }
    }

    if (text) {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
      replyTimerRef.current = setTimeout(async () => {
        const reply: ChatMessage = {
          id: `msg-reply-${Date.now()}`,
          sender: 'psychologist',
          text: 'Saya mendengarkan, terima kasih sudah menyampaikannya. Mari kita bahas perlahan bersama saat sesi.',
          time: `${hh}.${mm}`,
        };
        setMessagesBySession((prev) => ({
          ...prev,
          [targetSessionId]: [...(prev[targetSessionId] || []), reply],
        }));
        if (authReady && firebaseUser) {
          try {
            await createChatMessageInFirestore(firebaseUser.uid, targetSessionId, reply);
          } catch (err) {
            console.error('Gagal menyimpan balasan pesan:', err);
          }
        }
      }, 900);
    }
  };

  const handleEndVideoCall = async () => {
    const notes = activeSession.agreedNotes || {
      summary:
        'Hari ini kita membahas tuntutan pekerjaan dan kebutuhan untuk memberi batas pada waktu istirahat.',
      bullets: [
        'Coba tulis satu kebutuhanmu di jurnal malam ini.',
        'Ambil jeda napas ringan bila terasa nyaman.',
      ],
    };

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id ? { ...s, status: 'completed', agreedNotes: notes } : s
      )
    );

    if (authReady && firebaseUser && activeSession.status === 'upcoming') {
      try {
        await completeSessionInFirestore(firebaseUser.uid, activeSession.id, notes);
      } catch (err) {
        console.error('Gagal menandai sesi selesai di Firebase:', err);
      }
    }

    navigate('session-complete');
  };

  const handleSubmitFeedback = async (
    sessionId: string,
    rating: number,
    feedbackText: string
  ) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId ? { ...s, ratingGiven: rating, feedbackText } : s
      )
    );

    if (authReady && firebaseUser) {
      try {
        await submitSessionFeedbackInFirestore(
          firebaseUser.uid,
          sessionId,
          rating,
          feedbackText
        );
        showToast('Penilaian tersimpan di Firebase.');
      } catch (err) {
        console.error('Gagal menyimpan penilaian ke Firebase:', err);
        showToast('Gagal menyimpan penilaian ke Firebase.');
      }
    } else {
      showToast('Terima kasih! Penilaianmu disimpan secara lokal.');
    }
  };

  const handleRescheduleSession = async (
    sessionId: string,
    newDateLabel: string,
    newShortDateLabel: string,
    newTimeLabel: string
  ) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              dateLabel: newDateLabel,
              shortDateLabel: newShortDateLabel,
              timeLabel: newTimeLabel,
            }
          : s
      )
    );

    if (authReady && firebaseUser) {
      try {
        await rescheduleSessionInFirestore(
          firebaseUser.uid,
          sessionId,
          newDateLabel,
          newShortDateLabel,
          newTimeLabel
        );
        showToast('Jadwal baru tersimpan di Firebase.');
      } catch (err) {
        console.error('Gagal mengubah jadwal di Firebase:', err);
      }
    } else {
      showToast('Jadwal sesi berhasil diperbarui.');
    }
  };

  const handleCancelSession = async (sessionId: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: 'cancelled' } : s))
    );

    if (authReady && firebaseUser) {
      try {
        await cancelSessionInFirestore(firebaseUser.uid, sessionId);
        showToast('Pembatalan sesi disimpan di Firebase.');
      } catch (err) {
        console.error('Gagal membatalkan sesi di Firebase:', err);
      }
    } else {
      showToast('Sesi konsultasi dibatalkan.');
    }
  };

  const handleLogout = async () => {
    setShowLogoutSheet(false);
    setHistory([]);
    if (firebaseUser) {
      try {
        await signOut(auth);
      } catch (err) {
        console.error('Sign out error:', err);
      }
    }
    setScreen('login');
    showToast('Kamu telah keluar dari RuangTenang.');
  };

  return (
    <AndroidShell
      currentScreen={screen}
      showLogoutSheet={showLogoutSheet}
      canGoBack={history.length > 0 || showLogoutSheet}
      firebaseEmail={firebaseUser?.email || null}
      authLoading={authLoading}
      onGoogleSignIn={handleGoogleSignIn}
      onAndroidBack={goBack}
      onAndroidHome={() => {
        if (['welcome', 'login', 'register', 'recover', 'verify', 'onboarding'].includes(screen)) {
          navigate('welcome');
        } else {
          navigate('home');
        }
      }}
      onJumpToScreen={handleJumpToScreen}
      onResetPrototype={handleResetPrototype}
      toastMessage={toastMessage}
    >
      {(screen === 'welcome' ||
        screen === 'login' ||
        screen === 'register' ||
        screen === 'recover' ||
        screen === 'verify' ||
        screen === 'onboarding') && (
        <AuthScreens
          screen={screen}
          user={user}
          authLoading={authLoading}
          onGoogleSignIn={handleGoogleSignIn}
          onUpdateUser={handleUpdateUser}
          onNavigate={navigate}
          onBack={goBack}
          onShowToast={showToast}
          onOpenHelp={() => setHelpOpen(true)}
        />
      )}

      {screen === 'home' && (
        <HomeScreen
          user={user}
          upcomingSession={upcomingSession}
          onNavigate={navigate}
          onSelectTab={handleSelectTab}
          onOpenSession={handleOpenChatRoom}
          onOpenHelp={() => setHelpOpen(true)}
          onShowToast={showToast}
        />
      )}

      {screen === 'explore' && (
        <ExploreScreen
          psychologists={psychologists}
          onSelectPsychologist={(psych) => {
            setSelectedPsychologistId(psych.id);
            setBookingDraft((prev) => ({
              ...prev,
              psychologistId: psych.id,
              format: psych.formats.includes(prev.format) ? prev.format : psych.formats[0],
            }));
            navigate('psychologist-detail');
          }}
          onSelectTab={handleSelectTab}
          onShowToast={showToast}
        />
      )}

      {screen === 'psychologist-detail' && (
        <PsychologistDetailScreen
          psychologist={selectedPsychologist}
          isFavorite={user.favorites.includes(selectedPsychologist.id)}
          onToggleFavorite={handleToggleFavorite}
          onBack={goBack}
          onChooseSchedule={(psych) => {
            setBookingDraft((prev) => ({
              ...prev,
              psychologistId: psych.id,
              format: psych.formats.includes(prev.format) ? prev.format : psych.formats[0],
            }));
            navigate('schedule');
          }}
        />
      )}

      {screen === 'schedule' && (
        <ScheduleScreen
          psychologist={selectedPsychologist}
          draft={bookingDraft}
          onUpdateDraft={(patch) => setBookingDraft((prev) => ({ ...prev, ...patch }))}
          onBack={goBack}
          onContinueToCheckout={() => navigate('checkout')}
          onMoreClick={() => setHelpOpen(true)}
        />
      )}

      {screen === 'checkout' && (
        <CheckoutScreen
          psychologist={selectedPsychologist}
          draft={bookingDraft}
          onUpdateDraft={(patch) => setBookingDraft((prev) => ({ ...prev, ...patch }))}
          onBack={goBack}
          onConfirmPayment={handleConfirmPayment}
          onShowToast={showToast}
        />
      )}

      {screen === 'confirmation' && (
        <ConfirmationScreen
          session={activeSession}
          onBack={goBack}
          onViewConsultations={() => navigate('consultations')}
          onGoHome={() => navigate('home')}
          onShowToast={showToast}
        />
      )}

      {screen === 'consultations' && (
        <ConsultationsScreen
          sessions={sessions}
          onSelectTab={handleSelectTab}
          onOpenChatRoom={handleOpenChatRoom}
          onOpenSummary={(ses) => {
            setActiveSessionId(ses.id);
            navigate('session-complete');
          }}
          onExploreNew={() => navigate('explore')}
          onRescheduleSession={handleRescheduleSession}
          onCancelSession={handleCancelSession}
          onOpenHelp={() => setHelpOpen(true)}
        />
      )}

      {screen === 'chat-room' && (
        <ChatRoomScreen
          session={activeSession}
          messages={activeMessages}
          onSendMessage={handleSendMessage}
          onBack={goBack}
          onStartVideoCall={() => navigate('video-call')}
          onShowToast={showToast}
        />
      )}

      {screen === 'video-call' && (
        <VideoCallScreen
          session={activeSession}
          onBackToChat={() => navigate('chat-room')}
          onEndCall={handleEndVideoCall}
        />
      )}

      {screen === 'session-complete' && (
        <SessionCompleteScreen
          session={activeSession}
          onBack={goBack}
          onSubmitFeedback={handleSubmitFeedback}
          onScheduleNext={() => {
            setSelectedPsychologistId(activeSession.psychologistId);
            setBookingDraft((prev) => ({
              ...prev,
              psychologistId: activeSession.psychologistId,
            }));
            navigate('schedule');
          }}
          onShowToast={showToast}
        />
      )}

      {screen === 'profile' && (
        <ProfileScreen
          user={user}
          firebaseConnected={Boolean(firebaseUser)}
          authLoading={authLoading}
          onGoogleSignIn={handleGoogleSignIn}
          showLogoutSheet={showLogoutSheet}
          onSetShowLogoutSheet={setShowLogoutSheet}
          onUpdateUser={handleUpdateUser}
          onBack={goBack}
          onSelectTab={handleSelectTab}
          onConfirmLogout={handleLogout}
          onOpenHelp={() => setHelpOpen(true)}
          onShowToast={showToast}
        />
      )}

      <HelpCenterSheet open={helpOpen} onClose={() => setHelpOpen(false)} />
    </AndroidShell>
  );
}
