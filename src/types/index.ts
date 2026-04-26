export interface Subject {
  id: string;
  name: string;
  examDate: string;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
}

export interface StudyTask {
  id: string;
  subjectId: string;
  subjectName: string;
  title: string;
  description: string;
  date: string;
  status: 'todo' | 'in-progress' | 'done';
  createdAt: string;
  completedAt?: string;
}

export interface DailyPlan {
  date: string;
  tasks: StudyTask[];
}

export interface ProgressStats {
  totalTasks: number;
  completedTasks: number;
  percentage: number;
  dailyStats: {
    date: string;
    completed: number;
    total: number;
  }[];
}

export interface MoodOption {
  id: string;
  label: string;
  description: string;
  genres: string[];
}

export const MOOD_OPTIONS: MoodOption[] = [
  { id: 'focused', label: 'Focused', description: 'Ready to concentrate', genres: ['Dragon Ball GT', 'My Hero Academia', 'Haikyuu'] },
  { id: 'stressed', label: 'Stressed', description: 'Need calm music', genres: ['Demon Slayer', 'Your Name', 'Piano'] },
  { id: 'tired', label: 'Tired', description: 'Need some energy', genres: ['Spy x Family', 'One Piece Film Red', 'Oshi no Ko'] },
  { id: 'motivated', label: 'Motivated', description: 'Feeling great', genres: ['BTS', 'BLACKPINK', 'K-Pop'] },
];
