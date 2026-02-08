'use client';

import type { Task } from '@/types';
import { formatDate } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: string) => Promise<void>;
  onDelete: (taskId: string) => Promise<void>;
  isToggling?: boolean;
  isDeleting?: boolean;
}

export function TaskItem({
  task,
  onToggle,
  onDelete,
  isToggling = false,
  isDeleting = false
}: TaskItemProps) {
  const handleToggle = async () => {
    if (!isToggling && !isDeleting) {
      await onToggle(task.id);
    }
  };

  const handleDelete = async () => {
    if (!isToggling && !isDeleting) {
      await onDelete(task.id);
    }
  };

  const isDisabled = isToggling || isDeleting;

  return (
    <div
      className={`
        group flex items-center gap-4 p-4 glass-card rounded-xl card-hover
        transition-all duration-300
        ${isDisabled ? 'opacity-50' : ''}
        ${task.completed ? 'bg-gray-50/80' : 'bg-white/80'}
      `}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={isDisabled}
        className={`
          flex-shrink-0 w-7 h-7 rounded-full border-2
          flex items-center justify-center
          transition-all duration-300
          ${
            task.completed
              ? 'bg-gradient-to-br from-green-400 to-emerald-500 border-green-400 shadow-lg shadow-green-500/30'
              : 'border-gray-300 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/20'
          }
        `}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {task.completed && (
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
        {isToggling && (
          <svg className="w-4 h-4 text-indigo-500 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
          </svg>
        )}
      </button>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        <p
          className={`
            text-base font-medium transition-all duration-300
            ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}
          `}
        >
          {task.title}
        </p>
        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {formatDate(task.createdAt)}
        </p>
      </div>

      {/* Delete Button */}
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDisabled}
        className="flex-shrink-0 p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200 opacity-0 group-hover:opacity-100 disabled:opacity-50"
        aria-label="Delete task"
      >
        {isDeleting ? (
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
          </svg>
        ) : (
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
