
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface StudySession {
  id: string;
  title: string;
  originalText: string;
  summary: string;
  simpleExplanation: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  timestamp: number;
  archived?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export enum AppRoute {
  LANDING = '/',
  AUTH = '/auth',
  DASHBOARD = '/dashboard',
  STUDY = '/study',
  SESSION = '/session/:id'
}
