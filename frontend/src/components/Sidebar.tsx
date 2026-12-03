'use client';
import React from 'react';
import Link from 'next/link';
import AppLogo from './ui/AppLogo';
import { logout } from '@/lib/auth';
import {
  LayoutDashboard,
  CheckSquare,
  Flame,
  Calendar,
  BookOpen,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'nav-dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'nav-tasks', label: 'Tasks', icon: CheckSquare, href: '/task-management' },
  { id: 'nav-habits', label: 'Habit Tracker', icon: Flame, href: '/dashboard' },
  { id: 'nav-schedule', label: 'Schedule', icon: Calendar, href: '/dashboard' },
  { id: 'nav-learning', label: 'Learning Tracker', icon: BookOpen, href: '/dashboard' },
  { id: 'nav-analytics', label: 'Analytics', icon: BarChart3, href: '/dashboard' },
];

const bottomItems: NavItem[] = [
  { id: 'nav-settings', label: 'Settings', icon: Settings, href: '/dashboard' },
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onMobileClose: () => void;
  activeRoute: string;
  taskCount: number;
}

export default function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onMobileClose,
  activeRoute,
  taskCount,
}: SidebarProps)  {
  console.log("SIDEBAR COMPONENT DEBUG", {
  activeRoute,
  taskCount,
});
const isActive = (item: NavItem) => {
  switch (item.id) {
    case 'nav-dashboard':
      return activeRoute === '/dashboard';

    case 'nav-tasks':
      return activeRoute === '/task-management';

    default:
      return false;
  }
};

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`
          hidden lg:flex flex-col h-full bg-card border-r border-border sidebar-transition flex-shrink-0 relative z-30
          ${collapsed ? 'w-16' : 'w-60'}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center h-16 border-b border-border flex-shrink-0 ${collapsed ? 'justify-center px-3' : 'px-5 gap-3'}`}>
          <div className="flex items-center gap-2 min-w-0">
            <AppLogo size={32} />
            {!collapsed && (
              <span className="font-bold text-base text-foreground tracking-tight whitespace-nowrap">
                Synora AI
              </span>
            )}
          </div>
        </div>

        {/* AI badge */}
        {!collapsed && (
          <div className="mx-4 mt-3 mb-1">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-primary/8 to-accent/8 border border-primary/15">
              <Sparkles size={14} className="text-primary flex-shrink-0" />
              <span className="text-xs font-600 text-primary">AI Copilot Active</span>
            </div>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 nav-item-hover relative group
                  ${active ? 'nav-active font-600' : 'text-muted-foreground'}
                  ${collapsed ? 'justify-center' : ''}
                `}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} className={active ? 'text-primary' : ''} />
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.id === 'nav-tasks' && (
                      <span className="text-xs font-600 bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                        {taskCount}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.id === 'nav-tasks' && taskCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
                )}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-foreground text-background text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50">
                    {item.label}
                    {item.id === 'nav-tasks' && (
                      <span className="ml-1 text-primary">({taskCount})</span>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom items */}
        <div className="px-2 py-2 border-t border-border space-y-0.5">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 nav-item-hover text-muted-foreground group relative ${collapsed ? 'justify-center' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} />
                {!collapsed && <span>{item.label}</span>}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-foreground text-background text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}

          {/* Logout */}
         <button
            type="button"
            onClick={logout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 text-red-500 hover:bg-red-50 transition-colors group relative ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-foreground text-background text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                Logout
              </div>
            )}
          </button>

          {/* Collapse toggle */}
          <button
            onClick={onToggleCollapse}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 nav-item-hover text-muted-foreground ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : (
              <>
                <ChevronLeft size={18} />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border flex flex-col lg:hidden
          transform transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-border">
          <div className="flex items-center gap-2">
            <AppLogo size={32} />
            <span className="font-bold text-base text-foreground tracking-tight">Synora AI</span>
          </div>
          <button
            onClick={onMobileClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            return (
              <Link
                key={`mobile-${item.id}`}
                href={item.href}
                onClick={onMobileClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 nav-item-hover
                  ${active ? 'nav-active font-600' : 'text-muted-foreground'}
                `}
              >
                <Icon size={18} className={active ? 'text-primary' : ''} />
                <span className="flex-1">{item.label}</span>
                {item.id === 'nav-tasks' && (
                  <span className="text-xs font-600 bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                    {taskCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-3 border-t border-border space-y-0.5">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={`mobile-bottom-${item.id}`}
                href={item.href}
                onClick={onMobileClose}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 nav-item-hover text-muted-foreground"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}