"use client";

import React, { useEffect, useState } from "react";
import {
  Brain,
  CheckCircle2,
  Circle,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

import api from "@/lib/api";

interface PlanItem {
  id: string;
  time: string;
  title: string;
  type: "task" | "habit" | "schedule" | "break" | "learning";
  status: "done" | "active" | "upcoming";
  duration: string;
  tag: string;
  tagColor: string;
}

export default function SmartDailyPlan() {

  const [planItems, setPlanItems] = useState<PlanItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadDailyPlan = async () => {

      try {

        const response = await api.get<PlanItem[]>(
          "/daily-plan"
        );

        setPlanItems(response.data);

      } catch (error) {

        console.error(
          "Failed to load daily plan:",
          error
        );

        toast.error(
          "Failed to load daily plan"
        );

      } finally {

        setLoading(false);

      }
    };

    loadDailyPlan();

  }, []);

  return (
    <div className="card-elevated p-5 flex flex-col h-full">

      {/* Header */}

      <div className="flex items-center gap-2 mb-4">

        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">

          <Brain
            size={14}
            className="text-white"
          />

        </div>

        <div>

          <h3 className="text-base font-700 text-foreground">
            Smart Daily Plan
          </h3>

          <p className="text-xs text-muted-foreground">
            AI-optimized for today
          </p>

        </div>

      </div>


      {/* Loading */}

      {loading && (

        <div className="flex-1 flex items-center justify-center">

          <p className="text-sm text-muted-foreground">
            Loading your daily plan...
          </p>

        </div>

      )}


      {/* Empty state */}

      {!loading && planItems.length === 0 && (

        <div className="flex-1 flex items-center justify-center">

          <div className="text-center">

            <Brain
              size={28}
              className="mx-auto text-muted-foreground mb-2"
            />

            <p className="text-sm text-muted-foreground">
              No items in your daily plan.
            </p>

            <p className="text-xs text-muted-foreground mt-1">
              Create tasks, habits, or schedules to see them here.
            </p>

          </div>

        </div>

      )}


      {/* Timeline */}

      {!loading && planItems.length > 0 && (

        <div className="flex-1 space-y-1 relative">

          {/* Timeline line */}

          <div className="absolute left-[22px] top-2 bottom-2 w-px bg-border" />


          {planItems.map((item) => (

            <div
              key={item.id}
              className={`flex items-start gap-3 py-2 px-2 rounded-xl transition-colors ${
                item.status === "active"
                  ? "bg-primary/5 border border-primary/15"
                  : "hover:bg-muted/50"
              }`}
            >

              {/* Status icon */}

              <div className="relative z-10 flex-shrink-0 mt-0.5">

                {item.status === "done" ? (

                  <CheckCircle2
                    size={18}
                    className="text-green-500"
                  />

                ) : item.status === "active" ? (

                  <div className="w-[18px] h-[18px] rounded-full border-2 border-primary flex items-center justify-center">

                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />

                  </div>

                ) : (

                  <Circle
                    size={18}
                    className="text-muted-foreground/40"
                  />

                )}

              </div>


              {/* Content */}

              <div className="flex-1 min-w-0">

                <div className="flex items-center gap-2 flex-wrap">

                  <p
                    className={`text-sm font-600 ${
                      item.status === "done"
                        ? "text-muted-foreground line-through"
                        : item.status === "active"
                        ? "text-primary"
                        : "text-foreground"
                    }`}
                  >
                    {item.title}
                  </p>

                  <span
                    className={`text-[10px] font-700 px-1.5 py-0.5 rounded-full ${item.tagColor}`}
                  >
                    {item.tag}
                  </span>

                </div>


                {/* Time */}

                <div className="flex items-center gap-2 mt-0.5">

                  <Clock
                    size={10}
                    className="text-muted-foreground"
                  />

                  <span className="text-xs text-muted-foreground">

                    {item.time}

                    {item.duration !== "--" &&
                      ` · ${item.duration}`}

                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}


      {/* Footer */}

      <div className="mt-3 pt-3 border-t border-border">

        <button
          className="w-full text-xs font-600 text-primary hover:text-primary/80 transition-colors text-center"
        >
          Regenerate plan with AI →
        </button>

      </div>

    </div>
  );
}