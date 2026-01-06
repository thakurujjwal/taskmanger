import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice.js';

const PERSIST_KEY = 'taskmanger_tasks';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

store.subscribe(() => {
  try {
    const { items } = store.getState().tasks;
    localStorage.setItem(PERSIST_KEY, JSON.stringify(items));
  } catch {
    // ignore persistence errors
  }
});
