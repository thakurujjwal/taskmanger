import React, { useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { importTasks } from '../tasksSlice.js';

function ImportExportControls() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.tasks.items);
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      dispatch(importTasks(data));
    } catch {
      alert('Failed to import tasks: invalid JSON.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="import-export-controls">
      <button type="button" className="secondary-btn" onClick={handleExport}>
        Export
      </button>
      <button type="button" className="secondary-btn" onClick={handleImportClick}>
        Import
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        style={{ display: 'none' }}
        onChange={handleFileChange}
        aria-hidden="true"
      />
    </div>
  );
}

export default ImportExportControls;
