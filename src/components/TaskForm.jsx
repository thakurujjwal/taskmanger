import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../tasksSlice.js';

const defaultCategory = 'General';

function TaskForm() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.items);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setError('');
    const maxOrder =
      tasks.length > 0 ? Math.max(...tasks.map((t) => t.order ?? 0)) : -1;
    dispatch(
      addTask({
        title: title.trim(),
        description: description.trim(),
        category: category || defaultCategory,
        priority,
        order: maxOrder + 1
      })
    );
    setTitle('');
    setDescription('');
  };

  return (
    <form className="task-form" onSubmit={onSubmit} aria-label="Create task form">
      <div className="field">
        <label htmlFor="title">Task Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Prepare meeting agenda"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details"
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Work, Personal"
          />
        </div>

        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <button type="submit" className="primary-btn">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
