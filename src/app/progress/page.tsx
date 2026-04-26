'use client';

import { useApp } from '@/context/AppContext';

const Icons = {
  chart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  ),
  calendar: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  week: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  trophy: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
      <path d="M4 22h16"></path>
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
    </svg>
  ),
  check: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  list: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"></line>
      <line x1="8" y1="12" x2="21" y2="12"></line>
      <line x1="8" y1="18" x2="21" y2="18"></line>
      <line x1="3" y1="6" x2="3.01" y2="6"></line>
      <line x1="3" y1="12" x2="3.01" y2="12"></line>
      <line x1="3" y1="18" x2="3.01" y2="18"></line>
    </svg>
  ),
  clock: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  sparkles: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"></path>
    </svg>
  ),
  empty: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  ),
};

export default function ProgressPage() {
  const { getProgressStats, tasks } = useApp();
  const stats = getProgressStats();

  const today = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.date === today);
  const todayCompleted = todayTasks.filter(t => t.status === 'done').length;
  const todayPercentage = todayTasks.length > 0 ? Math.round((todayCompleted / todayTasks.length) * 100) : 0;

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekTasks = tasks.filter(t => new Date(t.date) >= weekAgo);
  const weekCompleted = weekTasks.filter(t => t.status === 'done').length;
  const weekPercentage = weekTasks.length > 0 ? Math.round((weekCompleted / weekTasks.length) * 100) : 0;

  const todoCount = tasks.filter(t => t.status === 'todo').length;
  const inProgressCount = tasks.filter(t => t.status === 'in-progress').length;
  const doneCount = tasks.filter(t => t.status === 'done').length;

  const getMotivationMessage = () => {
    if (stats.percentage >= 80) {
      return {
        type: 'success',
        title: 'Excellent Progress!',
        message: 'You\'re making outstanding progress. Keep up the great work!'
      };
    }
    if (stats.percentage >= 50) {
      return {
        type: 'info',
        title: 'Good Progress!',
        message: 'You\'re halfway there. Stay focused and keep pushing forward.'
      };
    }
    if (stats.percentage > 0) {
      return {
        type: 'warning',
        title: 'Keep Going!',
        message: 'Every task completed brings you closer to your goals.'
      };
    }
    return {
      type: 'info',
      title: 'Ready to Start?',
      message: 'Add subjects and generate a study plan to begin your journey.'
    };
  };

  const motivation = getMotivationMessage();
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
          <h1 className="page-title">Progress Analytics</h1>
          <p className="page-subtitle">Track your study performance and statistics</p>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}>
              {Icons.chart}
            </div>
            <div className="stat-value">{stats.percentage}%</div>
            <p className="stat-label">Overall Completion</p>
            <div className="progress mt-2" style={{ height: '6px' }}>
              <div 
                className="progress-bar" 
                style={{ width: `${stats.percentage}%`, backgroundColor: '#0d6efd' }}
              ></div>
            </div>
            <p className="stat-sublabel mt-1">{stats.completedTasks} of {stats.totalTasks} tasks</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}>
              {Icons.calendar}
            </div>
            <div className="stat-value">{todayPercentage}%</div>
            <p className="stat-label">Today&apos;s Progress</p>
            <div className="progress mt-2" style={{ height: '6px' }}>
              <div 
                className="progress-bar" 
                style={{ width: `${todayPercentage}%`, backgroundColor: '#0d6efd' }}
              ></div>
            </div>
            <p className="stat-sublabel mt-1">{todayCompleted} of {todayTasks.length} tasks</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}>
              {Icons.week}
            </div>
            <div className="stat-value">{weekPercentage}%</div>
            <p className="stat-label">This Week</p>
            <div className="progress mt-2" style={{ height: '6px' }}>
              <div 
                className="progress-bar" 
                style={{ width: `${weekPercentage}%`, backgroundColor: '#0d6efd' }}
              ></div>
            </div>
            <p className="stat-sublabel mt-1">{weekCompleted} of {weekTasks.length} tasks</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="content-card mb-4">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span style={{ color: '#64748b' }}>{Icons.chart}</span>
                Weekly Progress Chart
              </span>
            </div>
            <div className="card-body p-0">
              {stats.dailyStats.every(d => d.total === 0) ? (
                <div className="empty-state">
                  <div style={{ color: '#94a3b8' }}>{Icons.empty}</div>
                  <h5>No data available yet</h5>
                  <p>Complete tasks to see your progress chart here.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Day</th>
                        <th style={{ minWidth: '150px' }}>Progress</th>
                        <th>Completed</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.dailyStats.map((day, index) => {
                        const percentage = day.total > 0 ? Math.round((day.completed / day.total) * 100) : 0;
                        const date = new Date(day.date);
                        const isToday = day.date === today;
                        return (
                          <tr key={index} style={isToday ? { backgroundColor: 'rgba(0, 123, 255, 0.05)' } : undefined}>
                            <td className="fw-medium">{day.date}</td>
                            <td>{date.toLocaleDateString('en', { weekday: 'long' })}</td>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <div className="progress flex-grow-1" style={{ height: '8px' }}>
                                  <div
                                    className="progress-bar"
                                    style={{ 
                                      width: `${percentage}%`,
                                      backgroundColor: percentage >= 80 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444'
                                    }}
                                  ></div>
                                </div>
                                <span className="small fw-medium" style={{ width: '40px', textAlign: 'right' }}>{percentage}%</span>
                              </div>
                            </td>
                            <td>
                              <span className="badge bg-success">{day.completed}</span>
                            </td>
                            <td>{day.total}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="content-card">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span style={{ color: '#64748b' }}>{Icons.list}</span>
                Task Status Summary
              </span>
            </div>
            <div className="card-body">
              <div className="row g-4">
                <div className="col-4">
                  <div className="text-center p-3 rounded" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
                    <h3 className="mb-1" style={{ color: '#64748b' }}>{todoCount}</h3>
                    <p className="mb-0 small text-muted fw-medium">To Do</p>
                  </div>
                </div>
                <div className="col-4">
                  <div className="text-center p-3 rounded" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
                    <h3 className="mb-1" style={{ color: '#64748b' }}>{inProgressCount}</h3>
                    <p className="mb-0 small text-muted fw-medium">In Progress</p>
                  </div>
                </div>
                <div className="col-4">
                  <div className="text-center p-3 rounded" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
                    <h3 className="mb-1" style={{ color: '#64748b' }}>{doneCount}</h3>
                    <p className="mb-0 small text-muted fw-medium">Done</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className={`content-card mb-4`}>
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span style={{ color: '#64748b' }}>{Icons.sparkles}</span>
                Motivation
              </span>
            </div>
            <div className="card-body">
              <div className={`alert mb-0 ${motivation.type === 'success' ? 'alert-success' : motivation.type === 'warning' ? 'alert-warning' : 'alert-info'}`}>
                <strong>{motivation.title}</strong>
                <p className="mb-0 mt-1">{motivation.message}</p>
              </div>
            </div>
          </div>

          <div className="content-card">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span style={{ color: '#64748b' }}>{Icons.trophy}</span>
                Recent Completions
              </span>
            </div>
            <div className="card-body">
              {recentCompletions.length === 0 ? (
                <div className="text-center text-muted py-3">
                  <small>No completed tasks yet</small>
                </div>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {recentCompletions.map(task => (
                    <div 
                      key={task.id} 
                      className="d-flex justify-content-between align-items-start p-2 rounded"
                      style={{ background: 'white', border: '1px solid #e2e8f0' }}
                    >
                      <div>
                        <div className="fw-medium small">{task.title}</div>
                        <small className="text-muted">{task.subjectName}</small>
                      </div>
                      <div className="text-end">
                        <span className="badge bg-success d-flex align-items-center gap-1">
                          {Icons.check}
                        </span>
                        <small className="text-muted d-block mt-1">{formatTime(task.completedAt!)}</small>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
