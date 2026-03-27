'use client';

import React from 'react';
import { LeaveRequest, RequestStatus } from '@/types';
import { MOCK_USERS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Check, X, Clock, AlertCircle } from 'lucide-react';

interface RequestTableProps {
  requests: LeaveRequest[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  title: string;
}

const StatusBadge = ({ status }: { status: RequestStatus }) => {
  const configs = {
    pending_kasek: { label: 'Menunggu Kasek', classes: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock },
    pending_kasie: { label: 'Menunggu SDM', classes: 'bg-blue-100 text-blue-700 border-blue-200', icon: Clock },
    approved: { label: 'Disetujui', classes: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: Check },
    rejected: { label: 'Ditolak', classes: 'bg-rose-100 text-rose-700 border-rose-200', icon: X },
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border", config.classes)}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
};

export const RequestTable = ({ requests, onApprove, onReject, title }: RequestTableProps) => {
  return (
    <div className="bg-white rounded-xl border border-border shadow-md overflow-hidden animate-in fade-in duration-700">
      <div className="px-6 py-4 border-b border-border bg-slate-50/50">
        <h3 className="font-bold text-hospital-blue uppercase tracking-wider text-sm">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-slate-50/30">
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Pegawai</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Detail Cuti</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Tanggal</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {requests.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground italic">
                  Tidak ada permohonan yang perlu diproses.
                </td>
              </tr>
            ) : (
              requests.map((req) => {
                const user = MOCK_USERS.find(u => u.id === req.user_id);
                return (
                  <tr key={req.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-foreground group-hover:text-hospital-blue transition-colors">{user?.name}</span>
                        <span className="text-[10px] text-muted-foreground uppercase font-medium">{user?.position}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold">{req.leave_type}</span>
                        <span className="text-xs text-muted-foreground italic">"{req.period}"</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {req.duration_days} Hari <br/>
                      <span className="text-[10px] text-muted-foreground">{new Date(req.start_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      {req.status === 'pending_kasek' || req.status === 'pending_kasie' ? (
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="primary" 
                            size="sm" 
                            className="bg-emerald-500 hover:bg-emerald-600 h-8 px-4 font-bold uppercase text-[10px] tracking-widest"
                            onClick={() => onApprove(req.id)}
                          >
                            Setujui
                          </Button>
                          <Button 
                            variant="danger" 
                            size="sm" 
                            className="h-8 px-4 font-bold uppercase text-[10px] tracking-widest"
                            onClick={() => onReject(req.id)}
                          >
                            Tolak
                          </Button>
                        </div>
                      ) : (
                        <span className="text-[10px] font-bold text-muted-foreground/50 uppercase italic tracking-widest">Selesai</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
