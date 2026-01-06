import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import FiltersBar from './components/FiltersBar.jsx';
import StatsDashboard from './components/StatsDashboard.jsx';
import ImportExportControls from './components/ImportExportControls.jsx';
import UndoRedoControls from './components/UndoRedoControls.jsx';
import CollaborationMock from './components/CollaborationMock.jsx';

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Task Tracker</h1>
        <p className="subtitle">Manage your daily tasks efficiently</p>
      </header>

      <main className="app-main">
        <section className="left-panel">
          <TaskForm />
          <FiltersBar />
          <div className="controls-row">
            <UndoRedoControls />
            <ImportExportControls />
            <CollaborationMock />
          </div>
        </section>

        <section className="right-panel">
          <TaskList />
          <StatsDashboard />
        </section>
      </main>

      <Analytics />
    </div>
  );
}

export default App;
