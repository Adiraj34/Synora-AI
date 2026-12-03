'use client';
import React, {
  useState,
  useMemo,
} from 'react';

import UpdateProgressModal from "../../components/UpdateProgressModal";
import {
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
  updateTaskProgress,
  updateTaskStatus,
  TaskCreate,
  Task,
} from "@/services/task.service";
import { useTasks } from '@/context/TaskContext';
import { Plus, CheckSquare } from 'lucide-react';
import { toast } from 'sonner';
import TaskFiltersBar from './TaskFiltersBar';
import TaskList from './TaskList';
import AddTaskModal from './AddTaskModal';
import BulkActionBar from './BulkActionBar';
import TaskStatsRow from './TaskStatsRow';

export type { Task } from '@/services/task.service';

export type TaskPriority = Task['priority'];

export type TaskStatus = Task['status'];

export default function TaskManagementContent() {
  const {
    tasks,
    setTasks,
    loading,
  } = useTasks();

  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterProject, setFilterProject] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('dueDate');

  const [selectedIds, setSelectedIds] = useState<Set<number>>(
    new Set()
  );
  const [bulkProcessing, setBulkProcessing] = useState(false);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [progressTask, setProgressTask] = useState<Task | null>(null);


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

  const handleProgressUpdate = async (
  progress: number
) => {
  if (!progressTask) {
    return;
  }

  try {
    const updatedTask =
      await updateTaskProgress(
        progressTask.id,
        progress
      );

    setTasks(prev =>
      prev.map(task =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );

    setProgressTask(null);

    toast.success(
      "Progress updated successfully"
    );

  } catch (error) {
    console.error(
      "Failed to update progress:",
      error
    );

    toast.error(
      "Failed to update progress"
    );

    throw error;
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

  const handleStatusChange = async (
  id: number,
  status: TaskStatus
) => {
  try {
    const updatedTask =
      await updateTaskStatus(
        id,
        status
      );
    setTasks(prev =>
      prev.map(task =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );
    toast.success(
      "Task status updated"
    );
  } catch (error) {
    console.error(
      "Failed to update task status:",
      error
    );
    toast.error(
      "Failed to update task status"
    );
  }
};

  const handleAddTask = async (
  taskData: TaskCreate
) => {
  try {
    const createdTask = await createTask(
      taskData
    );

    setTasks(prev => [
      createdTask,
      ...prev,
    ]);

    setAddModalOpen(false);

    toast.success(
      `Task "${createdTask.title}" created`
    );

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

  if (ids.length === 0 || bulkProcessing) {
    return;
  }

  setBulkProcessing(true);

  try {
    const results = await Promise.allSettled(
      ids.map(id => deleteTask(id))
    );

    const successfulIds = new Set<number>();
    const failedIds = new Set<number>();

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        successfulIds.add(ids[index]);
      } else {
        failedIds.add(ids[index]);

        console.error(
          `Failed to delete task ${ids[index]}:`,
          result.reason
        );
      }
    });

    setTasks(prev =>
      prev.filter(
        task => !successfulIds.has(task.id)
      )
    );

    setSelectedIds(prev =>
      new Set(
        Array.from(prev).filter(
          id => !successfulIds.has(id)
        )
      )
    );

    if (successfulIds.size > 0) {
      toast.success(
        `${successfulIds.size} task(s) deleted successfully`
      );
    }

    if (failedIds.size > 0) {
      toast.error(
        `Failed to delete ${failedIds.size} task(s)`
      );
    }

  } catch (error) {
    console.error(
      'Bulk deletion failed:',
      error
    );

    toast.error('Bulk deletion failed');

  } finally {
    setBulkProcessing(false);
  }
};



const handleBulkStatusChange = async (
  status: TaskStatus
) => {
  const ids = Array.from(selectedIds);

  if (ids.length === 0 || bulkProcessing) {
    return;
  }

  setBulkProcessing(true);

  try {
    const results = await Promise.allSettled(
      ids.map(id =>
        updateTaskStatus(id, status)
      )
    );

    const updatedTasks = new Map<number, Task>();
    const failedIds = new Set<number>();

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        updatedTasks.set(
          result.value.id,
          result.value
        );
      } else {
        failedIds.add(ids[index]);

        console.error(
          `Failed to update task ${ids[index]}:`,
          result.reason
        );
      }
    });

    setTasks(prev =>
      prev.map(task =>
        updatedTasks.get(task.id) ?? task
      )
    );

    setSelectedIds(prev =>
      new Set(
        Array.from(prev).filter(
          id => !updatedTasks.has(id)
        )
      )
    );

    if (updatedTasks.size > 0) {
      toast.success(
        `${updatedTasks.size} task(s) marked as ${status}`
      );
    }

    if (failedIds.size > 0) {
      toast.error(
        `Failed to update ${failedIds.size} task(s)`
      );
    }

  } catch (error) {
    console.error(
      'Bulk status update failed:',
      error
    );

    toast.error('Bulk status update failed');

  } finally {
    setBulkProcessing(false);
  }
};



const handleSelectAll = () => {
  setSelectedIds(prev => {
    const updated = new Set(prev);

    const allVisibleSelected =
      filteredTasks.length > 0 &&
      filteredTasks.every(task =>
        prev.has(task.id)
      );

    filteredTasks.forEach(task => {
      if (allVisibleSelected) {
        updated.delete(task.id);
      } else {
        updated.add(task.id);
      }
    });

    return updated;
  });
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
            {tasks.filter(t => t.status === 'completed').length} of {tasks.length} tasks completed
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
        processing={bulkProcessing}
      />

      {/* Task list */}
      {/* Task list */}
      <TaskList
        tasks={filteredTasks}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onSelectAll={handleSelectAll}
        onToggleComplete={handleToggleComplete}
        onDelete={handleDeleteTask}
        onStatusChange={handleStatusChange}
        onEdit={(task) => {
          setEditingTask(task);
          setAddModalOpen(true);
        }}
        onUpdateProgress={(task) => setProgressTask(task)}
        allSelected={
  filteredTasks.length > 0 &&
  filteredTasks.every(task =>
    selectedIds.has(task.id)
  )
}
      />

      {/* Add / Edit modal */}
      <AddTaskModal
        open={addModalOpen}
        onClose={() => { setAddModalOpen(false); setEditingTask(null); }}
        onSubmit={editingTask ? handleEditTask : handleAddTask}
        editingTask={editingTask}
        existingProjects={projects}
      />

      <UpdateProgressModal
        open={progressTask !== null}
        progress={progressTask?.progress ?? 0}
        taskTitle={progressTask?.title ?? ""}
        onClose={() => setProgressTask(null)}
        onSave={handleProgressUpdate}
      />
    </div>
  );
}
