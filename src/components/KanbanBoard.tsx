import React, { useState, useEffect, useCallback } from 'react';
import TaskColumn from './TaskColumn';
import TaskForm from './TaskForm';
import SearchBar from './SearchBar';
import '../styles/KanbanBoard.css';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done';
  createdAt: string;
}

type TaskStatus = 'todo' | 'in_progress' | 'done';

const STORAGE_KEY = 'kanban-tasks';

const KanbanBoard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setTasks(Array.isArray(parsed) ? parsed : []);
      }
    } catch (err) {
      console.error('Failed to load tasks from localStorage', err);
      setError('Failed to load saved tasks. Starting fresh.');
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error('Failed to save tasks to localStorage', err);
      setError('Failed to save tasks. Please try again.');
    }
  }, [tasks]);

  const addTask = useCallback((title: string, description?: string) => {
    if (!title.trim()) {
      setError('Task title cannot be empty');
      return;
    }

    const newTask: Task = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: title.trim(),
      description: description?.trim() || undefined,
      status: 'todo',
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setError(null);
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setError(null);
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updates,
              id: task.id, // Ensure id never changes
              createdAt: task.createdAt, // Ensure createdAt never changes
            }
          : task
      )
    );
    setError(null);
  }, []);

  const moveTask = useCallback(
    (taskId: string, direction: 'forward' | 'backward') => {
      const task = tasks.find((t) => t.id === taskId);
      if (!task) return;

      const statusOrder: TaskStatus[] = ['todo', 'in_progress', 'done'];
      const currentIndex = statusOrder.indexOf(task.status);

      let newIndex: number;
      if (direction === 'forward') {
        newIndex = Math.min(currentIndex + 1, statusOrder.length - 1);
      } else {
        newIndex = Math.max(currentIndex - 1, 0);
      }

      const newStatus = statusOrder[newIndex];
      if (newStatus !== task.status) {
        updateTask(taskId, { status: newStatus });
      }
    },
    [tasks, updateTask]
  );

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTasksByStatus = (status: TaskStatus) =>
    filteredTasks.filter((task) => task.status === status);

  const todoTasks = getTasksByStatus('todo');
  const inProgressTasks = getTasksByStatus('in_progress');
  const doneTasks = getTasksByStatus('done');

  return (
    <div className="kanban-board">
      <header className="kanban-header">
        <div className="header-content">
          <h1 className="kanban-title">
            <span className="title-icon">📋</span>
            Task Board
          </h1>
          <p className="kanban-subtitle">Organize your workflow</p>
        </div>
      </header>

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          {error}
          <button
            className="error-close"
            onClick={() => setError(null)}
            aria-label="Close error"
          >
            ✕
          </button>
        </div>
      )}

      <div className="kanban-container">
        <TaskForm onAddTask={addTask} />

        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <div className="kanban-columns">
          <TaskColumn
            title="Todo"
            tasks={todoTasks}
            status="todo"
            onDeleteTask={deleteTask}
            onUpdateTask={updateTask}
            onMoveTask={moveTask}
          />
          <TaskColumn
            title="In Progress"
            tasks={inProgressTasks}
            status="in_progress"
            onDeleteTask={deleteTask}
            onUpdateTask={updateTask}
            onMoveTask={moveTask}
          />
          <TaskColumn
            title="Done"
            tasks={doneTasks}
            status="done"
            onDeleteTask={deleteTask}
            onUpdateTask={updateTask}
            onMoveTask={moveTask}
          />
        </div>

        <footer className="kanban-footer">
          <div className="footer-stats">
            <span className="stat">
              <span className="stat-label">Total Tasks:</span>
              <span className="stat-value">{tasks.length}</span>
            </span>
            <span className="stat-divider">•</span>
            <span className="stat">
              <span className="stat-label">Completed:</span>
              <span className="stat-value">{doneTasks.length}</span>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default KanbanBoard;
