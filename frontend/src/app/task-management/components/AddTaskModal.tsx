'use client';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Modal from '@/components/ui/Modal';
import { Task, TaskPriority, TaskStatus } from './TaskManagementContent';
import { Sparkles } from 'lucide-react';

interface TaskSubmitData {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string | null;
  estimated_time: string | null;
  project: string | null;
  tags: string[];
  progress: number;
}

interface AddTaskModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: TaskSubmitData) => void;
  editingTask: Task | null;
  existingProjects: string[];
}

interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  estimatedTime: string;
  project: string;
  newProject: string;
  tags: string;
  progress: number;
}

interface TaskSubmitData {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string | null;
  estimated_time: string | null;
  project: string | null;
  tags: string[];
  progress: number;
}


export default function AddTaskModal({ open, onClose, onSubmit, editingTask, existingProjects }: AddTaskModalProps) {
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
      status: 'todo',
      dueDate: '',
      estimatedTime: '1h',
      project: '',
      newProject: '',
      tags: '',
      progress: 0,
    },
  });

  const selectedProject = watch('project');

  useEffect(() => {
    if (editingTask) {
      reset({
        title: editingTask.title,
        description: editingTask.description ?? '',
        priority: editingTask.priority,
        status: editingTask.status,
        dueDate: editingTask.due_date ?? '',
        estimatedTime: editingTask.estimated_time ?? '',
        project: editingTask.project ?? '',
        newProject: '',
        tags: editingTask.tags.join(', '),
        progress: editingTask.progress,
      });
    } else {
      reset({
        title: '',
        description: '',
        priority: 'medium',
        status: 'todo',
        dueDate: '',
        estimatedTime: '1h',
        project: existingProjects[0] || '',
        newProject: '',
        tags: '',
        progress: 0,
      });
    }
  }, [editingTask, open, reset, existingProjects]);

  const onFormSubmit = async (data: TaskFormData) => {
    setIsLoading(true);

    try {
      const projectName =
        data.project === '__new__'
          ? data.newProject.trim()
          : data.project;

      const tags = data.tags
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);

      onSubmit({
        title: data.title,
        description: data.description || '',
        priority: data.priority,
        status: data.status,
        due_date: data.dueDate || null,
        estimated_time: data.estimatedTime || null,
        project: projectName || null,
        tags,
        progress: data.progress,
      });

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingTask ? 'Edit Task' : 'Create New Task'}
      subtitle={editingTask ? 'Update task details below' : 'Add a new task to your workspace'}
      size="lg"
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-secondary btn-scale text-sm py-2 px-5">
            Cancel
          </button>
          <button
            type="submit"
            form="add-task-form"
            disabled={isLoading}
            className="btn-primary btn-scale text-sm py-2 px-5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none min-w-[120px] justify-center"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              editingTask ? 'Save Changes' : 'Create Task'
            )}
          </button>
        </>
      }
    >
      <form id="add-task-form" onSubmit={handleSubmit(onFormSubmit)} className="space-y-4" noValidate>
        {/* Title */}
        <div>
          <label htmlFor="task-title" className="block text-sm font-600 text-foreground mb-1.5">
            Task title <span className="text-red-500">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            placeholder="e.g. Finalize API documentation"
            className="input-field"
            {...register('title', {
              required: 'Task title is required',
              minLength: { value: 3, message: 'Title must be at least 3 characters' },
            })}
          />
          {errors.title && <p className="text-xs text-red-500 mt-1.5">{errors.title.message}</p>}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="task-description" className="block text-sm font-600 text-foreground mb-1.5">
            Description
          </label>
          <p className="text-xs text-muted-foreground mb-1.5">Add context to help you remember what this task involves</p>
          <textarea
            id="task-description"
            rows={3}
            placeholder="What does this task involve? Any important context…"
            className="input-field resize-none"
            {...register('description')}
          />
        </div>

        {/* Priority + Status row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="task-priority" className="block text-sm font-600 text-foreground mb-1.5">
              Priority <span className="text-red-500">*</span>
            </label>
            <select
              id="task-priority"
              className="input-field appearance-none cursor-pointer"
              {...register('priority', { required: true })}
            >
              <option value="critical">🔴 Critical</option>
              <option value="high">🟠 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>

          <div>
            <label htmlFor="task-status" className="block text-sm font-600 text-foreground mb-1.5">
              Status
            </label>
            <select
              id="task-status"
              className="input-field appearance-none cursor-pointer"
              {...register('status')}
            >
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>

        {/* Due date + Estimated time row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="task-due" className="block text-sm font-600 text-foreground mb-1.5">
              Due date <span className="text-red-500">*</span>
            </label>
            <input
              id="task-due"
              type="text"
              placeholder="e.g. Jul 25, 2026"
              className="input-field"
              {...register('dueDate', { required: 'Due date is required' })}
            />
            {errors.dueDate && <p className="text-xs text-red-500 mt-1.5">{errors.dueDate.message}</p>}
          </div>

          <div>
            <label htmlFor="task-time" className="block text-sm font-600 text-foreground mb-1.5">
              Time estimate
            </label>
            <select
              id="task-time"
              className="input-field appearance-none cursor-pointer"
              {...register('estimatedTime')}
            >
              {['15m', '30m', '45m', '1h', '1.5h', '2h', '3h', '4h', '5h', '6h+'].map(t => (
                <option key={`time-${t}`} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Project */}
        <div>
          <label htmlFor="task-project" className="block text-sm font-600 text-foreground mb-1.5">
            Project
          </label>
          <select
            id="task-project"
            className="input-field appearance-none cursor-pointer"
            {...register('project')}
          >
            {existingProjects.map(p => (
              <option key={`proj-opt-${p}`} value={p}>{p}</option>
            ))}
            <option value="__new__">+ Create new project</option>
          </select>

          {selectedProject === '__new__' && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="New project name"
                className="input-field"
                {...register('newProject', {
                  validate: (v) => selectedProject !== '__new__' || v.trim().length > 0 || 'Project name is required',
                })}
              />
              {errors.newProject && <p className="text-xs text-red-500 mt-1.5">{errors.newProject.message}</p>}
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <label htmlFor="task-tags" className="block text-sm font-600 text-foreground mb-1.5">
            Tags
          </label>
          <p className="text-xs text-muted-foreground mb-1.5">Separate multiple tags with commas</p>
          <input
            id="task-tags"
            type="text"
            placeholder="e.g. Engineering, API, Backend"
            className="input-field"
            {...register('tags')}
          />
        </div>

        {/* Progress (for in-progress tasks) */}
        <div>
          <label htmlFor="task-progress" className="block text-sm font-600 text-foreground mb-1.5">
            Progress: <span className="text-primary font-700">{watch('progress')}%</span>
          </label>
          <input
            id="task-progress"
            type="range"
            min={0}
            max={100}
            step={5}
            className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
            {...register('progress', { valueAsNumber: true })}
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        {/* AI suggestion strip */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/15">
          <Sparkles size={16} className="text-primary flex-shrink-0" />
          <p className="text-xs text-muted-foreground flex-1">
            <span className="font-600 text-primary">AI tip:</span> Based on your schedule, the best time to work on this is tomorrow between 10–11 AM during your focus window.
          </p>
        </div>
      </form>
    </Modal>
  );
}