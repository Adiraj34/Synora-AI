import api from "@/lib/api";

export interface Task {
  id: number;

  title: string;

  description: string | null;

  priority:
    | "critical"
    | "high"
    | "medium"
    | "low";

  status:
    | "todo"
    | "inprogress"
    | "completed"
    | "blocked";

  due_date: string | null;
  tags: string[];
  estimated_time: string | null;
  progress: number;
  project: string | null;
  completed: boolean;
  created_at: string | null;
  updated_at: string | null;
}


export interface TaskCreate {
  title: string;

  description?: string;

  priority:
    | "critical"
    | "high"
    | "medium"
    | "low";

  status:
    | "todo"
    | "inprogress"
    | "completed"
    | "blocked";

  due_date?: string | null;
  tags?: string[];
  estimated_time?: string | null;
  progress?: number;
  project?: string | null;
}


export const getTasks = async (): Promise<Task[]> => {
  const response = await api.get<Task[]>(
    "/tasks"
  );
  return response.data;
};


export const createTask = async (
  task: TaskCreate
): Promise<Task> => {
  const response = await api.post<Task>(
    "/tasks",
    task
  );

  return response.data;
};


export const updateTask = async (
  taskId: number,
  task: TaskCreate
): Promise<Task> => {
  const response = await api.put<Task>(
    `/tasks/${taskId}`,
    task
  );

  return response.data;
};


export const deleteTask = async (
  taskId: number
) => {
  const response = await api.delete(
    `/tasks/${taskId}`
  );

  return response.data;
};


export const toggleTask = async (
  taskId: number
): Promise<Task> => {
  const response = await api.patch<Task>(
    `/tasks/${taskId}/toggle`
  );

  return response.data;
};


export const updateTaskProgress = async (
  taskId: number,
  progress: number
): Promise<Task> => {
  const response = await api.patch<Task>(
    `/tasks/${taskId}/progress`,
    {
      progress,
    }
  );

  return response.data;
};


export const updateTaskStatus = async (
  taskId: number,
  status: Task["status"]
): Promise<Task> => {
  const response = await api.patch<Task>(
    `/tasks/${taskId}/status`,
    {
      status,
    }
  );

  return response.data;
};