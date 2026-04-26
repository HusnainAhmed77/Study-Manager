'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Subject, StudyTask, ProgressStats } from '@/types';

interface AppContextType {
  subjects: Subject[];
  tasks: StudyTask[];
  addSubject: (subject: Omit<Subject, 'id' | 'createdAt'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  addTask: (task: Omit<StudyTask, 'id' | 'createdAt' | 'status'>) => void;
  updateTask: (id: string, task: Partial<StudyTask>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: StudyTask['status']) => void;
  generateStudyPlan: () => void;
  getTodayTasks: () => StudyTask[];
  getProgressStats: () => ProgressStats;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [tasks, setTasks] = useState<StudyTask[]>([]);

  useEffect(() => {
    const savedSubjects = localStorage.getItem('study-manager-subjects');
    const savedTasks = localStorage.getItem('study-manager-tasks');
    if (savedSubjects) setSubjects(JSON.parse(savedSubjects));
    if (savedTasks) setTasks(JSON.parse(savedTasks));
  }, []);

  useEffect(() => {
    localStorage.setItem('study-manager-subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('study-manager-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addSubject = (subject: Omit<Subject, 'id' | 'createdAt'>) => {
    const newSubject: Subject = {
      ...subject,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setSubjects([...subjects, newSubject]);
  };

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
    setTasks(tasks.filter(t => t.subjectId !== id));
  };

  const addTask = (task: Omit<StudyTask, 'id' | 'createdAt' | 'status'>) => {
    const newTask: StudyTask = {
      ...task,
      id: Date.now().toString(),
      status: 'todo',
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, updates: Partial<StudyTask>) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const updated = { ...t, ...updates };
        if (updates.status === 'done' && !t.completedAt) {
          updated.completedAt = new Date().toISOString();
        }
        return updated;
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const moveTask = (id: string, status: StudyTask['status']) => {
    updateTask(id, { status });
  };

  const generateStudyPlan = () => {
    const today = new Date();
    const newTasks: StudyTask[] = [];

    subjects.forEach(subject => {
      const examDate = new Date(subject.examDate);
      const daysUntilExam = Math.max(1, Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
      
      const existingTasks = tasks.filter(t => t.subjectId === subject.id);
      const existingDates = new Set(existingTasks.map(t => t.date));

      const baseTasksPerDay = 1;
      const maxTasksPerDay = Math.min(baseTasksPerDay, 1);

      for (let i = 0; i < daysUntilExam; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];

        if (!existingDates.has(dateStr)) {
          for (let j = 0; j < maxTasksPerDay; j++) {
            newTasks.push({
              id: `${Date.now()}-${subject.id}-${i}-${j}`,
              subjectId: subject.id,
              subjectName: subject.name,
              title: `Study ${subject.name}`,
              description: `Review materials for ${subject.name}`,
              date: dateStr,
              status: 'todo',
              createdAt: new Date().toISOString(),
            });
          }
        }
      }
    });

    setTasks([...tasks, ...newTasks]);
  };

  const getTodayTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    return tasks.filter(t => t.date === today);
  };

  const getProgressStats = (): ProgressStats => {
    const today = new Date().toISOString().split('T')[0];
    const todayTasks = tasks.filter(t => t.date === today);

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekTasks = tasks.filter(t => new Date(t.date) >= weekAgo);

    const dailyStats: ProgressStats['dailyStats'] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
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

  return (
    <AppContext.Provider value={{
      subjects,
      tasks,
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
    }}>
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
