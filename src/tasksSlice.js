import { createSlice, nanoid } from '@reduxjs/toolkit';

const PERSIST_KEY = 'taskmanger_tasks';

const loadTasksFromStorage = () => {
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

const initialState = {
  items: loadTasksFromStorage(),
  filterStatus: 'all', // all | active | completed
  filterCategory: 'all',
  filterPriority: 'all',
  searchQuery: '',
  history: {
    past: [],
    future: []
  }
};

const pushHistory = (state) => {
  state.history.past.push(JSON.parse(JSON.stringify(state.items)));
  state.history.future = [];
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        pushHistory(state);
        state.items.push(action.payload);
      },
      prepare(data) {
        const now = new Date().toISOString();
        return {
          payload: {
            id: nanoid(),
            title: data.title,
            description: data.description || '',
            category: data.category || 'General',
            priority: data.priority || 'medium',
            completed: false,
            createdAt: now,
            updatedAt: now,
            order: data.order ?? Date.now()
          }
        };
      }
    },
    updateTask(state, action) {
      pushHistory(state);
      const { id, updates } = action.payload;
      const task = state.items.find((t) => t.id === id);
      if (task) {
        Object.assign(task, updates, { updatedAt: new Date().toISOString() });
      }
    },
    deleteTask(state, action) {
      pushHistory(state);
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    toggleTaskCompleted(state, action) {
      pushHistory(state);
      const task = state.items.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        task.updatedAt = new Date().toISOString();
      }
    },
    setFilterStatus(state, action) {
      state.filterStatus = action.payload;
    },
    setFilterCategory(state, action) {
      state.filterCategory = action.payload;
    },
    setFilterPriority(state, action) {
      state.filterPriority = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    reorderTasks(state, action) {
      pushHistory(state);
      const { sourceIndex, destinationIndex } = action.payload;
      if (
        sourceIndex === destinationIndex ||
        sourceIndex == null ||
        destinationIndex == null
      ) {
        return;
      }
      const items = state.items.slice().sort((a, b) => a.order - b.order);
      const [moved] = items.splice(sourceIndex, 1);
      items.splice(destinationIndex, 0, moved);
      items.forEach((t, idx) => {
        t.order = idx;
      });
      state.items = items;
    },
    importTasks(state, action) {
      pushHistory(state);
      const imported = Array.isArray(action.payload) ? action.payload : [];
      state.items = imported.map((t, index) => ({
        id: t.id || nanoid(),
        title: t.title || 'Untitled',
        description: t.description || '',
        category: t.category || 'General',
        priority: t.priority || 'medium',
        completed: !!t.completed,
        createdAt: t.createdAt || new Date().toISOString(),
        updatedAt: t.updatedAt || new Date().toISOString(),
        order: t.order ?? index
      }));
    },
    clearAllTasks(state) {
      pushHistory(state);
      state.items = [];
    },
    undo(state) {
      const { past, future } = state.history;
      if (past.length === 0) return;
      const previous = past[past.length - 1];
      state.history.past = past.slice(0, -1);
      state.history.future = [JSON.parse(JSON.stringify(state.items)), ...future];
      state.items = previous;
    },
    redo(state) {
      const { past, future } = state.history;
      if (future.length === 0) return;
      const [next, ...rest] = future;
      state.history.past = [...past, JSON.parse(JSON.stringify(state.items))];
      state.history.future = rest;
      state.items = next;
    }
  }
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompleted,
  setFilterStatus,
  setFilterCategory,
  setFilterPriority,
  setSearchQuery,
  reorderTasks,
  importTasks,
  clearAllTasks,
  undo,
  redo
} = tasksSlice.actions;

export default tasksSlice.reducer;
