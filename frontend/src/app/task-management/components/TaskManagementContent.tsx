'use client';
import React, {
  useState,
  useMemo,
  useEffect
} from 'react';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from '@/services/task.service';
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
  id: number;
  title: string;
  description: string | null;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'todo' | 'inprogress' | 'completed' | 'blocked';
  due_date: string | null;
  tags: string[];
  estimated_time: string | null;
  progress: number;
  project: string | null;
  completed: boolean;
  created_at: string | null;
  updated_at: string | null;
}


export default function TaskManagementContent() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error(
        "Failed to load tasks:",
        error
      );
      toast.error(
        "Failed to load tasks"
      );
    } finally {
      setLoading(false);
    }
  };
  loadTasks();
}, []);
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterProject, setFilterProject] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('dueDate');
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const projects = useMemo(() => {
  const set = new Set(
    tasks
      .map(t => t.project)
      .filter(Boolean)
  );
  return Array.from(set) as string[];
}, [tasks]);


  const filteredTasks = useMemo(() => {
    let result = tasks;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        (t.description ?? "").toLowerCase().includes(q) ||
        t.tags.some(tag =>
          tag.toLowerCase().includes(q)
        )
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
      return (a.due_date || "").localeCompare(b.due_date || "");});
  }, [tasks, search, filterPriority, filterStatus, filterProject, sortBy]);

  const handleToggleComplete = async (
    id: number
  ) => {
    try {
      const updatedTask = await toggleTask(id);
      setTasks(prev =>
        prev.map(task =>
          task.id === id
            ? updatedTask
            : task
        )
      );
      if (updatedTask.completed) {
        toast.success(
          `Task completed! 🎉 "${updatedTask.title}"`
        );
      } else {
        toast.success(
          `"${updatedTask.title}" marked as incomplete`
        );
      }
    } catch (error) {
      console.error(
        "Failed to toggle task:",
        error
      );
      toast.error(
        "Failed to update task"
      );
    }
  };

  const handleDeleteTask = async (
    id: number
  ) => {
    const task = tasks.find(
      t => t.id === id
    );
    try {
      await deleteTask(id);
      setTasks(prev =>
        prev.filter(t => t.id !== id)
      );
      setSelectedIds(prev => {
        const updated = new Set(prev);
        updated.delete(id);
        return updated;
      });
      if (task) {
        toast.success(
          `"${task.title}" deleted`
        );
      }
    } catch (error) {
      console.error(
        "Failed to delete task:",
        error
      );
      toast.error(
        "Failed to delete task"
      );
    }
  };

  const handleStatusChange = (
    id: number,
    status: TaskStatus
  ) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? {
              ...task,
              status,
              completed:
                status === "completed",
              progress:
                status === "completed"
                  ? 100
                  : task.progress,
            }
          : task
      )
    );

    toast.success(
      "Task status updated"
    );
  };

  const handleAddTask = async (taskData: {
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    due_date: string | null;
    estimated_time: string | null;
    project: string | null;
    tags: string[];
    progress: number;
  }) => {
    try {
      const createdTask = await createTask(taskData);
      setTasks(prev => [
        createdTask,
        ...prev
      ]);
      toast.success(
        `Task "${createdTask.title}" created`
      );
      setAddModalOpen(false);
    } catch (error) {
      console.error(
        "Failed to create task:",
        error
      );
      toast.error(
        "Failed to create task"
      );
    }
  };

  const handleEditTask = async (taskData: {
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    due_date: string | null;
    estimated_time: string | null;
    project: string | null;
    tags: string[];
    progress: number;
  }) => {
    if (!editingTask) return;
    try {
      const updatedTask = await updateTask(
        editingTask.id,
        taskData
      );
      setTasks(prev =>
        prev.map(task =>
          task.id === updatedTask.id
            ? updatedTask
            : task
        )
      );
      setEditingTask(null);
      setAddModalOpen(false);
      toast.success(
        `Task "${updatedTask.title}" updated`
      );
    } catch (error) {
      console.error(
        "Failed to update task:",
        error
      );
      toast.error(
        "Failed to update task"
      );
    }
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selectedIds);

    if (ids.length === 0) {
      return;
    }
    try {
      await Promise.all(
        ids.map(id => deleteTask(id))
      );

      setTasks(prev =>
        prev.filter(
          task => !selectedIds.has(task.id)
        )
      );

      setSelectedIds(new Set());

      toast.success(
        `${ids.length} task${
          ids.length > 1 ? "s" : ""
        } deleted`
      );

    } catch (error) {
      console.error(
        "Failed to delete tasks:",
        error
      );

      toast.error(
        "Failed to delete selected tasks"
      );
    }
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

  const handleToggleSelect = (id: number) => {
    setSelectedIds(prev => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id); else s.add(id);
      return s;
    });
  };

if (loading) {
  return (
    <div className="flex items-center justify-center py-20">
      <p className="text-sm text-muted-foreground">
        Loading tasks...
      </p>
    </div>
  );
}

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
