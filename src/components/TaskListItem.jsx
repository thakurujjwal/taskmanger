import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  toggleTaskCompleted,
  deleteTask,
  updateTask
} from '../tasksSlice.js';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function TaskListItem({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  const priorityClass = `priority-${task.priority}`;
  const statusClass = task.completed ? 'task-completed' : 'task-active';

  const onSave = () => {
    if (!editTitle.trim()) return;
    dispatch(
      updateTask({
        id: task.id,
        updates: {
          title: editTitle.trim(),
          description: editDescription.trim()
        }
      })
    );
    setIsEditing(false);
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`task-item ${priorityClass} ${statusClass}`}
    >
      <button
        className="drag-handle"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        ::
      </button>

      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => dispatch(toggleTaskCompleted(task.id))}
        aria-label={task.completed ? 'Mark as active' : 'Mark as completed'}
      />

      <div className="task-content">
        {isEditing ? (
          <>
            <input
              className="task-title-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <textarea
              className="task-desc-input"
              rows={2}
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />
          </>
        ) : (
          <>
            <div className="task-title-row">
              <span className="task-title">{task.title}</span>
              <span className="task-meta">
                [{task.category}] • {task.priority.toUpperCase()}
              </span>
            </div>
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}
          </>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="secondary-btn" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button className="primary-btn small" onClick={onSave}>
              Save
            </button>
          </>
        ) : (
          <>
            <button
              className="secondary-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="danger-btn"
              onClick={() => dispatch(deleteTask(task.id))}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TaskListItem;
