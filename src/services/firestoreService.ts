import { User } from 'firebase/auth';
import {
  Timestamp,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { ChatMessage, ConsultationSession, UserProfile } from '../types';
import { INITIAL_CHAT_MESSAGES, INITIAL_SESSIONS } from '../data/mockData';

function clampStr(val: string, max: number, fallback = ''): string {
  const clean = (val ?? fallback).trim();
  return clean.slice(0, max);
}

function sanitizeUserPayload(profile: UserProfile, uid: string) {
  return {
    uid,
    fullName: clampStr(profile.fullName, 120, 'Pengguna RuangTenang'),
    nickname: clampStr(profile.nickname, 60, 'Sahabat'),
    email: clampStr(profile.email, 160, 'user@email.com'),
    emailVerified: Boolean(profile.emailVerified),
    topics: (profile.topics || []).slice(0, 10).map((t) => clampStr(t, 60)).filter(Boolean),
    language: clampStr(profile.language, 60, 'Bahasa Indonesia'),
    sessionReminder: Boolean(profile.sessionReminder),
    notificationsEnabled: Boolean(profile.notificationsEnabled),
    favorites: (profile.favorites || []).slice(0, 20).map((f) => clampStr(f, 64)).filter(Boolean),
  };
}

function toSafeSessionId(id: string): string {
  const cleaned = id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return cleaned || `ses-${Date.now()}`;
}

function toSafeBookingCode(code: string): string {
  if (/^RT-[0-9]{6}-[0-9]{3}$/.test(code)) return code;
  return `RT-081026-${String(Math.floor(100 + Math.random() * 899))}`;
}

export async function ensureUserProfileAndSeed(
  firebaseUser: User,
  localFallback: UserProfile
): Promise<{
  profile: UserProfile;
  sessions: ConsultationSession[];
  messagesBySession: Record<string, ChatMessage[]>;
}> {
  const uid = firebaseUser.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let profile: UserProfile;
  let isNewUser = false;

  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const data = snap.data();
      profile = {
        fullName: String(data.fullName || localFallback.fullName),
        nickname: String(data.nickname || localFallback.nickname),
        email: String(data.email || firebaseUser.email || localFallback.email),
        emailVerified: Boolean(data.emailVerified ?? firebaseUser.emailVerified),
        topics: Array.isArray(data.topics) ? data.topics : localFallback.topics,
        language: String(data.language || localFallback.language),
        sessionReminder: Boolean(data.sessionReminder ?? true),
        notificationsEnabled: Boolean(data.notificationsEnabled ?? true),
        favorites: Array.isArray(data.favorites) ? data.favorites : [],
      };
    } else {
      isNewUser = true;
      const displayName = firebaseUser.displayName || localFallback.fullName || 'Ojay';
      const firstWord = displayName.split(' ')[0] || localFallback.nickname || 'Ojay';
      profile = {
        ...localFallback,
        fullName: displayName,
        nickname: localFallback.nickname || firstWord,
        email: firebaseUser.email || localFallback.email,
        emailVerified: firebaseUser.emailVerified,
      };
      await setDoc(userRef, {
        ...sanitizeUserPayload(profile, uid),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  // Load sessions
  const sessionsPath = `users/${uid}/sessions`;
  let sessions: ConsultationSession[] = [];
  try {
    const q = query(
      collection(db, 'users', uid, 'sessions'),
      where('userId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty && isNewUser) {
      // Seed initial showcase sessions once for brand new users
      const batch = writeBatch(db);
      for (const s of INITIAL_SESSIONS) {
        const sid = toSafeSessionId(s.id);
        const sRef = doc(db, 'users', uid, 'sessions', sid);
        const payload: Record<string, unknown> = {
          id: sid,
          userId: uid,
          bookingCode: toSafeBookingCode(s.bookingCode),
          psychologistId: clampStr(s.psychologistId, 64),
          psychologistName: clampStr(s.psychologistName, 120),
          psychologistRole: clampStr(s.psychologistRole, 120),
          avatarId: s.avatarId,
          format: s.format,
          dateLabel: clampStr(s.dateLabel, 80),
          shortDateLabel: clampStr(s.shortDateLabel, 40),
          timeLabel: clampStr(s.timeLabel, 40),
          durationMinutes: s.durationMinutes,
          price: s.price,
          serviceFee: s.serviceFee,
          totalPaid: s.totalPaid,
          paymentMethod: s.paymentMethod,
          status: s.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (s.agreedNotes) payload.agreedNotes = s.agreedNotes;
        if (typeof s.ratingGiven === 'number') payload.ratingGiven = s.ratingGiven;
        if (typeof s.feedbackText === 'string') payload.feedbackText = clampStr(s.feedbackText, 500);
        batch.set(sRef, payload);
      }
      await batch.commit();

      // Seed initial chat messages for upcoming session
      const firstSid = toSafeSessionId(INITIAL_SESSIONS[0].id);
      const msgBatch = writeBatch(db);
      for (const m of INITIAL_CHAT_MESSAGES) {
        const mid = toSafeSessionId(m.id);
        const mRef = doc(db, 'users', uid, 'sessions', firstSid, 'messages', mid);
        const mPayload: Record<string, unknown> = {
          id: mid,
          userId: uid,
          sessionId: firstSid,
          sender: m.sender,
          time: clampStr(m.time, 16),
          createdAt: serverTimestamp(),
        };
        if (m.text) mPayload.text = clampStr(m.text, 2000);
        if (m.attachment) mPayload.attachment = m.attachment;
        if (m.status) mPayload.status = m.status;
        msgBatch.set(mRef, mPayload);
      }
      await msgBatch.commit();

      sessions = INITIAL_SESSIONS;
    } else {
      const loaded = snap.docs.map((d) => {
        const data = d.data();
        const createdMs =
          data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : 0;
        return {
          createdMs,
          session: {
            id: d.id,
            bookingCode: String(data.bookingCode || 'RT-081026-042'),
            psychologistId: String(data.psychologistId || 'aulia-putri'),
            psychologistName: String(data.psychologistName || 'Aulia Putri, M.Psi.'),
            psychologistRole: String(data.psychologistRole || 'Psikolog'),
            avatarId: (data.avatarId || 'aulia') as ConsultationSession['avatarId'],
            format: (data.format || 'Video') as ConsultationSession['format'],
            dateLabel: String(data.dateLabel || ''),
            shortDateLabel: String(data.shortDateLabel || ''),
            timeLabel: String(data.timeLabel || ''),
            durationMinutes: Number(data.durationMinutes || 50),
            price: Number(data.price || 250000),
            serviceFee: Number(data.serviceFee || 5000),
            totalPaid: Number(data.totalPaid || 255000),
            paymentMethod: (data.paymentMethod || 'transfer') as ConsultationSession['paymentMethod'],
            status: (data.status || 'upcoming') as ConsultationSession['status'],
            agreedNotes: data.agreedNotes,
            ratingGiven: typeof data.ratingGiven === 'number' ? data.ratingGiven : undefined,
            feedbackText: typeof data.feedbackText === 'string' ? data.feedbackText : undefined,
          } as ConsultationSession,
        };
      });
      loaded.sort((a, b) => b.createdMs - a.createdMs);
      sessions = loaded.map((item) => item.session);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, sessionsPath);
  }

  // Load messages for the first active/upcoming session (or default)
  const messagesBySession: Record<string, ChatMessage[]> = {};
  const targetSession = sessions.find((s) => s.status === 'upcoming') || sessions[0];
  if (targetSession) {
    messagesBySession[targetSession.id] = await fetchSessionMessages(uid, targetSession.id);
  }

  return { profile, sessions, messagesBySession };
}

export async function fetchSessionMessages(
  uid: string,
  sessionId: string
): Promise<ChatMessage[]> {
  const sid = toSafeSessionId(sessionId);
  const path = `users/${uid}/sessions/${sid}/messages`;
  try {
    const q = query(
      collection(db, 'users', uid, 'sessions', sid, 'messages'),
      where('userId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    if (snap.empty) return [];
    const items = snap.docs.map((d) => {
      const data = d.data();
      const createdMs =
        data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : 0;
      return {
        createdMs,
        docId: d.id,
        msg: {
          id: d.id,
          sender: data.sender as ChatMessage['sender'],
          text: typeof data.text === 'string' ? data.text : undefined,
          attachment: data.attachment,
          time: String(data.time || ''),
          status: data.status as ChatMessage['status'],
        } as ChatMessage,
      };
    });
    items.sort((a, b) => {
      if (a.createdMs !== b.createdMs) return a.createdMs - b.createdMs;
      return a.docId.localeCompare(b.docId);
    });
    return items.map((i) => i.msg);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateUserProfileInFirestore(
  uid: string,
  patch: Partial<UserProfile>
): Promise<void> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (typeof patch.fullName === 'string') payload.fullName = clampStr(patch.fullName, 120, 'Pengguna');
  if (typeof patch.nickname === 'string') payload.nickname = clampStr(patch.nickname, 60, 'Sahabat');
  if (Array.isArray(patch.topics)) {
    payload.topics = patch.topics.slice(0, 10).map((t) => clampStr(t, 60)).filter(Boolean);
  }
  if (typeof patch.language === 'string') payload.language = clampStr(patch.language, 60, 'Bahasa Indonesia');
  if (typeof patch.sessionReminder === 'boolean') payload.sessionReminder = patch.sessionReminder;
  if (typeof patch.notificationsEnabled === 'boolean') payload.notificationsEnabled = patch.notificationsEnabled;
  if (Array.isArray(patch.favorites)) {
    payload.favorites = patch.favorites.slice(0, 20).map((f) => clampStr(f, 64)).filter(Boolean);
  }

  try {
    await updateDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createSessionInFirestore(
  uid: string,
  session: ConsultationSession
): Promise<void> {
  const sid = toSafeSessionId(session.id);
  const path = `users/${uid}/sessions/${sid}`;
  const ref = doc(db, 'users', uid, 'sessions', sid);
  const payload: Record<string, unknown> = {
    id: sid,
    userId: uid,
    bookingCode: toSafeBookingCode(session.bookingCode),
    psychologistId: clampStr(session.psychologistId, 64),
    psychologistName: clampStr(session.psychologistName, 120),
    psychologistRole: clampStr(session.psychologistRole, 120),
    avatarId: session.avatarId,
    format: session.format,
    dateLabel: clampStr(session.dateLabel, 80),
    shortDateLabel: clampStr(session.shortDateLabel, 40),
    timeLabel: clampStr(session.timeLabel, 40),
    durationMinutes: session.durationMinutes,
    price: session.price,
    serviceFee: session.serviceFee,
    totalPaid: session.totalPaid,
    paymentMethod: session.paymentMethod,
    status: session.status,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (session.agreedNotes) payload.agreedNotes = session.agreedNotes;

  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function rescheduleSessionInFirestore(
  uid: string,
  sessionId: string,
  dateLabel: string,
  shortDateLabel: string,
  timeLabel: string
): Promise<void> {
  const sid = toSafeSessionId(sessionId);
  const path = `users/${uid}/sessions/${sid}`;
  const ref = doc(db, 'users', uid, 'sessions', sid);
  try {
    await updateDoc(ref, {
      dateLabel: clampStr(dateLabel, 80),
      shortDateLabel: clampStr(shortDateLabel, 40),
      timeLabel: clampStr(timeLabel, 40),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function cancelSessionInFirestore(
  uid: string,
  sessionId: string
): Promise<void> {
  const sid = toSafeSessionId(sessionId);
  const path = `users/${uid}/sessions/${sid}`;
  const ref = doc(db, 'users', uid, 'sessions', sid);
  try {
    await updateDoc(ref, {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function completeSessionInFirestore(
  uid: string,
  sessionId: string,
  agreedNotes: NonNullable<ConsultationSession['agreedNotes']>
): Promise<void> {
  const sid = toSafeSessionId(sessionId);
  const path = `users/${uid}/sessions/${sid}`;
  const ref = doc(db, 'users', uid, 'sessions', sid);
  try {
    await updateDoc(ref, {
      status: 'completed',
      agreedNotes: {
        summary: clampStr(agreedNotes.summary, 1000),
        bullets: agreedNotes.bullets.slice(0, 10).map((b) => clampStr(b, 300)),
      },
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitSessionFeedbackInFirestore(
  uid: string,
  sessionId: string,
  ratingGiven: number,
  feedbackText: string
): Promise<void> {
  const sid = toSafeSessionId(sessionId);
  const path = `users/${uid}/sessions/${sid}`;
  const ref = doc(db, 'users', uid, 'sessions', sid);
  try {
    await updateDoc(ref, {
      ratingGiven: Math.max(1, Math.min(5, Math.round(ratingGiven))),
      feedbackText: clampStr(feedbackText, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createChatMessageInFirestore(
  uid: string,
  sessionId: string,
  message: ChatMessage
): Promise<void> {
  const sid = toSafeSessionId(sessionId);
  const mid = toSafeSessionId(message.id);
  const path = `users/${uid}/sessions/${sid}/messages/${mid}`;
  const ref = doc(db, 'users', uid, 'sessions', sid, 'messages', mid);
  const payload: Record<string, unknown> = {
    id: mid,
    userId: uid,
    sessionId: sid,
    sender: message.sender,
    time: clampStr(message.time, 16),
    createdAt: serverTimestamp(),
  };
  if (message.text) payload.text = clampStr(message.text, 2000);
  if (message.attachment) {
    payload.attachment = {
      name: clampStr(message.attachment.name, 120),
      size: clampStr(message.attachment.size, 32),
      content: clampStr(message.attachment.content, 4000),
    };
  }
  if (message.status) payload.status = message.status;

  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
