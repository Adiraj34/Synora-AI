"use client";

import React, { useEffect, useState } from "react";
import { Check, Flame } from "lucide-react";
import { toast } from "sonner";

import api from "@/lib/api";

interface Habit {
  id: number;
  title: string;
  completed: boolean;
  streak: number;
}

interface HabitProgressSectionProps {
  dashboard: {
    habits: {
      completed: number;
      total: number;
      streak: number;
    };
  };
}

const habitColors = [
  "#8B5CF6",
  "#14B8A6",
  "#2563EB",
  "#06B6D4",
];

interface HabitRingProps {
  progress: number;
  color: string;
  size?: number;
}

function HabitRing({
  progress,
  color,
  size = 36,
}: HabitRingProps) {
  const r = size / 2 - 5;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;

  return (
    <svg
      width={size}
      height={size}
      className="flex-shrink-0 -rotate-90"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        className="habit-ring-bg"
      />

      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        className="habit-ring-fill"
        stroke={color}
        strokeDasharray={circ}
        strokeDashoffset={offset}
      />
    </svg>
  );
}

export default function HabitProgressSection({
  dashboard,
}: HabitProgressSectionProps) {

  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  /*
   * Fetch habits belonging to the logged-in user.
   */
  useEffect(() => {
    const loadHabits = async () => {
      try {
        const response = await api.get<Habit[]>("/habits");

        setHabits(response.data);
      } catch (error) {
        console.error("Failed to load habits:", error);

        toast.error("Failed to load habits");
      } finally {
        setLoading(false);
      }
    };

    loadHabits();
  }, []);

  /*
   * Toggle habit completion through the backend.
   */
  const toggleHabit = async (habitId: number) => {
    try {
      const response = await api.patch<Habit>(
        `/habits/${habitId}/toggle`
      );

      const updatedHabit = response.data;

      setHabits((previousHabits) =>
        previousHabits.map((habit) =>
          habit.id === habitId
            ? updatedHabit
            : habit
        )
      );

      if (updatedHabit.completed) {
        toast.success(
          `${updatedHabit.title} completed! 🔥`
        );
      } else {
        toast.success(
          `${updatedHabit.title} marked incomplete`
        );
      }

    } catch (error) {
      console.error("Failed to toggle habit:", error);

      toast.error("Could not update habit");
    }
  };

  /*
   * Calculate today's completion percentage
   * from the habits actually returned by the backend.
   */
  const completedCount = habits.filter(
    (habit) => habit.completed
  ).length;

  const totalHabits = habits.length;

  const progress =
    totalHabits > 0
      ? Math.round(
          (completedCount / totalHabits) * 100
        )
      : 0;

  if (loading) {
    return (
      <div className="card-elevated p-5">
        <p className="text-sm text-muted-foreground">
          Loading habits...
        </p>
      </div>
    );
  }

  return (
    <div className="card-elevated p-5">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">

        <div>
          <h3 className="text-base font-700 text-foreground">
            Today's Habits
          </h3>

          <p className="text-xs text-muted-foreground mt-0.5">
            {completedCount}/{totalHabits} completed today
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-700 text-orange-500">
          <Flame size={14} />

          {dashboard.habits.streak}-day streak
        </div>

      </div>

      {/* Progress */}
      <div className="mb-4">

        <div className="flex justify-between text-xs mb-1.5">

          <span className="text-muted-foreground">
            Daily progress
          </span>

          <span className="font-600 text-foreground">
            {progress}%
          </span>

        </div>

        <div className="h-2 bg-muted rounded-full overflow-hidden">

          <div
            className="h-full rounded-full progress-bar-fill bg-gradient-to-r from-primary to-secondary"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </div>

      {/* No habits */}
      {habits.length === 0 && (
        <div className="py-8 text-center">

          <p className="text-sm text-muted-foreground">
            No habits created yet.
          </p>

          <p className="text-xs text-muted-foreground mt-1">
            Create your first habit to start tracking.
          </p>

        </div>
      )}

      {/* Habit list */}
      <div className="space-y-3">

        {habits.map((habit, index) => {

          const color =
            habitColors[index % habitColors.length];

          const habitProgress = habit.completed
            ? 100
            : 0;

          return (
            <div
              key={habit.id}
              className="flex items-center gap-3"
            >

              <HabitRing
                progress={habitProgress}
                color={color}
              />

              <div className="flex-1 min-w-0">

                <div className="flex items-center justify-between mb-1">

                  <p
                    className={`text-sm font-600 truncate ${
                      habit.completed
                        ? "text-muted-foreground line-through"
                        : "text-foreground"
                    }`}
                  >
                    {habit.title}
                  </p>

                  <div className="flex items-center gap-1 text-xs text-orange-500 ml-2 flex-shrink-0">

                    <Flame size={11} />

                    <span className="font-600">
                      {habit.streak}
                    </span>

                  </div>

                </div>

                <p className="text-xs text-muted-foreground">
                  {habit.completed
                    ? "Completed today"
                    : "Not completed today"}
                </p>

              </div>

              <button
                onClick={() =>
                  toggleHabit(habit.id)
                }
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                  habit.completed
                    ? "bg-green-100 text-green-600 border-2 border-green-300"
                    : "bg-muted text-muted-foreground border-2 border-border hover:border-green-300 hover:bg-green-50"
                }`}
                title={
                  habit.completed
                    ? "Mark as incomplete"
                    : "Mark as complete"
                }
              >

                {habit.completed && (
                  <Check size={14} />
                )}

              </button>

            </div>
          );
        })}

      </div>

    </div>
  );
}