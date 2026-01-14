import React, { useState } from 'react';
import { Task } from './KanbanBoard';
import TaskEditForm from './TaskEditForm';
import '../styles/TaskCard.css';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onMoveForward: () => void;
  onMoveBackward: () => void;
  canMovePrevious: boolean;
  canMoveNext: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onDelete,
  onUpdate,
  onMoveForward,
  onMoveBackward,
  canMovePrevious,
  canMoveNext,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    onDelete(task.id);
    setShowDeleteConfirm(false);
  };

  const handleUpdate = (title: string, description?: string) => {
    onUpdate(task.id, { title, description });
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today at ${date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  if (isEditing) {
    return (
      <TaskEditForm
        task={task}
        onSave={handleUpdate}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="task-card">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <button
          className="task-menu-btn"
          aria-label="Task options"
          title="More options"
        >
          ⋯
        </button>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <span className="task-date">{formatDate(task.createdAt)}</span>
      </div>

      <div className="task-actions">
        <div className="action-buttons">
          <button
            className="btn btn-move btn-move-prev"
            onClick={onMoveBackward}
            disabled={!canMovePrevious}
            title={canMovePrevious ? 'Move to previous' : 'Cannot move back'}
            aria-label="Move task backwards"
          >
            ←
          </button>
          <button
            className="btn btn-move btn-move-next"
            onClick={onMoveForward}
            disabled={!canMoveNext}
            title={canMoveNext ? 'Move to next' : 'Cannot move forward'}
            aria-label="Move task forwards"
          >
            →
          </button>
        </div>

        <div className="action-buttons">
          <button
            className="btn btn-edit"
            onClick={() => setIsEditing(true)}
            title="Edit task"
            aria-label="Edit task"
          >
            ✏️
          </button>
          <button
            className="btn btn-delete"
            onClick={() => setShowDeleteConfirm(true)}
            title="Delete task"
            aria-label="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="delete-confirmation">
          <p>Delete this task?</p>
          <div className="confirmation-buttons">
            <button
              className="btn btn-danger"
              onClick={handleDelete}
              aria-label="Confirm delete"
            >
              Delete
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setShowDeleteConfirm(false)}
              aria-label="Cancel delete"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
