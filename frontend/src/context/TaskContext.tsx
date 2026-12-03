
'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
  Dispatch,
  SetStateAction,
} from 'react';

import {
  getTasks,
  Task,
} from '@/services/task.service';

import { toast } from 'sonner';

interface TaskContextType {
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
  taskCount: number;
  loading: boolean;
  refreshTasks: () => Promise<void>;
}

const TaskContext = createContext<
  TaskContextType | undefined
>(undefined);

export function TaskProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshTasks = useCallback(async () => {
    setLoading(true);

    try {
      const data = await getTasks();

      setTasks(data);

    } catch (error) {
      console.error(
        'Failed to load tasks:',
        error
      );

      toast.error('Failed to load tasks');

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshTasks();
  }, [refreshTasks]);

  const taskCount = tasks.length;

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        taskCount,
        loading,
        refreshTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (context === undefined) {
    throw new Error(
      'useTasks must be used within a TaskProvider'
    );
  }

  return context;
}
