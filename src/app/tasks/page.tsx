'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { StudyTask } from '@/types';

const Icons = {
  plus: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  edit: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  ),
  trash: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
  play: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
  ),
  check: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  back: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  ),
  refresh: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"></polyline>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
    </svg>
  ),
  calendar: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  lightning: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
  tasks: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4"></path>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </svg>
  ),
  emptyTasks: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="9" y1="9" x2="15" y2="15"></line>
      <line x1="15" y1="9" x2="9" y2="15"></line>
    </svg>
  ),
};

const COLUMN_CONFIG = {
  todo: { label: 'To Do', color: '#64748b', bgColor: '#f8fafc' },
  'in-progress': { label: 'In Progress', color: '#64748b', bgColor: '#f8fafc' },
  done: { label: 'Done', color: '#64748b', bgColor: '#f8fafc' },
};

export default function TasksPage() {
  const { tasks, subjects, moveTask, addTask, updateTask, deleteTask, generateStudyPlan } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);
  const [filterDate, setFilterDate] = useState('');
  const [formData, setFormData] = useState({
    subjectId: '',
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const todoTasks = tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
  const doneTasks = tasks.filter(t => t.status === 'done');

  const getFilteredTasks = (taskList: StudyTask[]) => {
    return filterDate ? taskList.filter(t => t.date === filterDate) : taskList;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = subjects.find(s => s.id === formData.subjectId);
    if (!subject) return;

    if (editingTask) {
      updateTask(editingTask.id, {
        ...formData,
        subjectName: subject.name,
      });
    } else {
      addTask({
        ...formData,
        subjectName: subject.name,
      });
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      subjectId: '',
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
    });
    setEditingTask(null);
    setShowModal(false);
  };

  const handleEdit = (task: StudyTask) => {
    setFormData({
      subjectId: task.subjectId,
      title: task.title,
      description: task.description,
      date: task.date,
    });
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  const renderTaskCard = (task: StudyTask) => (
    <div key={task.id} className="task-card">
      <div className="task-header">
        <span className="task-subject">{task.subjectName}</span>
        <span className="task-date d-flex align-items-center gap-1">
          {Icons.calendar}
          {task.date}
        </span>
      </div>
      <h6 className="task-title">{task.title}</h6>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      <div className="d-flex gap-1 mt-3">
        {task.status === 'todo' && (
          <button
            className="btn btn-sm btn-outline-secondary flex-grow-1 d-flex align-items-center justify-content-center gap-1"
            onClick={() => moveTask(task.id, 'in-progress')}
          >
            {Icons.play}
            Start
          </button>
        )}
        {task.status === 'in-progress' && (
          <>
            <button
              className="btn btn-sm btn-outline-secondary flex-grow-1 d-flex align-items-center justify-content-center gap-1"
              onClick={() => moveTask(task.id, 'todo')}
            >
              {Icons.back}
            </button>
            <button
              className="btn btn-sm btn-outline-success flex-grow-1 d-flex align-items-center justify-content-center gap-1"
              onClick={() => moveTask(task.id, 'done')}
            >
              {Icons.check}
              Done
            </button>
          </>
        )}
        {task.status === 'done' && (
          <button
            className="btn btn-sm btn-outline-warning flex-grow-1 d-flex align-items-center justify-content-center gap-1"
            onClick={() => moveTask(task.id, 'todo')}
          >
            {Icons.refresh}
            Reopen
          </button>
        )}
        <button
          className="btn btn-sm btn-outline-secondary d-flex align-items-center justify-content-center"
          onClick={() => handleEdit(task)}
        >
          {Icons.edit}
        </button>
        <button
          className="btn btn-sm btn-outline-danger d-flex align-items-center justify-content-center"
          onClick={() => handleDelete(task.id)}
        >
          {Icons.trash}
        </button>
      </div>
    </div>
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Study Tasks</h1>
          <p className="page-subtitle">Organize your tasks with the Kanban board</p>
        </div>
        <div className="d-flex gap-2">
          <input
            type="date"
            className="form-control"
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
            style={{ width: 'auto' }}
          />
          {filterDate && (
            <button className="btn btn-outline-secondary" onClick={() => setFilterDate('')}>
              Clear
            </button>
          )}
          <button className="btn btn-outline-primary d-flex align-items-center gap-2" onClick={generateStudyPlan}>
            {Icons.lightning}
            Generate Plan
          </button>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => setShowModal(true)}>
            {Icons.plus}
            Add Task
          </button>
        </div>
      </div>

      {tasks.length === 0 && subjects.length === 0 ? (
        <div className="content-card">
          <div className="empty-state">
            <div style={{ color: '#94a3b8' }}>{Icons.tasks}</div>
            <h5>No tasks yet</h5>
            <p>Add subjects first, then create tasks or generate a study plan.</p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {(['todo', 'in-progress', 'done'] as const).map(status => {
            const config = COLUMN_CONFIG[status];
            const columnTasks = status === 'todo' ? getFilteredTasks(todoTasks) :
                              status === 'in-progress' ? getFilteredTasks(inProgressTasks) :
                              getFilteredTasks(doneTasks);
            return (
              <div key={status} className="col-md-4">
                <div className={`kanban-column ${status}`}>
                  <div className="column-header">
                    <div className="column-title">
                      {config.label}
                    </div>
                    <span className="column-count">{columnTasks.length}</span>
                  </div>
                  {columnTasks.length === 0 ? (
                    <div className="text-center py-5">
                      <div style={{ color: '#cbd5e1' }}>{Icons.emptyTasks}</div>
                      <p className="small text-muted mt-2 mb-0">No tasks</p>
                    </div>
                  ) : (
                    columnTasks.map(renderTaskCard)
                  )}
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
                  {editingTask ? 'Edit Task' : 'Add New Task'}
                </h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Subject</label>
                    <select
                      className="form-select"
                      value={formData.subjectId}
                      onChange={e => setFormData({ ...formData, subjectId: e.target.value })}
                      required
                    >
                      <option value="">Select Subject</option>
                      {subjects.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Task title"
                      value={formData.title}
                      onChange={e => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      placeholder="Optional description"
                      value={formData.description}
                      onChange={e => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="mb-0">
                    <label className="form-label">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.date}
                      onChange={e => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingTask ? 'Update' : 'Add'} Task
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
