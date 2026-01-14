import React from 'react';
import TaskCard from './TaskCard';
import { Task } from './KanbanBoard';
import '../styles/TaskColumn.css';

interface TaskColumnProps {
  title: string;
  tasks: Task[];
  status: 'todo' | 'in_progress' | 'done';
  onDeleteTask: (id: string) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onMoveTask: (taskId: string, direction: 'forward' | 'backward') => void;
}

const TaskColumn: React.FC<TaskColumnProps> = ({
  title,
  tasks,
  status,
  onDeleteTask,
  onUpdateTask,
  onMoveTask,
}) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'todo':
        return '📝';
      case 'in_progress':
        return '⚙️';
      case 'done':
        return '✅';
      default:
        return '📌';
    }
  };

  const canMovePrevious = status !== 'todo';
  const canMoveNext = status !== 'done';

  return (
    <div className={`task-column column-${status}`}>
      <div className="column-header">
        <div className="column-title">
          <span className="status-icon">{getStatusIcon()}</span>
          <h2>{title}</h2>
        </div>
        <span className="task-count" aria-label={`${tasks.length} tasks`}>
          {tasks.length}
        </span>
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p className="empty-message">No tasks yet</p>
            <p className="empty-hint">
              {status === 'todo' && 'Add a new task to get started'}
              {status === 'in_progress' && 'Move tasks here to start working'}
              {status === 'done' && 'Complete tasks will appear here'}
            </p>
          </div>
        ) : (
          <div className="tasks-list">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={onDeleteTask}
                onUpdate={onUpdateTask}
                onMoveForward={() => onMoveTask(task.id, 'forward')}
                onMoveBackward={() => onMoveTask(task.id, 'backward')}
                canMovePrevious={canMovePrevious}
                canMoveNext={canMoveNext}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
