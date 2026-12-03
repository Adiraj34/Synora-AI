"use client";
import React, { useEffect, useState } from "react";
import {
  Calendar,
  ChevronRight,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import AddScheduleModal from "./AddScheduleModal";

import { DashboardData } from "@/types/dashboard";
import { useDashboard } from "@/context/DashboardContext";
import {
  getSchedules,
  Schedule,
} from "@/services/schedule.service";

interface UpcomingScheduleProps {
  dashboard: DashboardData;
  addModalOpen: boolean;
  onOpenAddModal: () => void;
  onCloseAddModal: () => void;
}

export default function UpcomingSchedule({
  dashboard,
  addModalOpen,
  onOpenAddModal,
  onCloseAddModal,
}: UpcomingScheduleProps) {

  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const { refreshDashboard } = useDashboard();
  const handleScheduleCreated = (
  schedule: Schedule
) => {
  setSchedules(prev => [
    ...prev.filter(item => item.id !== schedule.id),
    schedule,
  ]);

  void refreshDashboard();
};

  /*
   * Load schedules belonging to the
   * currently logged-in user.
   */
  useEffect(() => {
    const loadSchedules = async () => {
      try {
        const data = await getSchedules();

        setSchedules(prev => {
          const merged = new Map(
            data.map(schedule => [schedule.id, schedule])
          );

          prev.forEach(schedule => {
            merged.set(schedule.id, schedule);
          });

          return Array.from(merged.values());
        });
      } catch (error) {
        console.error(
          "Failed to load schedules:",
          error
        );

        toast.error(
          "Failed to load schedule"
        );
      } finally {
        setLoading(false);
      }
    };

    loadSchedules();
  }, []);

  /*
   * Convert backend date into a readable date.
   */
  const formatDate = (date: string) => {
    const scheduleDate = new Date(
      `${date}T00:00:00`
    );

    const today = new Date();

    const tomorrow = new Date();
    tomorrow.setDate(
      today.getDate() + 1
    );

    if (
      scheduleDate.toDateString() ===
      today.toDateString()
    ) {
      return "Today";
    }

    if (
      scheduleDate.toDateString() ===
      tomorrow.toDateString()
    ) {
      return "Tomorrow";
    }

    return scheduleDate.toLocaleDateString(
      "en-US",
      {
        month: "short",
        day: "numeric",
      }
    );
  };

  /*
   * Group schedules by date.
   */
  const grouped =
    schedules.reduce<
      Record<string, Schedule[]>
    >((acc, schedule) => {

      const date =
        formatDate(schedule.date);

      if (!acc[date]) {
        acc[date] = [];
      }

      acc[date].push(schedule);

      return acc;

    }, {});

  if (loading && !addModalOpen) {
    return (
      <div className="card-elevated p-5 flex flex-col h-full">
        <h3 className="text-base font-700 text-foreground">
          Upcoming Schedule
        </h3>

        <p className="text-xs text-muted-foreground mt-2">
          Loading schedule...
        </p>
      </div>
    );
  }

  return (
    <div className="card-elevated p-5 flex flex-col h-full">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">

        <div>

          <h3 className="text-base font-700 text-foreground">
            Upcoming Schedule
          </h3>

          <p className="text-xs text-muted-foreground mt-0.5">
            {dashboard.schedule.pending} pending events
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
          title="Add time slot"
        >
          <Plus size={16} />
        </button>

        <Calendar
          size={18}
          className="text-muted-foreground"
        />

      </div>

      {/* Empty state */}
      {schedules.length === 0 && (
        <div className="flex-1 flex items-center justify-center">

          <div className="text-center">

            <Calendar
              size={28}
              className="mx-auto text-muted-foreground mb-2"
            />

            <p className="text-sm text-muted-foreground">
              No upcoming schedules
            </p>

            <p className="text-xs text-muted-foreground mt-1">
              Your upcoming events will appear here.
            </p>

          </div>

        </div>
      )}

      {/* Schedule list */}
      {schedules.length > 0 && (
        <div className="flex-1 space-y-4 overflow-y-auto scrollbar-thin">

          {Object.entries(grouped).map(
            ([date, dateSchedules]) => (

              <div
                key={`sched-date-${date}`}
              >

                <p className="text-xs font-700 text-muted-foreground uppercase tracking-wider mb-2">
                  {date}
                </p>

                <div className="space-y-2">

                  {dateSchedules.map(
                    (schedule) => (

                      <div
                        key={schedule.id}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group"
                      >

                        {/* Timeline indicator */}
                        <div
                          className={`w-1 h-full min-h-[40px] rounded-full flex-shrink-0 ${
                            schedule.completed
                              ? "bg-green-500"
                              : "bg-primary"
                          }`}
                        />

                        <div className="flex-1 min-w-0">

                          <p
                            className={`text-sm font-600 truncate ${
                              schedule.completed
                                ? "text-muted-foreground line-through"
                                : "text-foreground"
                            }`}
                          >
                            {schedule.title}
                          </p>

                          <div className="flex items-center gap-2 mt-1">

                            <span className="text-xs text-muted-foreground">
                              {schedule.start_time}
                              {" - "}
                              {schedule.end_time}
                            </span>

                          </div>

                          {schedule.description && (
                            <p className="text-xs text-muted-foreground mt-1 truncate">
                              {schedule.description}
                            </p>
                          )}

                        </div>

                        <ChevronRight
                          size={14}
                          className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5"
                        />

                      </div>

                    )
                  )}

                </div>

              </div>

            )
          )}

        </div>
      )}

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-border">

        <button
          className="w-full text-xs font-600 text-primary hover:text-primary/80 transition-colors text-center"
        >
          View full calendar →
        </button>

      </div>
      <AddScheduleModal
        open={addModalOpen}
        onClose={onCloseAddModal}
        onCreated={handleScheduleCreated}
      />
    </div>
  );
}