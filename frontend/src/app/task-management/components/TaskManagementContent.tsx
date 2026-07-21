'use client';
import React, { useState, useMemo } from 'react';
import { Plus, CheckSquare } from 'lucide-react';
import { toast } from 'sonner';
import TaskFiltersBar from './TaskFiltersBar';
import TaskList from './TaskList';
import AddTaskModal from './AddTaskModal';
import BulkActionBar from './BulkActionBar';
import TaskStatsRow from './TaskStatsRow';

export type TaskPriority = 'critical' | 'high' | 'medium' | 'low';
export type TaskStatus = 'todo' | 'inprogress' | 'completed' | 'blocked';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  tags: string[];
  estimatedTime: string;
  progress: number;
  project: string;
  createdAt: string;
}

const initialTasks: Task[] = [
  { id: 'task-001', title: 'Complete Q3 Product Roadmap', description: 'Define features, timelines, and success metrics for Q3 product cycle', priority: 'critical', status: 'inprogress', dueDate: 'Jul 20, 2026', tags: ['Product', 'Strategy'], estimatedTime: '3h', progress: 65, project: 'Product', createdAt: 'Jul 15, 2026' },
  { id: 'task-002', title: 'API Integration Review', description: 'Review and finalize the REST API endpoints for the mobile app', priority: 'high', status: 'inprogress', dueDate: 'Jul 20, 2026', tags: ['Engineering', 'API'], estimatedTime: '1.5h', progress: 40, project: 'Engineering', createdAt: 'Jul 16, 2026' },
  { id: 'task-003', title: 'Design System Handoff', description: 'Prepare Figma components and documentation for engineering handoff', priority: 'high', status: 'todo', dueDate: 'Jul 21, 2026', tags: ['Design', 'Figma'], estimatedTime: '2h', progress: 0, project: 'Design', createdAt: 'Jul 14, 2026' },
  { id: 'task-004', title: 'Weekly Progress Report', description: 'Compile metrics and write summary for team weekly report', priority: 'medium', status: 'todo', dueDate: 'Jul 21, 2026', tags: ['Reporting'], estimatedTime: '45m', progress: 0, project: 'Operations', createdAt: 'Jul 18, 2026' },
  { id: 'task-005', title: 'Refactor Auth Module', description: 'Clean up legacy authentication code and add proper error handling', priority: 'medium', status: 'todo', dueDate: 'Jul 22, 2026', tags: ['Engineering', 'Refactor'], estimatedTime: '4h', progress: 0, project: 'Engineering', createdAt: 'Jul 17, 2026' },
  { id: 'task-006', title: 'User Research Synthesis', description: 'Analyze 12 user interviews and extract key themes for product decisions', priority: 'high', status: 'completed', dueDate: 'Jul 19, 2026', tags: ['Research', 'UX'], estimatedTime: '2.5h', progress: 100, project: 'Product', createdAt: 'Jul 12, 2026' },
  { id: 'task-007', title: 'Set Up CI/CD Pipeline', description: 'Configure GitHub Actions for automated testing and deployment', priority: 'medium', status: 'blocked', dueDate: 'Jul 23, 2026', tags: ['DevOps', 'Engineering'], estimatedTime: '3h', progress: 20, project: 'Engineering', createdAt: 'Jul 16, 2026' },
  { id: 'task-008', title: 'Onboarding Flow Redesign', description: 'Redesign the 5-step onboarding experience based on drop-off data', priority: 'critical', status: 'inprogress', dueDate: 'Jul 24, 2026', tags: ['Design', 'UX', 'Product'], estimatedTime: '6h', progress: 30, project: 'Product', createdAt: 'Jul 13, 2026' },
  { id: 'task-009', title: 'Write Unit Tests for Core Services', description: 'Achieve 80%+ test coverage for task, habit, and learning modules', priority: 'low', status: 'todo', dueDate: 'Jul 25, 2026', tags: ['Engineering', 'Testing'], estimatedTime: '5h', progress: 0, project: 'Engineering', createdAt: 'Jul 18, 2026' },
  { id: 'task-010', title: 'Prepare Investor Update Deck', description: 'Monthly investor update with key metrics, milestones, and asks', priority: 'high', status: 'completed', dueDate: 'Jul 18, 2026', tags: ['Business', 'Strategy'], estimatedTime: '2h', progress: 100, project: 'Business', createdAt: 'Jul 10, 2026' },
  { id: 'task-011', title: 'Mobile App Performance Audit', description: 'Profile and fix performance bottlenecks in the React Native app', priority: 'medium', status: 'todo', dueDate: 'Jul 26, 2026', tags: ['Mobile', 'Engineering'], estimatedTime: '3h', progress: 0, project: 'Engineering', createdAt: 'Jul 19, 2026' },
  { id: 'task-012', title: 'Content Calendar for August', description: 'Plan blog posts, social content, and email campaigns for August', priority: 'low', status: 'todo', dueDate: 'Jul 28, 2026', tags: ['Marketing', 'Content'], estimatedTime: '1.5h', progress: 0, project: 'Marketing', createdAt: 'Jul 19, 2026' },
];

export default function TaskManagementContent() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterProject, setFilterProject] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('dueDate');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const projects = useMemo(() => {
    const set = new Set(tasks.map(t => t.project));
    return Array.from(set);
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let result = tasks;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }
    if (filterPriority !== 'all') result = result.filter(t => t.priority === filterPriority);
    if (filterStatus !== 'all') result = result.filter(t => t.status === filterStatus);
    if (filterProject !== 'all') result = result.filter(t => t.project === filterProject);

    return [...result].sort((a, b) => {
      if (sortBy === 'priority') {
        const order: Record<TaskPriority, number> = { critical: 0, high: 1, medium: 2, low: 3 };
        return order[a.priority] - order[b.priority];
      }
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return a.dueDate.localeCompare(b.dueDate);
    });
  }, [tasks, search, filterPriority, filterStatus, filterProject, sortBy]);

  const handleToggleComplete = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      const newStatus = t.status === 'completed' ? 'todo' : 'completed';
      const newProgress = newStatus === 'completed' ? 100 : 0;
      if (newStatus === 'completed') toast.success(`Task completed! 🎉 "${t.title}"`);
      return { ...t, status: newStatus, progress: newProgress };
    }));
  };

  const handleDeleteTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    setSelectedIds(prev => { const s = new Set(prev); s.delete(id); return s; });
    if (task) toast.success(`"${task.title}" deleted`);
  };

  const handleStatusChange = (id: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status, progress: status === 'completed' ? 100 : t.progress } : t));
    toast.success('Task status updated');
  };

  const handleAddTask = (newTask: Task) => {
    setTasks(prev => [newTask, ...prev]);
    toast.success(`Task "${newTask.title}" created`);
  };

  const handleEditTask = (updated: Task) => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
    setEditingTask(null);
    toast.success('Task updated');
  };

  const handleBulkDelete = () => {
    const count = selectedIds.size;
    setTasks(prev => prev.filter(t => !selectedIds.has(t.id)));
    setSelectedIds(new Set());
    toast.success(`${count} task${count > 1 ? 's' : ''} deleted`);
  };

  const handleBulkStatusChange = (status: TaskStatus) => {
    const count = selectedIds.size;
    setTasks(prev => prev.map(t => selectedIds.has(t.id) ? { ...t, status, progress: status === 'completed' ? 100 : t.progress } : t));
    setSelectedIds(new Set());
    toast.success(`${count} task${count > 1 ? 's' : ''} marked as ${status}`);
  };

  const handleSelectAll = () => {
    if (selectedIds.size === filteredTasks.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredTasks.map(t => t.id)));
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id); else s.add(id);
      return s;
    });
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-700 text-foreground flex items-center gap-2">
            <CheckSquare size={24} className="text-primary" />
            Task Management
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {tasks.filter(t => t.status === 'completed').length} of {tasks.length} tasks completed today
          </p>
        </div>
        <button
          onClick={() => { setEditingTask(null); setAddModalOpen(true); }}
          className="btn-primary btn-scale self-start sm:self-auto"
        >
          <Plus size={16} />
          Add Task
        </button>
      </div>

      {/* Stats row */}
      <TaskStatsRow tasks={tasks} />

      {/* Filters */}
      <TaskFiltersBar
        search={search}
        onSearchChange={setSearch}
        filterPriority={filterPriority}
        onFilterPriority={setFilterPriority}
        filterStatus={filterStatus}
        onFilterStatus={setFilterStatus}
        filterProject={filterProject}
        onFilterProject={setFilterProject}
        sortBy={sortBy}
        onSortBy={setSortBy}
        projects={projects}
        totalCount={filteredTasks.length}
      />

      {/* Bulk action bar */}
      <BulkActionBar
        selectedCount={selectedIds.size}
        onDelete={handleBulkDelete}
        onStatusChange={handleBulkStatusChange}
        onClear={() => setSelectedIds(new Set())}
      />

      {/* Task list */}
      <TaskList
        tasks={filteredTasks}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onSelectAll={handleSelectAll}
        onToggleComplete={handleToggleComplete}
        onDelete={handleDeleteTask}
        onStatusChange={handleStatusChange}
        onEdit={(task) => { setEditingTask(task); setAddModalOpen(true); }}
        allSelected={filteredTasks.length > 0 && selectedIds.size === filteredTasks.length}
      />

      {/* Add / Edit modal */}
      <AddTaskModal
        open={addModalOpen}
        onClose={() => { setAddModalOpen(false); setEditingTask(null); }}
        onSubmit={editingTask ? handleEditTask : handleAddTask}
        editingTask={editingTask}
        existingProjects={projects}
      />
    </div>
  );
}