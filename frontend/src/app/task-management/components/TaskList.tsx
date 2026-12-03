'use client';
import React, { useState } from 'react';
import { CheckSquare } from 'lucide-react';
import { Task, TaskStatus } from './TaskManagementContent';
import TaskCard from './TaskCard';
import EmptyState from '@/components/ui/EmptyState';

interface TaskListProps {
  tasks: Task[];
  selectedIds: Set<number>;
  onToggleSelect: (id: number) => void;
  onSelectAll: () => void;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onUpdateProgress: (task: Task) => void;
  allSelected: boolean;

}

export default function TaskList({
  tasks, selectedIds, onToggleSelect, onSelectAll,
  onToggleComplete, onDelete, onStatusChange, onEdit,onUpdateProgress, allSelected,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={CheckSquare}
        title="No tasks match your filters"
        description="Try adjusting your search or filters to find tasks, or create a new task to get started."
        action={{ label: 'Clear all filters', onClick: () => window.location.reload() }}
      />
    );
  }

  return (
    <div className="space-y-2">
      {/* Select all header */}
      <div className="flex items-center gap-3 px-4 py-2">
        <button
          onClick={onSelectAll}
          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${
            allSelected ? 'bg-primary border-primary' : 'border-border hover:border-primary/50'
          }`}
          title={allSelected ? 'Deselect all' : 'Select all'}
        >
          {allSelected && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
        <span className="text-xs font-600 text-muted-foreground">
          {allSelected ? 'All selected' : `Select all ${tasks.length} tasks`}
        </span>
      </div>

      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          selected={selectedIds.has(task.id)}
          onToggleSelect={() => onToggleSelect(task.id)}
          onToggleComplete={() => onToggleComplete(task.id)}
          onDelete={() => onDelete(task.id)}
          onStatusChange={(status) => onStatusChange(task.id, status)}
          onEdit={() => onEdit(task)}
          onUpdateProgress={() => onUpdateProgress(task)}
        />
      ))}
    </div>
  );
}