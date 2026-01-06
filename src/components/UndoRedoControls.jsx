import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { undo, redo } from '../tasksSlice.js';

function UndoRedoControls() {
  const dispatch = useDispatch();
  const history = useSelector((state) => state.tasks.history);

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  return (
    <div className="undo-redo-controls">
      <button
        type="button"
        className="secondary-btn"
        onClick={() => dispatch(undo())}
        disabled={!canUndo}
      >
        Undo
      </button>
      <button
        type="button"
        className="secondary-btn"
        onClick={() => dispatch(redo())}
        disabled={!canRedo}
      >
        Redo
      </button>
    </div>
  );
}

export default UndoRedoControls;
