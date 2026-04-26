'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Subject } from '@/types';

const Icons = {
  plus: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  edit: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  ),
  trash: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
  close: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  ),
  book: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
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
  alert: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="12"></line>
      <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
  ),
};

export default function ExamsPage() {
  const { subjects, addSubject, updateSubject, deleteSubject } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    examDate: '',
    priority: 'medium' as Subject['priority'],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    setShowModal(false);
  };

  const handleEdit = (subject: Subject) => {
    setFormData({
      name: subject.name,
      examDate: subject.examDate,
      priority: subject.priority,
    });
    setEditingSubject(subject);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this subject? All related tasks will also be deleted.')) {
      deleteSubject(id);
    }
  };

  const getCountdownClass = (daysLeft: number) => {
    if (daysLeft <= 3) return 'urgent';
    if (daysLeft <= 7) return 'warning';
    return 'safe';
  };

  const getCountdownText = (daysLeft: number) => {
    if (daysLeft < 0) return 'Exam passed';
    if (daysLeft === 0) return 'Exam today!';
    if (daysLeft === 1) return '1 day remaining';
    return `${daysLeft} days remaining`;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Exam Subjects</h1>
          <p className="page-subtitle">Manage your subjects and track upcoming exams</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          {Icons.plus}
          Add Subject
        </button>
      </div>

      {subjects.length === 0 ? (
        <div className="content-card">
          <div className="empty-state">
            <div style={{ color: '#94a3b8' }}>{Icons.book}</div>
            <h5>No subjects added yet</h5>
            <p>Click &quot;Add Subject&quot; to create your first exam subject.</p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {subjects.map(subject => {
            const daysLeft = Math.ceil(
              (new Date(subject.examDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );
            return (
              <div key={subject.id} className="col-md-6 col-xl-4">
                <div className="subject-card">
                  <div className="subject-header">
                    <h5 className="subject-name">{subject.name}</h5>
                    <span className={`badge ${
                      subject.priority === 'high' ? 'bg-danger' :
                      subject.priority === 'medium' ? 'bg-warning' : 'bg-secondary'
                    }`} style={{ color: subject.priority === 'medium' ? 'white' : undefined }}>
                      {subject.priority}
                    </span>
                  </div>
                  <p className="subject-date d-flex align-items-center gap-2">
                    {Icons.calendar}
                    {subject.examDate}
                  </p>
                  <p className={`subject-countdown ${getCountdownClass(daysLeft)} d-flex align-items-center gap-2`}>
                    {daysLeft <= 3 && Icons.alert}
                    {getCountdownText(daysLeft)}
                  </p>
                  <div className="d-flex gap-2 mt-auto">
                    <button
                      className="btn btn-outline-secondary btn-sm flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                      onClick={() => handleEdit(subject)}
                    >
                      {Icons.edit}
                      Edit
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center gap-2"
                      onClick={() => handleDelete(subject.id)}
                    >
                      {Icons.trash}
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingSubject ? 'Edit Subject' : 'Add New Subject'}
                </h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Subject Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., Mathematics"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Exam Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.examDate}
                      onChange={e => setFormData({ ...formData, examDate: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-0">
                    <label className="form-label">Priority</label>
                    <select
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
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingSubject ? 'Update' : 'Add'} Subject
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
