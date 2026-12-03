'use client';
import React, { useState } from 'react';
import { Menu, Search, Bell, ChevronDown, Sparkles, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { logout } from '@/lib/auth';


interface TopbarProps {
  onMobileMenuOpen: () => void;
  sidebarCollapsed: boolean;
  score: number;
  userName: string;
  userEmail: string;
}

const notifications = [
  { id: 'notif-1', title: 'Habit streak at risk', desc: 'Complete "Morning Meditation" to keep your 14-day streak', time: '5m ago', unread: true, type: 'warning' },
  { id: 'notif-2', title: 'Task deadline approaching', desc: '"Q3 Product Roadmap" is due in 2 hours', time: '12m ago', unread: true, type: 'alert' },
  { id: 'notif-3', title: 'AI Productivity Score', desc: 'Your current productivity score is available on your dashboard.',time: '1h ago',unread: false,type: 'success'},
  { id: 'notif-4', title: 'Weekly learning goal achieved', desc: 'You hit 12 hours of study this week. Goal: 10h', time: '3h ago', unread: false, type: 'success' },
];

export default function Topbar({
  onMobileMenuOpen,
  score,
  userName,
  userEmail,
}: TopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const unreadCount = notifications.filter(n => n.unread).length;
  const formattedUserName = userName
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase()) || 'User';

  return (
    <header className="h-16 bg-card border-b border-border flex items-center px-4 lg:px-6 gap-4 flex-shrink-0 relative z-20">
      {/* Mobile menu */}
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
      >
        <Menu size={20} className="text-muted-foreground" />
      </button>

      {/* Search */}
      <div className={`flex-1 max-w-md relative transition-all duration-200 ${searchFocused ? 'max-w-lg' : ''}`}>
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search tasks, habits, notes… (⌘K)"
          className="w-full pl-9 pr-4 py-2 text-sm bg-muted rounded-xl border border-transparent focus:border-primary focus:bg-card focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-muted-foreground"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* AI badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-primary/8 to-accent/8 border border-primary/15 mr-2">
          <Sparkles size={14} className="text-primary" />
          <span className="text-xs font-600 text-primary">
          Score: {score}
          </span>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-muted transition-colors"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? (
            <Sun size={20} className="text-amber-400" />
          ) : (
            <Moon size={20} className="text-muted-foreground" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(prev => !prev); setProfileOpen(false); }}
            className="relative p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <Bell size={20} className="text-muted-foreground" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 card-elevated animate-scale-in z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <span className="font-600 text-sm text-foreground">Notifications</span>
                <span className="text-xs text-muted-foreground">{unreadCount} unread</span>
              </div>
              <div className="max-h-72 overflow-y-auto scrollbar-thin divide-y divide-border">
                {notifications.map(n => (
                  <div key={n.id} className={`px-4 py-3 hover:bg-muted/50 transition-colors cursor-pointer ${n.unread ? 'bg-primary/2' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.type === 'warning' ? 'bg-amber-400' : n.type === 'alert' ? 'bg-red-400' : 'bg-green-400'}`} />
                      <div className="min-w-0">
                        <p className="text-sm font-600 text-foreground truncate">{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.desc}</p>
                        <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-border">
                <button className="text-xs font-600 text-primary hover:text-primary/80 transition-colors w-full text-center">
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setProfileOpen(prev => !prev); setNotifOpen(false); }}
            className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-muted transition-colors"
          >
            <div className="w-8 h-8 rounded-full gradient-primary-bg flex items-center justify-center text-white text-sm font-700 flex-shrink-0">
              {userName
              .trim()
              .split(/\s+/)
              .filter(Boolean)
              .map((part) => part[0])
              .join('')
              .slice(0, 2)
              .toUpperCase() || 'U'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-600 text-foreground leading-tight">
                {formattedUserName}
              </p>
              <p className="text-xs text-muted-foreground">
                Synora AI User
              </p>
            </div>
            <ChevronDown size={16} className="text-muted-foreground hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 card-elevated animate-scale-in z-50">
              <div className="px-4 py-3 border-b border-border">
                <p className="font-600 text-sm text-foreground">
                  {userName}
                </p>
                <p className="text-xs text-muted-foreground">
                { userEmail}
                </p>
              </div>
              <div className="py-1">
                {[
                  { id: 'prof-profile', label: 'View Profile', icon: '👤' },
                  { id: 'prof-settings', label: 'Settings', icon: '⚙️' },
                  { id: 'prof-billing', label: 'Billing & Plan', icon: '💳' },
                ].map(item => (
                  <button key={item.id} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors">
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
              <div className="border-t border-border py-1">
                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                >
                  <span>🚪</span>
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(notifOpen || profileOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setNotifOpen(false); setProfileOpen(false); }}
        />
      )}
    </header>
  );
}