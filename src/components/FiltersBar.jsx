import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setFilterStatus,
  setFilterCategory,
  setFilterPriority,
  setSearchQuery
} from '../tasksSlice.js';

function FiltersBar() {
  const dispatch = useDispatch();
  const {
    filterStatus,
    filterCategory,
    filterPriority,
    searchQuery,
    items
  } = useSelector((state) => state.tasks);

  const categories = useMemo(() => {
    const set = new Set(items.map((t) => t.category || 'General'));
    return Array.from(set).sort();
  }, [items]);

  return (
    <section
      className="filters-bar"
      aria-label="Task filters and search"
    >
      <div className="field">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          placeholder="Search by title or description"
        />
      </div>

      <div className="filter-row">
        <div className="field small">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={filterStatus}
            onChange={(e) => dispatch(setFilterStatus(e.target.value))}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="field small">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={filterCategory}
            onChange={(e) => dispatch(setFilterCategory(e.target.value))}
          >
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field small">
          <label htmlFor="priority-filter">Priority</label>
          <select
            id="priority-filter"
            value={filterPriority}
            onChange={(e) => dispatch(setFilterPriority(e.target.value))}
          >
            <option value="all">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default FiltersBar;
