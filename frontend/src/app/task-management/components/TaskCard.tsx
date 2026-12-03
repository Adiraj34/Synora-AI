'use client';
import React, { useState } from 'react';
import {
  Check, Pencil, Trash2, ChevronDown, Calendar, Clock, Tag, MoreHorizontal,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { Task, TaskPriority, TaskStatus } from './TaskManagementContent';

interface TaskCardProps {
  task: Task;
  selected: boolean;
  onToggleSelect: () => void;
  onToggleComplete: () => void;
  onDelete: () => void;
  onStatusChange: (status: TaskStatus) => void;
  onEdit: () => void;
  onUpdateProgress: () => void;
}

const priorityMap: Record<TaskPriority, { variant: 'critical' | 'high' | 'medium' | 'low'; dot: string }> = {
  critical: { variant: 'critical', dot: 'bg-red-500' },
  high: { variant: 'high', dot: 'bg-orange-500' },
  medium: { variant: 'medium', dot: 'bg-yellow-500' },
  low: { variant: 'low', dot: 'bg-green-500' },
};

const statusMap: Record<TaskStatus, { variant: 'todo' | 'inprogress' | 'completed' | 'blocked'; label: string }> = {
  todo: { variant: 'todo', label: 'To Do' },
  inprogress: { variant: 'inprogress', label: 'In Progress' },
  completed: { variant: 'completed', label: 'Completed' },
  blocked: { variant: 'blocked', label: 'Blocked' },
};

const statusOptions: { id: string; value: TaskStatus; label: string }[] = [
  { id: 'sopt-todo', value: 'todo', label: 'To Do' },
  { id: 'sopt-inprogress', value: 'inprogress', label: 'In Progress' },
  { id: 'sopt-completed', value: 'completed', label: 'Completed' },
  { id: 'sopt-blocked', value: 'blocked', label: 'Blocked' },
];

export default function TaskCard({
  task,selected,onToggleSelect,onToggleComplete,
  onDelete,onStatusChange,onEdit,onUpdateProgress,
}: TaskCardProps) {
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const isCompleted = task.status === 'completed';
  const priorityInfo = priorityMap[task.priority];
  const statusInfo = statusMap[task.status];
  const isOverdue = !isCompleted && task.due_date !== null && new Date(task.due_date) < new Date();

  return (
    <div
      className={`
        card-elevated p-4 transition-all duration-200 group
        ${selected ? 'border-primary/40 bg-primary/2' : 'hover:shadow-md hover:-translate-y-0.5'}
        ${isCompleted ? 'opacity-70' : ''}
      `}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={onToggleSelect}
          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 mt-0.5 ${
            selected ? 'bg-primary border-primary' : 'border-border hover:border-primary/50'
          }`}
        >
          {selected && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        {/* Complete toggle */}
        <button
          onClick={onToggleComplete}
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 mt-0.5 ${
            isCompleted
              ? 'bg-green-500 border-green-500 text-white' :'border-border hover:border-green-400 hover:bg-green-50'
          }`}
          title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {isCompleted && <Check size={11} strokeWidth={2.5} />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className={`text-sm font-600 ${isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                  {task.title}
                </p>
                {isOverdue && !isCompleted && (
                  <span className="text-[10px] font-700 text-red-500 bg-red-50 border border-red-100 px-1.5 py-0.5 rounded-full">
                    OVERDUE
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">{task.description}</p>
            </div>

            {/* Row actions — visible on hover */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                onClick={onEdit}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                title="Edit task"
              >
                <Pencil size={14} className="text-muted-foreground" />
              </button>

              {/* More actions */}
              <div className="relative">
                <button
                  onClick={() => setActionsOpen(p => !p)}
                  className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                  title="More actions"
                >
                  <MoreHorizontal size={14} className="text-muted-foreground" />
                </button>
                {actionsOpen && (
                  <>
                    <div className="fixed inset-0 z-30" onClick={() => setActionsOpen(false)} />
                    <div className="absolute right-0 top-full mt-1 w-40 card-elevated animate-scale-in z-40 py-1">
                      <button
                        onClick={() => { onEdit(); setActionsOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-muted transition-colors"
                      >
                        <Pencil size={13} />
                        Edit task
                      </button>
                      {!deleteConfirm ? (
                        <button
                          onClick={() => setDeleteConfirm(true)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={13} />
                          Delete task
                        </button>
                      ) : (
                        <div className="px-3 py-2 space-y-1.5">
                          <p className="text-xs text-red-500 font-600">Confirm delete?</p>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => { onDelete(); setActionsOpen(false); }}
                              className="flex-1 text-xs font-600 text-white bg-red-500 rounded-lg py-1 hover:bg-red-600 transition-colors"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(false)}
                              className="flex-1 text-xs font-600 text-foreground bg-muted rounded-lg py-1 hover:bg-border transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-2 mt-2.5">
            {/* Priority badge */}
            <Badge variant={priorityInfo.variant}>
              <span className={`w-1.5 h-1.5 rounded-full ${priorityInfo.dot}`} />
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Badge>

            {/* Status badge — clickable dropdown */}
            <div className="relative">
              <button
                onClick={() => setStatusDropdownOpen(p => !p)}
                className="flex items-center gap-1"
                title="Change status"
              >
                <Badge variant={statusInfo.variant}>
                  {statusInfo.label}
                  <ChevronDown size={10} />
                </Badge>
              </button>
              {statusDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setStatusDropdownOpen(false)} />
                  <div className="absolute left-0 top-full mt-1 w-36 card-elevated animate-scale-in z-40 py-1">
                    {statusOptions.map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => { onStatusChange(opt.value); setStatusDropdownOpen(false); }}
                        className={`w-full text-left px-3 py-2 text-xs font-500 hover:bg-muted transition-colors ${
                          task.status === opt.value ? 'text-primary font-600' : 'text-foreground'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Due date */}
            <div className={`flex items-center gap-1 text-xs font-500 ${isOverdue && !isCompleted ? 'text-red-500' : 'text-muted-foreground'}`}>
              <Calendar size={12} />
              {task.due_date}
            </div>

            {/* Time estimate */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-500">
              <Clock size={12} />
              {task.estimated_time ?? '--'}
            </div>

            {/* Project */}
            <span className="text-xs text-muted-foreground font-500 bg-muted px-2 py-0.5 rounded-full">
              {task.project}
            </span>

            {/* Tags */}
            {task.tags.slice(0, 2).map(tag => (
              <div key={`${task.id}-tag-${tag}`} className="flex items-center gap-1 text-xs text-muted-foreground">
                <Tag size={10} />
                <span className="tag-chip">{tag}</span>
              </div>
            ))}
            {task.tags.length > 2 && (
              <span className="text-xs text-muted-foreground">+{task.tags.length - 2}</span>
            )}
          </div>

          {/* Progress */}

{task.status === 'inprogress' && (

  <div className="mt-2.5">

    <div className="flex items-center justify-between mb-1.5">

      <div className="flex items-center gap-2">

        <span className="text-xs text-muted-foreground">

          Progress

        </span>

        <span className="text-xs font-600 text-foreground">

          {task.progress}%

        </span>

      </div>

      <button

        type="button"

        onClick={onUpdateProgress}

        className="text-xs font-600 text-primary hover:underline"

      >

        Update Progress

      </button>

    </div>

    <div className="h-1.5 bg-muted rounded-full overflow-hidden">

      <div

        className="h-full rounded-full progress-bar-fill bg-gradient-to-r from-primary to-secondary"

        style={{ width: `${task.progress}%` }}

      />

    </div>

  </div>

)}
        </div>
      </div>
    </div>
  );
}