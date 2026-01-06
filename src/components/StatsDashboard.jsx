import React from 'react';
import { useSelector } from 'react-redux';

function StatsDashboard() {
  const items = useSelector((state) => state.tasks.items);
  const total = items.length;
  const completed = items.filter((t) => t.completed).length;
  const active = total - completed;
  const high = items.filter((t) => t.priority === 'high').length;
  const medium = items.filter((t) => t.priority === 'medium').length;
  const low = items.filter((t) => t.priority === 'low').length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="stats-dashboard" aria-label="Task statistics">
      <h2>Overview</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total</span>
          <span className="stat-value"> { total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Completed</span>
          <span className="stat-value"> { completed}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active</span>
          <span className="stat-value"> { active}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Completion </span>
          <span className="stat-value"> { completionRate}%</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">High / Med / Low</span>
          <span className="stat-value">
            {high} / {medium} / {low}
          </span>
        </div>
      </div>
    </section>
  );
}

export default StatsDashboard;
