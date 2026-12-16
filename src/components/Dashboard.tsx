'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { StudyTask } from '@/types';
import { daysUntil, formatDisplayDate, todayString } from '@/utils/date';
import { getSubjectName } from '@/utils/tasks';
import StudyMeterCard from '@/components/StudyMeterCard';

const Icons = {
  check: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  calendar: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  clock: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  lightning: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
  book: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  ),
  tasks: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 11l3 3L22 4"></path>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </svg>
  ),
};

interface TaskRowProps {
  task: StudyTask;
  subjectName: string;
  showDate?: boolean;
  onToggle: () => void;
}

function TaskRow({ task, subjectName, showDate, onToggle }: TaskRowProps) {
  const done = task.status === 'done';
  return (
    <li className="task-row">
      <button
        type="button"
        className={`task-check ${done ? 'done' : ''}`}
        onClick={onToggle}
        aria-label={`${done ? 'Mark as not done' : 'Mark as done'}: ${task.title}`}
        aria-pressed={done}
      >
        <span className="task-check-inner">{done && Icons.check}</span>
      </button>
      <div className="task-row-text">
        <div className={`task-row-title ${done ? 'done' : ''}`}>{task.title}</div>
        <div className="task-row-meta">
          {subjectName}
          {showDate ? ` · ${formatDisplayDate(task.date)}` : ''}
        </div>
      </div>
      {task.status === 'in-progress' && <span className="badge-soft badge-soft-neutral">In progress</span>}
    </li>
  );
}

export default function Dashboard() {
  const { subjects, tasks, generateStudyPlan, updateTask } = useApp();
  const [planMessage, setPlanMessage] = useState('');

  const today = todayString();
  const todayTasks = tasks.filter(t => t.date === today);
  const overdueTasks = tasks
    .filter(t => t.date < today && t.status !== 'done')
    .sort((a, b) => a.date.localeCompare(b.date));
  const dueTasks = tasks.filter(t => t.date <= today);
  const remaining = dueTasks.filter(t => t.status !== 'done').length;

  const upcomingExams = [...subjects]
    .filter(s => s.examDate >= today)
    .sort((a, b) => a.examDate.localeCompare(b.examDate));
  const nextExam = upcomingExams[0];

  const summaryParts: string[] = [`${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`];
  if (nextExam) {
    const days = daysUntil(nextExam.examDate);
    const when = days === 0 ? 'today' : days === 1 ? 'tomorrow' : `in ${days} days`;
    summaryParts.push(`Next exam: ${nextExam.name} ${when}`);
  }

  const subtitle =
    subjects.length === 0
      ? 'Add your first exam to get started.'
      : summaryParts.join(' · ');

  const handleGenerate = () => {
    const added = generateStudyPlan();
    setPlanMessage(
      added > 0
        ? `${added} ${added === 1 ? 'task' : 'tasks'} added.`
        : 'Your plan is already up to date.'
    );
  };

  const toggleTask = (task: StudyTask) => {
    updateTask(task.id, { status: task.status === 'done' ? 'todo' : 'done' });
  };

  const headerDate = formatDisplayDate(today).replace(',', '');

  return (
    <div className="page-container">
      <div className="page-header" data-tour="dashboard-header">
        <div>
          <h1 className="page-title">Today, {headerDate}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
        {subjects.length > 0 && (
          <button type="button" className="btn btn-primary" onClick={handleGenerate} data-tour="generate-plan">
            {Icons.lightning}
            Generate plan
          </button>
        )}
      </div>

      {planMessage && (
        <p className="notice" role="status">
          {planMessage}
        </p>
      )}

      <div className="row g-4">
        <div className="col-lg-7">
          <section className="content-card" data-tour="today-tasks">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span className="icon-muted">{Icons.clock}</span>
                Today&apos;s tasks
              </span>
              {todayTasks.length > 0 && (
                <span className="card-meta">
                  {todayTasks.filter(t => t.status === 'done').length} of {todayTasks.length}
                </span>
              )}
            </div>
            <div className="card-body">
              {subjects.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">{Icons.book}</div>
                  <h3>Add your first exam</h3>
                  <p>Add a subject and its exam date to start planning.</p>
                  <div className="empty-actions">
                    <Link href="/exams" className="btn btn-primary">
                      Add subject
                    </Link>
                  </div>
                </div>
              ) : todayTasks.length === 0 && overdueTasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">{Icons.tasks}</div>
                  <h3>Nothing planned for today</h3>
                  <p>Generate a plan from your exam dates, or add a task yourself.</p>
                  <div className="empty-actions">
                    <button type="button" className="btn btn-primary" onClick={handleGenerate}>
                      Generate plan
                    </button>
                    <Link href="/tasks" className="btn btn-outline-secondary">
                      Add task
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {todayTasks.length > 0 && (
                    <ul className="task-list">
                      {todayTasks.map(task => (
                        <TaskRow
                          key={task.id}
                          task={task}
                          subjectName={getSubjectName(task, subjects)}
                          onToggle={() => toggleTask(task)}
                        />
                      ))}
                    </ul>
                  )}
                  {overdueTasks.length > 0 && (
                    <div className="overdue-group">
                      <h3 className="subheading">Overdue</h3>
                      <ul className="task-list">
                        {overdueTasks.map(task => (
                          <TaskRow
                            key={task.id}
                            task={task}
                            subjectName={getSubjectName(task, subjects)}
                            showDate
                            onToggle={() => toggleTask(task)}
                          />
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          </section>
        </div>

        <div className="col-lg-5">
          <StudyMeterCard />
          <section className="content-card" data-tour="upcoming-exams">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span className="icon-muted">{Icons.calendar}</span>
                Upcoming exams
              </span>
              <Link href="/exams" className="card-link">
                View all
              </Link>
            </div>
            <div className="card-body">
              {upcomingExams.length === 0 ? (
                <div className="empty-state">
                  <h3>No upcoming exams</h3>
                  <p>Add subjects with future exam dates to see them here.</p>
                </div>
              ) : (
                <ul className="exam-list">
                  {upcomingExams.map(subject => {
                    const days = daysUntil(subject.examDate);
                    return (
                      <li key={subject.id} className="exam-row">
                        <div>
                          <div className="exam-name">{subject.name}</div>
                          <div className="exam-date">{formatDisplayDate(subject.examDate)}</div>
                        </div>
                        <span
                          className={`badge-soft ${
                            days <= 3
                              ? 'badge-soft-danger'
                              : days <= 7
                                ? 'badge-soft-warning'
                                : 'badge-soft-neutral'
                          }`}
                        >
                          {days === 0 ? 'Today' : days === 1 ? '1 day' : `${days} days`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
