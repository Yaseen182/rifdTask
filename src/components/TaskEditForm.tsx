import React, { useState } from 'react';
import { Task } from './KanbanBoard';
import '../styles/TaskEditForm.css';

interface TaskEditFormProps {
  task: Task;
  onSave: (title: string, description?: string) => void;
  onCancel: () => void;
}

const TaskEditForm: React.FC<TaskEditFormProps> = ({
  task,
  onSave,
  onCancel,
}) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [titleError, setTitleError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setTitleError('Task title is required');
      return;
    }

    onSave(title, description || undefined);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (titleError && e.target.value.trim()) {
      setTitleError('');
    }
  };

  return (
    <form className="task-edit-form" onSubmit={handleSubmit}>
      <div className="edit-form-content">
        <div className="form-input-group">
          <label htmlFor="edit-title" className="form-label">
            Title
          </label>
          <input
            id="edit-title"
            type="text"
            value={title}
            onChange={handleTitleChange}
            className={`form-input ${titleError ? 'input-error' : ''}`}
            autoFocus
            aria-label="Edit task title"
          />
          {titleError && (
            <span className="form-error" role="alert">
              {titleError}
            </span>
          )}
        </div>

        <div className="form-input-group">
          <label htmlFor="edit-description" className="form-label">
            Description
          </label>
          <textarea
            id="edit-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-textarea"
            rows={3}
            aria-label="Edit task description"
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            aria-label="Save changes"
          >
            Save
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            aria-label="Cancel editing"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

export default TaskEditForm;
