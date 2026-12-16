'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Subject, StudyTask, ProgressStats } from '@/types';
import { addDays, daysUntil, parseDate, toDateString, todayString } from '@/utils/date';

export interface ExportData {
  subjects: Subject[];
  tasks: StudyTask[];
}

interface AppContextType {
  subjects: Subject[];
  tasks: StudyTask[];
  loaded: boolean;
  addSubject: (subject: Omit<Subject, 'id' | 'createdAt'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  addTask: (task: Omit<StudyTask, 'id' | 'createdAt' | 'status'>) => void;
  updateTask: (id: string, task: Partial<StudyTask>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: StudyTask['status']) => void;
  generateStudyPlan: () => number;
  getTodayTasks: () => StudyTask[];
  getProgressStats: () => ProgressStats;
  exportData: () => ExportData;
  importData: (data: unknown) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function isValidSubject(value: unknown): value is Subject {
  if (!value || typeof value !== 'object') return false;
  const s = value as Record<string, unknown>;
  return (
    typeof s.id === 'string' &&
    typeof s.name === 'string' &&
    typeof s.examDate === 'string' &&
    typeof s.priority === 'string' &&
    typeof s.createdAt === 'string'
  );
}

function isValidTask(value: unknown): value is StudyTask {
  if (!value || typeof value !== 'object') return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === 'string' &&
    typeof t.subjectId === 'string' &&
    typeof t.title === 'string' &&
    typeof t.date === 'string' &&
    typeof t.status === 'string'
  );
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedSubjects = localStorage.getItem('study-manager-subjects');
      const savedTasks = localStorage.getItem('study-manager-tasks');
      if (savedSubjects) {
        const parsed = JSON.parse(savedSubjects);
        // Reading saved data once on mount is the intended sync step.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (Array.isArray(parsed)) setSubjects(parsed.filter(isValidSubject));
      }
      if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        if (Array.isArray(parsed)) setTasks(parsed.filter(isValidTask));
      }
    } catch {
      // Ignore unreadable saved data and start empty.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem('study-manager-subjects', JSON.stringify(subjects));
  }, [subjects, loaded]);

  useEffect(() => {
    if (loaded) localStorage.setItem('study-manager-tasks', JSON.stringify(tasks));
  }, [tasks, loaded]);

  const addSubject = (subject: Omit<Subject, 'id' | 'createdAt'>) => {
    const newSubject: Subject = {
      ...subject,
      id: newId(),
      createdAt: new Date().toISOString(),
    };
    setSubjects(prev => [...prev, newSubject]);
  };

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(prev => prev.map(s => (s.id === id ? { ...s, ...updates } : s)));
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    setTasks(prev => prev.filter(t => t.subjectId !== id));
  };

  const addTask = (task: Omit<StudyTask, 'id' | 'createdAt' | 'status'>) => {
    const newTask: StudyTask = {
      ...task,
      id: newId(),
      status: 'todo',
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<StudyTask>) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const updated = { ...t, ...updates };
        if (updates.status === 'done') {
          if (!updated.completedAt) updated.completedAt = new Date().toISOString();
        } else if (updates.status) {
          delete updated.completedAt;
        }
        return updated;
      })
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const moveTask = (id: string, status: StudyTask['status']) => {
    updateTask(id, { status });
  };

  const generateStudyPlan = (): number => {
    const today = parseDate(todayString());
    const newTasks: StudyTask[] = [];
    const existing = new Set(tasks.map(t => `${t.subjectId}|${t.date}`));

    subjects.forEach(subject => {
      const diff = daysUntil(subject.examDate);
      if (diff < 0) return;
      for (let i = 0; i <= diff; i++) {
        const dateStr = toDateString(addDays(today, i));
        const key = `${subject.id}|${dateStr}`;
        if (existing.has(key)) continue;
        existing.add(key);
        newTasks.push({
          id: newId(),
          subjectId: subject.id,
          subjectName: subject.name,
          title: `Study ${subject.name}`,
          description: `Review materials for ${subject.name}`,
          date: dateStr,
          status: 'todo',
          createdAt: new Date().toISOString(),
        });
      }
    });

    if (newTasks.length > 0) setTasks(prev => [...prev, ...newTasks]);
    return newTasks.length;
  };

  const getTodayTasks = () => {
    const today = todayString();
    return tasks.filter(t => t.date === today);
  };

  const getProgressStats = (): ProgressStats => {
    const dailyStats: ProgressStats['dailyStats'] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const dateStr = toDateString(addDays(now, -i));
      const dayTasks = tasks.filter(t => t.date === dateStr);
      dailyStats.push({
        date: dateStr,
        completed: dayTasks.filter(t => t.status === 'done').length,
        total: dayTasks.length,
      });
    }

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;

    return {
      totalTasks,
      completedTasks,
      percentage: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      dailyStats,
    };
  };

  const exportData = (): ExportData => ({ subjects, tasks });

  const importData = (data: unknown): boolean => {
    if (!data || typeof data !== 'object') return false;
    const d = data as { subjects?: unknown; tasks?: unknown };
    if (!Array.isArray(d.subjects) || !Array.isArray(d.tasks)) return false;
    if (!d.subjects.every(isValidSubject) || !d.tasks.every(isValidTask)) return false;
    setSubjects(d.subjects);
    setTasks(d.tasks);
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        subjects,
        tasks,
        loaded,
        addSubject,
        updateSubject,
        deleteSubject,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        generateStudyPlan,
        getTodayTasks,
        getProgressStats,
        exportData,
        importData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
