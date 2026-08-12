import api from "@/lib/api";

export interface Schedule {
  id: number;
  title: string;
  description: string | null;
  date: string;
  start_time: string;
  end_time: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface ScheduleCreate {
  title: string;
  description?: string;
  date: string;
  start_time: string;
  end_time: string;
}

export const getSchedules = async () => {
  const response = await api.get<Schedule[]>("/schedule");
  return response.data;
};

export const createSchedule = async (
  schedule: ScheduleCreate
) => {
  const response = await api.post<Schedule>(
    "/schedule",
    schedule
  );
  return response.data;
};

export const updateSchedule = async (
  scheduleId: number,
  schedule: ScheduleCreate
) => {
  const response = await api.put<Schedule>(
    `/schedule/${scheduleId}`,
    schedule
  );
  return response.data;
};

export const deleteSchedule = async (
  scheduleId: number
) => {
  const response = await api.delete(
    `/schedule/${scheduleId}`
  );
  return response.data;
};

export const toggleSchedule = async (
  scheduleId: number
) => {
  const response = await api.patch<Schedule>(
    `/schedule/${scheduleId}/toggle`
  );
  return response.data;
};