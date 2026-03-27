'use client';

import React, { useState } from 'react';
import { MOCK_LEAVE_REQUESTS } from '@/lib/mock-data';
import { RequestTable } from '@/components/RequestTable';
import { CheckCircle2, History as HistoryIcon, Clock } from 'lucide-react';

export default function KasekApprovalPage() {
  const [requests, setRequests] = useState(MOCK_LEAVE_REQUESTS);
  
  const pendingRequests = requests.filter(r => r.status === 'pending_kasek');
  const processedRequests = requests.filter(r => r.status !== 'pending_kasek');

  const handleApprove = (id: string) => {
    setRequests(prev => prev.map(r => 
      r.id === id ? { ...r, status: 'pending_kasie' } : r
    ));
  };

  const handleReject = (id: string) => {
    setRequests(prev => prev.map(r => 
      r.id === id ? { ...r, status: 'rejected' } : r
    ));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-hospital-blue tracking-tight">Persetujuan Kepala Sekretariat RS</h2>
        <p className="text-sm text-muted-foreground">Tinjau dan proses permohonan cuti pegawai sebelum diteruskan ke Bagian SDM.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-amber-50 border border-amber-100 p-6 rounded-xl shadow-sm ring-1 ring-amber-200/50">
          <div className="flex items-center gap-3 mb-2 text-amber-600">
            <Clock className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Perlu Diproses</span>
          </div>
          <p className="text-4xl font-black text-amber-700 tracking-tighter">{pendingRequests.length}</p>
        </div>
        
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl shadow-sm ring-1 ring-emerald-200/50">
          <div className="flex items-center gap-3 mb-2 text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Diteruskan ke SDM</span>
          </div>
          <p className="text-4xl font-black text-emerald-700 tracking-tighter">
            {requests.filter(r => r.status === 'pending_kasie' || r.status === 'approved').length}
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl shadow-sm ring-1 ring-slate-300/30">
          <div className="flex items-center gap-3 mb-2 text-slate-500">
            <HistoryIcon className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Total Selesai</span>
          </div>
          <p className="text-4xl font-black text-slate-600 tracking-tighter">{processedRequests.length}</p>
        </div>
      </div>

      <RequestTable 
        title="Daftar Permohonan Menunggu Persetujuan"
        requests={pendingRequests} 
        onApprove={handleApprove} 
        onReject={handleReject} 
      />

      <div className="pt-4">
        <RequestTable 
          title="Riwayat Pemrosesan Terbaru"
          requests={processedRequests.slice(0, 5).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())} 
          onApprove={() => {}} 
          onReject={() => {}} 
        />
      </div>
    </div>
  );
}
