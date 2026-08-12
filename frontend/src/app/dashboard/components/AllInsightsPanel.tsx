"use client";

import React, { useEffect, useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Target,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

import api from "@/lib/api";

interface AIInsight {
  id: string;
  type: "focus" | "habit" | "deadline";
  title: string;
  body: string;
  action: string;
  urgency: "high" | "medium" | "low";
}

export default function AIInsightsPanel() {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInsights = async () => {
      try {
        const response = await api.get<AIInsight[]>(
          "/insights"
        );

        setInsights(response.data);
      } catch (error) {
        console.error(
          "Failed to load insights:",
          error
        );

        toast.error("Failed to load AI insights");
      } finally {
        setLoading(false);
      }
    };

    loadInsights();
  }, []);

  const getIcon = (type: AIInsight["type"]) => {
    switch (type) {
      case "habit":
        return Target;

      case "deadline":
        return Clock;

      case "focus":
      default:
        return Zap;
    }
  };

  const getIconColor = (type: AIInsight["type"]) => {
    switch (type) {
      case "habit":
        return "text-orange-500";

      case "deadline":
        return "text-accent";

      case "focus":
      default:
        return "text-primary";
    }
  };

  const getIconBg = (type: AIInsight["type"]) => {
    switch (type) {
      case "habit":
        return "bg-orange-50";

      case "deadline":
        return "bg-accent/10";

      case "focus":
      default:
        return "bg-primary/10";
    }
  };

  if (loading) {
    return (
      <div className="card-elevated p-5 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Sparkles
              size={14}
              className="text-white"
            />
          </div>

          <div>
            <h3 className="text-base font-700 text-foreground">
              AI Suggestions
            </h3>

            <p className="text-xs text-muted-foreground">
              Personalized for today
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          Loading insights...
        </p>
      </div>
    );
  }

  return (
    <div className="card-elevated p-5 flex flex-col h-full">

      {/* Header */}
      <div className="flex items-center gap-2 mb-4">

        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Sparkles
            size={14}
            className="text-white"
          />
        </div>

        <div>
          <h3 className="text-base font-700 text-foreground">
            AI Suggestions
          </h3>

          <p className="text-xs text-muted-foreground">
            Personalized for today
          </p>
        </div>

      </div>

      {/* Empty state */}
      {insights.length === 0 && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">

            <Sparkles
              size={28}
              className="mx-auto text-muted-foreground mb-2"
            />

            <p className="text-sm text-muted-foreground">
              No suggestions right now.
            </p>

            <p className="text-xs text-muted-foreground mt-1">
              You're all caught up!
            </p>

          </div>
        </div>
      )}

      {/* Insights */}
      {insights.length > 0 && (
        <div className="space-y-3 flex-1">

          {insights.map((insight) => {

            const Icon = getIcon(insight.type);

            return (
              <div
                key={insight.id}
                className="ai-suggestion-card p-3.5"
              >

                <div className="flex items-start gap-3">

                  {/* Icon */}
                  <div
                    className={`w-8 h-8 rounded-lg ${getIconBg(
                      insight.type
                    )} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon
                      size={16}
                      className={getIconColor(
                        insight.type
                      )}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">

                    <div className="flex items-center gap-2 mb-0.5">

                      <p className="text-sm font-600 text-foreground">
                        {insight.title}
                      </p>

                      {insight.urgency === "high" && (
                        <span className="text-[10px] font-700 text-red-500 bg-red-50 px-1.5 py-0.5 rounded-full border border-red-100">
                          URGENT
                        </span>
                      )}

                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {insight.body}
                    </p>

                    <button className="flex items-center gap-1 text-xs font-600 text-primary mt-2 hover:text-primary/80 transition-colors">
                      {insight.action}
                      <ArrowRight size={11} />
                    </button>

                  </div>

                </div>

              </div>
            );
          })}

        </div>
      )}

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-border">

        <p className="text-xs text-muted-foreground text-center">
          Personalized from your current activity
        </p>

      </div>

    </div>
  );
}