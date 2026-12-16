'use client';

import { useApp } from '@/context/AppContext';
import { addDays, formatDisplayDate, toDateString, todayString } from '@/utils/date';
import { getSubjectName } from '@/utils/tasks';

const Icons = {
  chart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  ),
  calendar: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  week: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  trophy: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
      <path d="M4 22h16"></path>
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
    </svg>
  ),
  check: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  empty: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  ),
};

function percent(part: number, total: number): number {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

export default function ProgressPage() {
  const { getProgressStats, tasks, subjects } = useApp();
  const stats = getProgressStats();

  const today = todayString();
  const weekStart = toDateString(addDays(new Date(), -6));

  const todayTasks = tasks.filter(t => t.date === today);
  const todayCompleted = todayTasks.filter(t => t.status === 'done').length;
  const todayPercentage = percent(todayCompleted, todayTasks.length);

  const weekTasks = tasks.filter(t => t.date >= weekStart && t.date <= today);
  const weekCompleted = weekTasks.filter(t => t.status === 'done').length;
  const weekPercentage = percent(weekCompleted, weekTasks.length);

  const dueTasks = tasks.filter(t => t.date <= today);
  const dueCompleted = dueTasks.filter(t => t.status === 'done').length;
  const duePercentage = percent(dueCompleted, dueTasks.length);

  const getMotivation = () => {
    if (dueTasks.length === 0) return 'Add subjects and generate a study plan to begin.';
    if (duePercentage >= 80) return 'Excellent progress — keep up the great work.';
    if (duePercentage >= 50) return 'Good progress — stay focused and keep going.';
    if (duePercentage > 0) return 'Keep going — every completed task brings you closer.';
    return 'Ready to start? Complete your first task today.';
  };

  const recentCompletions = tasks
    .filter(t => t.status === 'done' && t.completedAt)
    .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
    .slice(0, 5);

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Progress analytics</h1>
          <p className="page-subtitle">{getMotivation()}</p>
        </div>
      </div>

      <div className="row g-4 mb-4" data-tour="progress-stats">
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon">{Icons.chart}</div>
            <div className="stat-value">{stats.percentage}%</div>
            <p className="stat-label">Plan completed</p>
            <div className="progress mt-2">
              <div className="progress-bar" style={{ width: `${stats.percentage}%` }}></div>
            </div>
            <p className="stat-sublabel">
              {stats.completedTasks} of {stats.totalTasks} tasks
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon">{Icons.calendar}</div>
            <div className="stat-value">{todayPercentage}%</div>
            <p className="stat-label">Today&apos;s progress</p>
            <div className="progress mt-2">
              <div className="progress-bar" style={{ width: `${todayPercentage}%` }}></div>
            </div>
            <p className="stat-sublabel">
              {todayCompleted} of {todayTasks.length} tasks
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon">{Icons.week}</div>
            <div className="stat-value">{weekPercentage}%</div>
            <p className="stat-label">This week</p>
            <div className="progress mt-2">
              <div className="progress-bar" style={{ width: `${weekPercentage}%` }}></div>
            </div>
            <p className="stat-sublabel">
              {weekCompleted} of {weekTasks.length} tasks
            </p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <section className="content-card" data-tour="progress-chart">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span className="icon-muted">{Icons.chart}</span>
                Last 7 days
              </span>
            </div>
            <div className="card-body">
              {stats.dailyStats.every(d => d.total === 0) ? (
                <div className="empty-state">
                  <div className="empty-icon">{Icons.empty}</div>
                  <h3>No data available yet</h3>
                  <p>Complete tasks to see your progress here.</p>
                </div>
              ) : (
                <div className="day-bars">
                  {stats.dailyStats.map(day => {
                    const percentage = percent(day.completed, day.total);
                    const isToday = day.date === today;
                    return (
                      <div key={day.date} className={`day-bar-row ${isToday ? 'today' : ''}`}>
                        <span className="day-bar-label">{formatDisplayDate(day.date)}</span>
                        <div
                          className="progress day-bar-track"
                          role="progressbar"
                          aria-label={`${formatDisplayDate(day.date)} progress`}
                          aria-valuenow={percentage}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
                        </div>
                        <span className="day-bar-count">
                          {day.completed} of {day.total}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="col-lg-4">
          <section className="content-card">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span className="icon-muted">{Icons.trophy}</span>
                Recent completions
              </span>
            </div>
            <div className="card-body">
              {recentCompletions.length === 0 ? (
                <p className="completion-meta mb-0">No completed tasks yet</p>
              ) : (
                <div className="completion-list">
                  {recentCompletions.map(task => (
                    <div key={task.id} className="completion-row">
                      <div>
                        <div className="completion-title">{task.title}</div>
                        <div className="completion-meta">{getSubjectName(task, subjects)}</div>
                      </div>
                      <div className="text-end">
                        <span className="completion-check" aria-label="Done">
                          {Icons.check}
                        </span>
                        <div className="completion-meta">{formatTime(task.completedAt!)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
