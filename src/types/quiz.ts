export type Language = 'en' | 'vi';

export type StudyMode = 'practice' | 'exam' | 'review-wrong' | 'bookmarked';

export interface OptionItem {
  id: string; // original key 'A' | 'B' | 'C' | 'D'
  textEn: string;
  textVi: string;
}

export interface CommentItem {
  id: string;
  author: string;
  avatarInitials: string;
  avatarColor: string;
  role?: string;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe?: boolean;
}

export interface Question {
  id: string;
  number: number; // 1..30
  type: 'single' | 'multi';
  promptEn: string;
  promptVi: string;
  options: OptionItem[];
  correctIds: string[]; // e.g. ['B'] or ['A', 'C']
  aiSuggestedIds: string[];
  aiExplanationShortEn: string;
  aiExplanationShortVi: string;
  aiExplanationDetailEn: string;
  aiExplanationDetailVi: string;
  pollVotes: Record<string, number>; // keyed by original option id ('A','B','C','D')
  comments: CommentItem[];
}

export interface Deck {
  id: string;
  subjectId: string;
  title: string;
  semester: string;
  totalQuestions: number;
  durationMinutes: number;
  completedCount: number;
  lastScore?: number;
  questions: Question[];
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  description: string;
  semester: string;
  accentColor: string;
  decks: Deck[];
}

export interface QuizSettings {
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface ExamResult {
  deckId: string;
  deckTitle: string;
  subjectCode: string;
  mode: StudyMode;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  scoreTenScale: number;
  elapsedSeconds: number;
  wrongQuestionIds: string[];
  answersSnapshot: Record<string, string[]>;
}

