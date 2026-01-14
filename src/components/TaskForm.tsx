import React, { useState } from 'react';
import '../styles/TaskForm.css';

interface TaskFormProps {
  onAddTask: (title: string, description?: string) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setTitleError('Task title is required');
      return;
    }

    onAddTask(title, description);
    setTitle('');
    setDescription('');
    setTitleError('');
    setIsExpanded(false);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (titleError && e.target.value.trim()) {
      setTitleError('');
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setTitleError('');
    setIsExpanded(false);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-container">
        <div className="form-input-group">
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={handleTitleChange}
            onFocus={() => setIsExpanded(true)}
            className={`form-input ${titleError ? 'input-error' : ''}`}
            aria-label="Task title"
          />
          {titleError && (
            <span className="form-error" role="alert">
              {titleError}
            </span>
          )}
        </div>

        {isExpanded && (
          <div className="form-expanded">
            <textarea
              placeholder="Add a description (optional)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
              rows={3}
              aria-label="Task description"
            />

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                aria-label="Add task"
              >
                Add Task
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={handleCancel}
                aria-label="Cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
