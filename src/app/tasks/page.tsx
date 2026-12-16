'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { StudyTask } from '@/types';
import Modal from '@/components/Modal';
import { formatDisplayDate, getWeekRange, todayString } from '@/utils/date';
import { getSubjectName } from '@/utils/tasks';

type QuickFilter = 'today' | 'week' | 'all';
type ColumnStatus = StudyTask['status'];

const COLUMNS: { status: ColumnStatus; label: string }[] = [
  { status: 'todo', label: 'To do' },
  { status: 'in-progress', label: 'In progress' },
  { status: 'done', label: 'Done' },
];

const Icons = {
  plus: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  ),
  edit: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  ),
  trash: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  ),
  play: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
  ),
  check: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  back: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  ),
  refresh: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 4 23 10 17 10"></polyline>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
    </svg>
  ),
  calendar: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  lightning: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
  tasks: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 11l3 3L22 4"></path>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </svg>
  ),
};

export default function TasksPage() {
  const { tasks, subjects, moveTask, addTask, updateTask, deleteTask, generateStudyPlan } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);
  const [filterDate, setFilterDate] = useState('');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('today');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [activeColumn, setActiveColumn] = useState<ColumnStatus>('todo');
  const [planMessage, setPlanMessage] = useState('');
  const [formData, setFormData] = useState({
    subjectId: '',
    title: '',
    description: '',
    date: todayString(),
  });

  const today = todayString();
  const week = getWeekRange();

  const subjectMatches = (task: StudyTask) => subjectFilter === 'all' || task.subjectId === subjectFilter;
  const dateMatches = (task: StudyTask) => !filterDate || task.date === filterDate;
  const quickMatches = (task: StudyTask) => {
    if (quickFilter === 'today') return task.date === today;
    if (quickFilter === 'week') return task.date >= week.start && task.date <= week.end;
    return true;
  };
  const isOverdue = (task: StudyTask) => task.date < today && task.status !== 'done';

  const overdueTasks = tasks
    .filter(task => isOverdue(task) && subjectMatches(task))
    .sort((a, b) => a.date.localeCompare(b.date));

  const visibleTasks = tasks.filter(
    task => subjectMatches(task) && dateMatches(task) && quickMatches(task) && !isOverdue(task)
  );

  const getColumnTasks = (status: ColumnStatus) =>
    visibleTasks
      .filter(task => task.status === status)
      .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));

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
      date: todayString(),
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

  const handleDelete = (task: StudyTask) => {
    if (confirm(`Delete "${task.title}"?`)) {
      deleteTask(task.id);
    }
  };

  const handleGenerate = () => {
    const added = generateStudyPlan();
    setPlanMessage(
      added > 0
        ? `${added} ${added === 1 ? 'task' : 'tasks'} added.`
        : 'Your plan is already up to date.'
    );
  };

  const renderTaskCard = (task: StudyTask) => {
    const subjectName = getSubjectName(task, subjects);
    return (
      <article key={task.id} className="task-card">
        <div className="task-header">
          <span className="task-subject">{subjectName}</span>
          <span className="task-date d-flex align-items-center gap-1">
            {Icons.calendar}
            {formatDisplayDate(task.date)}
          </span>
        </div>
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-actions">
          {task.status === 'todo' && (
            <button
              type="button"
              className="btn btn-sm btn-outline-primary task-move-btn"
              onClick={() => moveTask(task.id, 'in-progress')}
            >
              {Icons.play}
              Start
            </button>
          )}
          {task.status === 'in-progress' && (
            <>
              <button
                type="button"
                className="icon-btn"
                onClick={() => moveTask(task.id, 'todo')}
                aria-label={`Move back to to do: ${task.title}`}
                title="Move to to do"
              >
                {Icons.back}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary task-move-btn"
                onClick={() => moveTask(task.id, 'done')}
              >
                {Icons.check}
                Done
              </button>
            </>
          )}
          {task.status === 'done' && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary task-move-btn"
              onClick={() => moveTask(task.id, 'todo')}
            >
              {Icons.refresh}
              Reopen
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            onClick={() => handleEdit(task)}
            aria-label={`Edit task: ${task.title}`}
            title="Edit"
          >
            {Icons.edit}
          </button>
          <button
            type="button"
            className="icon-btn danger"
            onClick={() => handleDelete(task)}
            aria-label={`Delete task: ${task.title}`}
            title="Delete"
          >
            {Icons.trash}
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="page-container">
      <div className="page-header page-header-tasks">
        <div>
          <h1 className="page-title">Study tasks</h1>
          <p className="page-subtitle">Organize your tasks on the board</p>
        </div>
        <div className="header-actions">
          <input
            type="date"
            className="form-control date-filter"
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
            aria-label="Filter tasks by date"
          />
          {filterDate && (
            <button type="button" className="btn btn-outline-secondary" onClick={() => setFilterDate('')}>
              Clear
            </button>
          )}
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={handleGenerate}
            disabled={subjects.length === 0}
          >
            {Icons.lightning}
            Generate plan
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setShowModal(true)} data-tour="add-task">
            {Icons.plus}
            Add task
          </button>
        </div>
      </div>

      {planMessage && (
        <p className="notice" role="status">
          {planMessage}
        </p>
      )}

      {tasks.length === 0 && subjects.length === 0 ? (
        <div className="content-card">
          <div className="empty-state">
            <div className="empty-icon">{Icons.tasks}</div>
            <h3>No tasks yet</h3>
            <p>Add subjects first, then create tasks or generate a study plan.</p>
          </div>
        </div>
      ) : (
        <>
          <div className="board-controls" data-tour="task-filters">
            <div className="segmented" role="group" aria-label="Quick filter">
              {(['today', 'week', 'all'] as QuickFilter[]).map(filter => (
                <button
                  key={filter}
                  type="button"
                  className={`segment-btn ${quickFilter === filter ? 'active' : ''}`}
                  aria-pressed={quickFilter === filter}
                  onClick={() => setQuickFilter(filter)}
                >
                  {filter === 'today' ? 'Today' : filter === 'week' ? 'This week' : 'All'}
                </button>
              ))}
            </div>
            <div className="subject-filter">
              <label htmlFor="subject-filter" className="visually-hidden">
                Filter by subject
              </label>
              <select
                id="subject-filter"
                className="form-select"
                value={subjectFilter}
                onChange={e => setSubjectFilter(e.target.value)}
              >
                <option value="all">All subjects</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {overdueTasks.length > 0 && (
            <section className="content-card overdue-card">
              <div className="card-header">
                <span>Overdue</span>
                <span className="badge-soft badge-soft-danger">{overdueTasks.length}</span>
              </div>
              <div className="card-body">{overdueTasks.map(renderTaskCard)}</div>
            </section>
          )}

          <div className="kanban-tabs d-md-none" role="tablist" aria-label="Task columns">
            {COLUMNS.map(column => {
              const count = getColumnTasks(column.status).length;
              return (
                <button
                  key={column.status}
                  type="button"
                  role="tab"
                  aria-selected={activeColumn === column.status}
                  className={`kanban-tab ${activeColumn === column.status ? 'active' : ''}`}
                  onClick={() => setActiveColumn(column.status)}
                >
                  {column.label}
                  <span className="kanban-tab-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="row g-3" data-tour="task-board">
            {COLUMNS.map(column => {
              const columnTasks = getColumnTasks(column.status);
              return (
                <div
                  key={column.status}
                  className={`col-md-4 ${activeColumn === column.status ? '' : 'd-none d-md-block'}`}
                >
                  <section className={`kanban-column ${column.status}`}>
                    <div className="column-header">
                      <h2 className="column-title">{column.label}</h2>
                      <span className="column-count">{columnTasks.length}</span>
                    </div>
                    {columnTasks.length === 0 ? (
                      <div className="column-empty">No tasks</div>
                    ) : (
                      columnTasks.map(renderTaskCard)
                    )}
                  </section>
                </div>
              );
            })}
          </div>
        </>
      )}

      <Modal open={showModal} title={editingTask ? 'Edit task' : 'Add task'} onClose={resetForm}>
        <form onSubmit={handleSubmit}>
          <div className="dialog-body">
            <div className="mb-3">
              <label className="form-label" htmlFor="task-subject">
                Subject
              </label>
              <select
                id="task-subject"
                className="form-select"
                value={formData.subjectId}
                onChange={e => setFormData({ ...formData, subjectId: e.target.value })}
                required
              >
                <option value="">Select subject</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="task-title">
                Title
              </label>
              <input
                id="task-title"
                type="text"
                className="form-control"
                placeholder="Task title"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="task-description">
                Description
              </label>
              <textarea
                id="task-description"
                className="form-control"
                placeholder="Optional description"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="mb-0">
              <label className="form-label" htmlFor="task-date">
                Date
              </label>
              <input
                id="task-date"
                type="date"
                className="form-control"
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="dialog-footer">
            <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? 'Save task' : 'Add task'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
