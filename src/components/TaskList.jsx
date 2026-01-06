import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import TaskListItem from './TaskListItem.jsx';
import { reorderTasks } from '../tasksSlice.js';

function applyFilters(items, { filterStatus, filterCategory, filterPriority, searchQuery }) {
  return items
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .filter((t) => {
      if (filterStatus === 'active' && t.completed) return false;
      if (filterStatus === 'completed' && !t.completed) return false;
      if (filterCategory !== 'all' && t.category !== filterCategory) return false;
      if (filterPriority !== 'all' && t.priority !== filterPriority) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          (t.description || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
}

function TaskList() {
  const dispatch = useDispatch();
  const tasksState = useSelector((state) => state.tasks);

  const visibleTasks = useMemo(
    () => applyFilters(tasksState.items, tasksState),
    [tasksState]
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = visibleTasks.findIndex((t) => t.id === active.id);
    const newIndex = visibleTasks.findIndex((t) => t.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    dispatch(reorderTasks({ sourceIndex: oldIndex, destinationIndex: newIndex }));
  };

  if (visibleTasks.length === 0) {
    return <p className="empty-state">No tasks match the current filters.</p>;
  }

  const ids = visibleTasks.map((t) => t.id);

  return (
    <section
      className="task-list"
      aria-label="Task list"
    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          <ul>
            {visibleTasks.map((task) => (
              <TaskListItem key={task.id} task={task} />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </section>
  );
}

export default TaskList;
