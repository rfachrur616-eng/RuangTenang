export type AppScreen =
  | 'welcome'
  | 'login'
  | 'register'
  | 'recover'
  | 'verify'
  | 'onboarding'
  | 'home'
  | 'explore'
  | 'psychologist-detail'
  | 'schedule'
  | 'checkout'
  | 'confirmation'
  | 'consultations'
  | 'chat-room'
  | 'video-call'
  | 'session-complete'
  | 'profile';

export type ConsultationFormat = 'Chat' | 'Audio' | 'Video';

export type PaymentMethod = 'transfer' | 'ewallet';

export interface PsychologistReview {
  id: string;
  rating: string;
  author: string;
  date: string;
  quote: string;
}

export interface Psychologist {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  rating: string;
  reviewCount: number;
  languages: string[];
  topics: string[];
  shortTopics: string;
  price: number;
  durationMinutes: number;
  availabilityBadge: string;
  availableDays: string[]; // e.g., ['Kam 8', 'Jum 9']
  formats: ConsultationFormat[];
  about: string;
  qualification: string;
  approach: string;
  review: PsychologistReview;
  avatarId: 'aulia' | 'bima' | 'clarissa';
}

export interface ConsultationSession {
  id: string;
  bookingCode: string;
  psychologistId: string;
  psychologistName: string;
  psychologistRole: string;
  avatarId: 'aulia' | 'bima' | 'clarissa';
  format: ConsultationFormat;
  dateLabel: string;
  shortDateLabel: string;
  timeLabel: string;
  durationMinutes: number;
  price: number;
  serviceFee: number;
  totalPaid: number;
  paymentMethod: PaymentMethod;
  status: 'upcoming' | 'completed' | 'cancelled';
  agreedNotes?: {
    summary: string;
    bullets: string[];
  };
  ratingGiven?: number;
  feedbackText?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'psychologist' | 'user';
  text?: string;
  attachment?: {
    name: string;
    size: string;
    content: string;
  };
  time: string;
  status?: 'Terkirim' | 'Dibaca';
}

export interface UserProfile {
  fullName: string;
  nickname: string;
  email: string;
  emailVerified: boolean;
  topics: string[];
  language: string;
  sessionReminder: boolean;
  notificationsEnabled: boolean;
  favorites: string[];
}

export interface BookingDraft {
  psychologistId: string;
  dayKey: string;
  dateLabel: string;
  timeSlot: string;
  format: ConsultationFormat;
  paymentMethod: PaymentMethod;
  agreedToTerms: boolean;
}
