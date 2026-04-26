'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';

const Icons = {
  book: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  ),
  tasks: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4"></path>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </svg>
  ),
  check: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  percent: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="5" x2="5" y2="19"></line>
      <circle cx="6.5" cy="6.5" r="2.5"></circle>
      <circle cx="17.5" cy="17.5" r="2.5"></circle>
    </svg>
  ),
  calendar: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  arrow: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  ),
  clock: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  users: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  ),
  lightning: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
};

export default function Dashboard() {
  const { subjects, getTodayTasks, getProgressStats, generateStudyPlan } = useApp();
  const todayTasks = getTodayTasks();
  const stats = getProgressStats();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">{formatDate(new Date())} - Your study overview</p>
        </div>
        {subjects.length > 0 && (
          <button 
            className="btn btn-primary"
            onClick={generateStudyPlan}
          >
            {Icons.lightning}
            Generate Study Plan
          </button>
        )}
      </div>

      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}>
              {Icons.book}
            </div>
            <div className="stat-value">{subjects.length}</div>
            <p className="stat-label">Total Subjects</p>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}>
              {Icons.tasks}
            </div>
            <div className="stat-value">{todayTasks.length}</div>
            <p className="stat-label">Today&apos;s Tasks</p>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}>
              {Icons.check}
            </div>
            <div className="stat-value">{stats.completedTasks}</div>
            <p className="stat-label">Completed Tasks</p>
          </div>
        </div>
        <div className="col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'white', border: '1px solid #e2e8f0', color: '#64748b' }}>
              {Icons.percent}
            </div>
            <div className="stat-value">{stats.percentage}%</div>
            <p className="stat-label">Completion Rate</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="content-card mb-4">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span style={{ color: '#64748b' }}>{Icons.clock}</span>
                Today&apos;s Study Tasks
              </span>
              {todayTasks.length > 0 && (
                <span className="badge bg-secondary">{todayTasks.filter(t => t.status === 'done').length}/{todayTasks.length} done</span>
              )}
            </div>
            <div className="card-body">
              {todayTasks.length === 0 ? (
                <div className="empty-state">
                  <div style={{ color: '#94a3b8' }}>{Icons.tasks}</div>
                  <h5>No tasks scheduled for today</h5>
                  <p>Add subjects and generate a study plan to get started!</p>
                </div>
              ) : (
                <ul className="list-group">
                  {todayTasks.map(task => (
                    <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center gap-3">
                        <div 
                          className="rounded-circle d-flex align-items-center justify-content-center"
                          style={{ 
                            width: '32px', 
                            height: '32px',
                            background: 'white',
                            border: '1px solid #e2e8f0',
                            color: task.status === 'done' ? '#64748b' : '#64748b'
                          }}
                        >
                          {task.status === 'done' ? Icons.check : Icons.tasks}
                        </div>
                        <div>
                          <div className="fw-medium" style={{ textDecoration: task.status === 'done' ? 'line-through' : 'none', opacity: task.status === 'done' ? 0.6 : 1 }}>
                            {task.title}
                          </div>
                          <small className="text-muted">{task.subjectName}</small>
                        </div>
                      </div>
                      <span className={`badge ${
                        task.status === 'done' ? 'bg-success' :
                        task.status === 'in-progress' ? 'bg-primary' : 'bg-secondary'
                      }`}>
                        {task.status === 'todo' ? 'To Do' :
                         task.status === 'in-progress' ? 'In Progress' : 'Done'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="content-card">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span style={{ color: '#64748b' }}>{Icons.calendar}</span>
                Upcoming Exams
              </span>
              <Link href="/exams" className="btn btn-sm btn-outline-secondary">
                View All {Icons.arrow}
              </Link>
            </div>
            <div className="card-body">
              {subjects.length === 0 ? (
                <div className="empty-state">
                  <div style={{ color: '#94a3b8' }}>{Icons.book}</div>
                  <h5>No exams added yet</h5>
                  <p>Add your first subject to track upcoming exams.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead>
                      <tr>
                        <th>Subject</th>
                        <th>Exam Date</th>
                        <th>Days Left</th>
                        <th>Priority</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subjects
                        .sort((a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime())
                        .map(subject => {
                          const daysLeft = Math.ceil(
                            (new Date(subject.examDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                          );
                          return (
                            <tr key={subject.id}>
                              <td className="fw-medium">{subject.name}</td>
                              <td>{subject.examDate}</td>
                              <td>
                                <span className={`badge ${
                                  daysLeft <= 3 ? 'bg-danger' :
                                  daysLeft <= 7 ? 'bg-warning' : 'bg-success'
                                }`}>
                                  {daysLeft > 0 ? `${daysLeft} days` : 'Today'}
                                </span>
                              </td>
                              <td>
                                <span className={`badge ${
                                  subject.priority === 'high' ? 'bg-danger' :
                                  subject.priority === 'medium' ? 'bg-warning' : 'bg-secondary'
                                }`} style={{ color: subject.priority === 'medium' ? 'white' : undefined }}>
                                  {subject.priority}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="content-card mb-4">
            <div className="card-header">Quick Actions</div>
            <div className="card-body d-flex flex-column gap-2">
              <Link href="/exams" className="quick-action-btn">
                <span style={{ color: '#64748b' }}>{Icons.book}</span>
                Manage Exams
                <span className="ms-auto" style={{ color: '#94a3b8' }}>{Icons.arrow}</span>
              </Link>
              <Link href="/tasks" className="quick-action-btn">
                <span style={{ color: '#64748b' }}>{Icons.tasks}</span>
                View All Tasks
                <span className="ms-auto" style={{ color: '#94a3b8' }}>{Icons.arrow}</span>
              </Link>
              <Link href="/progress" className="quick-action-btn">
                <span style={{ color: '#64748b' }}>{Icons.check}</span>
                Check Progress
                <span className="ms-auto" style={{ color: '#94a3b8' }}>{Icons.arrow}</span>
              </Link>
              <Link href="/music" className="quick-action-btn">
                <span style={{ color: '#64748b' }}>{Icons.users}</span>
                Get Music
                <span className="ms-auto" style={{ color: '#94a3b8' }}>{Icons.arrow}</span>
              </Link>
            </div>
          </div>

          <div className="content-card">
            <div className="card-header">
              <span className="d-flex align-items-center gap-2">
                <span style={{ color: '#64748b' }}>{Icons.percent}</span>
                Weekly Progress
              </span>
            </div>
            <div className="card-body">
              {stats.dailyStats.length === 0 || stats.dailyStats.every(d => d.total === 0) ? (
                <div className="text-center text-muted py-3">
                  <small>No data available yet</small>
                </div>
              ) : (
                <>
                  {stats.dailyStats.map((day, index) => {
                    const percentage = day.total > 0 ? Math.round((day.completed / day.total) * 100) : 0;
                    const date = new Date(day.date);
                    const isToday = day.date === new Date().toISOString().split('T')[0];
                    return (
                      <div key={index} className="d-flex align-items-center gap-3 mb-3">
                        <span className="small fw-medium" style={{ width: '40px', color: isToday ? '#0d6efd' : '#64748b' }}>
                          {date.toLocaleDateString('en', { weekday: 'short' })}
                        </span>
                        <div className="progress flex-grow-1" style={{ height: '8px' }}>
                          <div
                            className="progress-bar"
                            style={{ 
                              width: `${percentage}%`,
                              background: percentage >= 80 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444'
                            }}
                          ></div>
                        </div>
                        <span className="small text-muted" style={{ width: '50px', textAlign: 'right' }}>
                          {day.completed}/{day.total}
                        </span>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
