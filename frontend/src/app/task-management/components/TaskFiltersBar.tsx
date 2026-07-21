'use client';
import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface TaskFiltersBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  filterPriority: string;
  onFilterPriority: (v: string) => void;
  filterStatus: string;
  onFilterStatus: (v: string) => void;
  filterProject: string;
  onFilterProject: (v: string) => void;
  sortBy: string;
  onSortBy: (v: string) => void;
  projects: string[];
  totalCount: number;
}

const priorityOptions = [
  { id: 'pri-all', value: 'all', label: 'All Priorities' },
  { id: 'pri-critical', value: 'critical', label: '🔴 Critical' },
  { id: 'pri-high', value: 'high', label: '🟠 High' },
  { id: 'pri-medium', value: 'medium', label: '🟡 Medium' },
  { id: 'pri-low', value: 'low', label: '🟢 Low' },
];

const statusOptions = [
  { id: 'st-all', value: 'all', label: 'All Statuses' },
  { id: 'st-todo', value: 'todo', label: 'To Do' },
  { id: 'st-inprogress', value: 'inprogress', label: 'In Progress' },
  { id: 'st-completed', value: 'completed', label: 'Completed' },
  { id: 'st-blocked', value: 'blocked', label: 'Blocked' },
];

const sortOptions = [
  { id: 'sort-due', value: 'dueDate', label: 'Due Date' },
  { id: 'sort-priority', value: 'priority', label: 'Priority' },
  { id: 'sort-status', value: 'status', label: 'Status' },
  { id: 'sort-title', value: 'title', label: 'Title' },
];

export default function TaskFiltersBar({
  search, onSearchChange,
  filterPriority, onFilterPriority,
  filterStatus, onFilterStatus,
  filterProject, onFilterProject,
  sortBy, onSortBy,
  projects, totalCount,
}: TaskFiltersBarProps) {
  return (
    <div className="card-elevated p-4 space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Search tasks, tags, descriptions…"
            className="input-field pl-9 text-sm"
          />
        </div>

        {/* Sort */}
        <div className="relative">
          <ArrowUpDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <select
            value={sortBy}
            onChange={e => onSortBy(e.target.value)}
            className="input-field pl-8 pr-8 text-sm appearance-none cursor-pointer min-w-[140px]"
          >
            {sortOptions.map(o => <option key={o.id} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* Filter chips row */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <SlidersHorizontal size={13} />
          <span className="font-600">Filters:</span>
        </div>

        {/* Priority filter */}
        <select
          value={filterPriority}
          onChange={e => onFilterPriority(e.target.value)}
          className="text-xs font-500 bg-muted border border-border rounded-lg px-2.5 py-1.5 cursor-pointer outline-none hover:border-primary/40 transition-colors appearance-none"
        >
          {priorityOptions.map(o => <option key={o.id} value={o.value}>{o.label}</option>)}
        </select>

        {/* Status filter */}
        <select
          value={filterStatus}
          onChange={e => onFilterStatus(e.target.value)}
          className="text-xs font-500 bg-muted border border-border rounded-lg px-2.5 py-1.5 cursor-pointer outline-none hover:border-primary/40 transition-colors appearance-none"
        >
          {statusOptions.map(o => <option key={o.id} value={o.value}>{o.label}</option>)}
        </select>

        {/* Project filter */}
        <select
          value={filterProject}
          onChange={e => onFilterProject(e.target.value)}
          className="text-xs font-500 bg-muted border border-border rounded-lg px-2.5 py-1.5 cursor-pointer outline-none hover:border-primary/40 transition-colors appearance-none"
        >
          <option value="all">All Projects</option>
          {projects.map(p => <option key={`proj-${p}`} value={p}>{p}</option>)}
        </select>

        {/* Active filters indicator */}
        {(filterPriority !== 'all' || filterStatus !== 'all' || filterProject !== 'all' || search) && (
          <button
            onClick={() => { onFilterPriority('all'); onFilterStatus('all'); onFilterProject('all'); onSearchChange(''); }}
            className="text-xs font-600 text-red-500 hover:text-red-600 bg-red-50 border border-red-100 rounded-lg px-2.5 py-1.5 transition-colors"
          >
            Clear filters
          </button>
        )}

        <span className="ml-auto text-xs text-muted-foreground font-500">
          {totalCount} task{totalCount !== 1 ? 's' : ''} found
        </span>
      </div>
    </div>
  );
}