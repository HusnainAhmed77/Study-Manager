'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Subject } from '@/types';
import Modal from '@/components/Modal';
import { daysUntil, formatDisplayDate, todayString } from '@/utils/date';

const Icons = {
  plus: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  edit: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  ),
  trash: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
  book: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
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
  alert: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="12"></line>
      <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
  ),
};

function getPriorityBadge(priority: Subject['priority']) {
  if (priority === 'high') return { className: 'badge-soft-danger', label: 'High' };
  if (priority === 'medium') return { className: 'badge-soft-warning', label: 'Medium' };
  return { className: 'badge-soft-neutral', label: 'Low' };
}

function getCountdown(daysLeft: number) {
  if (daysLeft < 0) return { text: 'Exam passed', tone: 'danger' };
  if (daysLeft === 0) return { text: 'Exam today!', tone: 'danger' };
  if (daysLeft === 1) return { text: '1 day left', tone: 'warning' };
  if (daysLeft <= 3) return { text: `${daysLeft} days left`, tone: 'danger' };
  if (daysLeft <= 7) return { text: `${daysLeft} days left`, tone: 'warning' };
  return { text: `${daysLeft} days left`, tone: 'safe' };
}

export default function ExamsPage() {
  const { subjects, tasks, addSubject, updateSubject, deleteSubject } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    examDate: '',
    priority: 'medium' as Subject['priority'],
  });

  const today = todayString();

  const upcoming = [...subjects]
    .filter(s => s.examDate >= today)
    .sort((a, b) => a.examDate.localeCompare(b.examDate));
  const past = [...subjects]
    .filter(s => s.examDate < today)
    .sort((a, b) => b.examDate.localeCompare(a.examDate));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSubject && formData.examDate < today) {
      setError('Choose a date from today or later.');
      return;
    }
    if (editingSubject) {
      updateSubject(editingSubject.id, formData);
    } else {
      addSubject(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: '', examDate: '', priority: 'medium' });
    setEditingSubject(null);
    setError('');
    setShowModal(false);
  };

  const handleEdit = (subject: Subject) => {
    setFormData({
      name: subject.name,
      examDate: subject.examDate,
      priority: subject.priority,
    });
    setEditingSubject(subject);
    setError('');
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    const subject = subjects.find(s => s.id === id);
    const taskCount = tasks.filter(t => t.subjectId === id).length;
    const name = subject?.name ?? 'this subject';
    const message =
      taskCount > 0
        ? `Delete ${name} and its ${taskCount} ${taskCount === 1 ? 'task' : 'tasks'}?`
        : `Delete ${name}?`;
    if (confirm(message)) deleteSubject(id);
  };

  const renderCard = (subject: Subject) => {
    const daysLeft = daysUntil(subject.examDate);
    const countdown = getCountdown(daysLeft);
    const priority = getPriorityBadge(subject.priority);
    return (
      <div key={subject.id} className="col-md-6 col-xl-4">
        <article className="subject-card">
          <div className="subject-header">
            <h2 className="subject-name">{subject.name}</h2>
            <span className={`badge-soft ${priority.className}`}>{priority.label}</span>
          </div>
          <p className={`subject-countdown countdown-${countdown.tone}`}>
            {daysLeft >= 0 && daysLeft <= 3 && Icons.alert}
            {countdown.text}
          </p>
          <p className="subject-date">
            {Icons.calendar}
            {formatDisplayDate(subject.examDate)}
          </p>
          <div className="subject-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => handleEdit(subject)}
              aria-label={`Edit subject: ${subject.name}`}
              title="Edit"
            >
              {Icons.edit}
            </button>
            <button
              type="button"
              className="icon-btn danger"
              onClick={() => handleDelete(subject.id)}
              aria-label={`Delete subject: ${subject.name}`}
              title="Delete"
            >
              {Icons.trash}
            </button>
          </div>
        </article>
      </div>
    );
  };

  return (
    <div className="page-container">
      <div className="page-header" data-tour="exams-header">
        <div>
          <h1 className="page-title">Exam subjects</h1>
          <p className="page-subtitle">Manage your subjects and track upcoming exams</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowModal(true)} data-tour="add-subject">
          {Icons.plus}
          Add subject
        </button>
      </div>

      {subjects.length === 0 ? (
        <div className="content-card">
          <div className="empty-state">
            <div className="empty-icon">{Icons.book}</div>
            <h3>No subjects added yet</h3>
            <p>Click &quot;Add subject&quot; to create your first exam subject.</p>
          </div>
        </div>
      ) : (
        <>
          {upcoming.length > 0 && <div className="row g-4">{upcoming.map(renderCard)}</div>}
          {past.length > 0 && (
            <details className="past-exams">
              <summary>Past exams ({past.length})</summary>
              <div className="row g-4 mt-1">{past.map(renderCard)}</div>
            </details>
          )}
        </>
      )}

      <Modal
        open={showModal}
        title={editingSubject ? 'Edit subject' : 'Add subject'}
        onClose={resetForm}
      >
        <form onSubmit={handleSubmit}>
          <div className="dialog-body">
            <div className="mb-3">
              <label className="form-label" htmlFor="subject-name">
                Subject name
              </label>
              <input
                id="subject-name"
                type="text"
                className="form-control"
                placeholder="e.g., Mathematics"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="subject-date">
                Exam date
              </label>
              <input
                id="subject-date"
                type="date"
                className="form-control"
                min={editingSubject ? undefined : today}
                value={formData.examDate}
                onChange={e => setFormData({ ...formData, examDate: e.target.value })}
                required
              />
              {error && <p className="error-text">{error}</p>}
            </div>
            <div className="mb-0">
              <label className="form-label" htmlFor="subject-priority">
                Priority
              </label>
              <select
                id="subject-priority"
                className="form-select"
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value as Subject['priority'] })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="dialog-footer">
            <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingSubject ? 'Save subject' : 'Add subject'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
