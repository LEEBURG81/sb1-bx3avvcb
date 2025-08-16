export interface Habit {
  id: string;
  name: string;
  category: string;
  streak: number;
  completedDates: string[];
  color: string;
  tasks?: HabitTask[];
}

export interface HabitTask {
  id: string;
  text: string;
  completed: boolean;
  completedDate?: string;
}

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  mood: number;
  tags: string[];
  habitId?: string;
  habitReflection?: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  why: string;
  timeframe: '3month' | '1year' | '5year' | 'life';
  progress: number;
  completed: boolean;
  createdAt: string;
  linkedHabitId?: string;
}

export interface Reminder {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  notificationEnabled?: boolean;
}

export interface Mantra {
  id: string;
  text: string;
  category: string;
  createdAt: string;
  isFavorite: boolean;
}

export interface Scripture {
  id: string;
  verse: string;
  reference: string;
  category: string;
  personalNote: string;
  isFavorite: boolean;
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  allDay: boolean;
  reminder: boolean;
  reminderMinutes: number;
  category: string;
  createdAt: string;
}