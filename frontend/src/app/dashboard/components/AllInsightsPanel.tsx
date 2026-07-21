import React from 'react';
import { Sparkles, ArrowRight, Zap, Target, Clock } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface AIInsight {
  id: string;
  type: 'focus' | 'habit' | 'deadline';
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  title: string;
  body: string;
  action: string;
  urgency: 'high' | 'medium' | 'low';
}

const insights: AIInsight[] = [
  {
    id: 'insight-1',
    type: 'focus',
    icon: Zap,
    iconColor: 'text-primary',
    iconBg: 'bg-primary/10',
    title: 'Peak focus window in 30 min',
    body: 'Your historical data shows highest concentration between 3–5 PM. Schedule deep work now.',
    action: 'Block time',
    urgency: 'high',
  },
  {
    id: 'insight-2',
    type: 'habit',
    icon: Target,
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-50',
    title: 'Streak at risk',
    body: 'Daily Exercise is incomplete. You have 4 hours before midnight to maintain your 7-day streak.',
    action: 'Log workout',
    urgency: 'high',
  },
  {
    id: 'insight-3',
    type: 'deadline',
    icon: Clock,
    iconColor: 'text-accent',
    iconBg: 'bg-accent/10',
    title: '3 tasks due tomorrow',
    body: 'API Integration Review, Weekly Report, and Design Handoff are due by 9 AM tomorrow.',
    action: 'Review tasks',
    urgency: 'medium',
  },
];

export default function AIInsightsPanel() {
  return (
    <div className="card-elevated p-5 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Sparkles size={14} className="text-white" />
        </div>
        <div>
          <h3 className="text-base font-700 text-foreground">AI Suggestions</h3>
          <p className="text-xs text-muted-foreground">Personalized for today</p>
        </div>
      </div>

      <div className="space-y-3 flex-1">
        {insights.map(insight => {
          const Icon = insight.icon;
          return (
            <div key={insight.id} className="ai-suggestion-card p-3.5">
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg ${insight.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={16} className={insight.iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-600 text-foreground">{insight.title}</p>
                    {insight.urgency === 'high' && (
                      <span className="text-[10px] font-700 text-red-500 bg-red-50 px-1.5 py-0.5 rounded-full border border-red-100">
                        URGENT
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{insight.body}</p>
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

      <div className="mt-4 pt-3 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          AI insights refresh every 15 minutes · <span className="text-primary font-500 cursor-pointer">View all insights</span>
        </p>
      </div>
    </div>
  );
}