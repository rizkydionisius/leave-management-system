'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { 
  FileText, 
  CheckSquare, 
  Users, 
  RefreshCcw,
  LayoutDashboard
} from 'lucide-react';
import { Role } from '@/types';

const Sidebar = () => {
  const { user, switchRole, isLoading } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const navItems = [
    {
      label: 'Request Leave',
      href: '/dashboard/staff/request',
      icon: FileText,
      roles: ['staff'],
    },
    {
      label: 'Review Requests',
      href: '/dashboard/head-secretariat',
      icon: CheckSquare,
      roles: ['kasek_rs'],
    },
    {
      label: 'Final Approvals',
      href: '/dashboard/head-hr',
      icon: Users,
      roles: ['kasie_sdm'],
    },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="flex h-full w-64 flex-col bg-white border-r border-border shrink-0">
      <div className="flex h-16 items-center px-6 border-b border-border">
        <span className="text-xl font-bold text-hospital-blue tracking-tight">
          LMS <span className="text-hospital-teal">Hospital</span>
        </span>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4">
        <div className="mb-6">
          <p className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Main Menu
          </p>
          <nav className="space-y-1">
            {filteredNavItems.length > 0 ? (
              filteredNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                      isActive 
                        ? "bg-accent text-accent-foreground" 
                        : "text-muted-foreground hover:bg-slate-50 hover:text-foreground"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })
            ) : (
              <div className="px-3 py-2 text-xs text-muted-foreground italic">
                No menu items for this role.
              </div>
            )}
          </nav>
        </div>

        {/* Development Role Switcher */}
        <div className="mt-10 pt-6 border-t border-dashed border-border">
          <p className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
            <RefreshCcw className="w-3 h-3" /> Dev Role Switcher
          </p>
          <div className="grid grid-cols-1 gap-2">
            {[
              { id: 'staff' as Role, label: 'Staff' },
              { id: 'kasek_rs' as Role, label: 'Kasek RS' },
              { id: 'kasie_sdm' as Role, label: 'Kasie SDM' },
            ].map((role) => (
              <button
                key={role.id}
                onClick={() => switchRole(role.id)}
                disabled={isLoading}
                className={cn(
                  "text-left px-3 py-2 text-xs font-medium rounded-md border transition-all",
                  user.role === role.id
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-muted-foreground border-border hover:border-primary/50 hover:bg-slate-50 disabled:opacity-50"
                )}
              >
                {role.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground italic px-2">
            * Use this to toggle between profiles for development.
          </p>
        </div>
      </div>

      <div className="p-4 border-t border-border bg-slate-50/50">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-hospital-blue flex items-center justify-center text-white text-xs font-bold ring-2 ring-white shadow-sm">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
            <p className="text-[10px] text-muted-foreground truncate uppercase font-bold tracking-tight">
              {user.role.replace('_', ' ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
