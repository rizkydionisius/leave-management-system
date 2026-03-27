'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, user } = useAuth();

  return (
    <div className="flex h-screen bg-hospital-surface overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {isLoading && (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center transition-opacity">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-hospital-blue border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-medium text-hospital-blue">Switching Profile...</p>
            </div>
          </div>
        )}
        
        <header className="h-16 border-b border-border bg-white flex items-center px-8 shrink-0 justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-medium text-muted-foreground">Portal</h1>
            <span className="text-muted-foreground/30">/</span>
            <span className="text-sm font-semibold text-hospital-blue capitalize">
              {user?.role.replace('_', ' ')} Dashboard
            </span>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="h-8 w-[1px] bg-border mx-2" />
             <span className="text-xs text-muted-foreground font-medium">
                {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
             </span>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
