'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { FileText, ShieldCheck, ArrowRight, Hospital } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-hospital-surface flex flex-col items-center justify-center p-6 animate-in fade-in duration-1000">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hospital-blue/10 text-hospital-blue text-xs font-bold uppercase tracking-widest border border-hospital-blue/20">
            <Hospital className="w-3 h-3" />
            Portal SDM Rumah Sakit
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-tight">
              Sistem Manajemen <br/>
              <span className="text-hospital-blue underline decoration-hospital-teal/30 decoration-8 underline-offset-4">Cuti Digital</span>
            </h1>
            <p className="text-lg text-muted-foreground font-medium leading-relaxed max-w-md">
              Digitalisasi pengajuan dan persetujuan cuti pegawai secara transparan, cepat, dan terintegrasi.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/dashboard/staff/request" className="w-full sm:w-auto">
              <Button size="lg" className="h-14 px-8 w-full gap-2 text-base font-bold uppercase tracking-widest shadow-xl shadow-hospital-blue/20">
                Masuk ke Portal <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="pt-8 flex items-center gap-6 justify-center md:justify-start grayscale opacity-50">
             <div className="flex flex-col items-center gap-1">
                <FileText className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Paperless</span>
             </div>
             <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Secure</span>
             </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-hospital-blue/10 rounded-3xl rotate-3 scale-105 blur-xl group-hover:rotate-6 transition-transform duration-500" />
          <div className="relative bg-white p-8 rounded-3xl border border-border shadow-2xl space-y-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-hospital-blue flex items-center justify-center text-white font-black text-xl shadow-lg">
                {user?.name.charAt(0) || 'L'}
              </div>
              <div>
                <p className="font-bold text-slate-900">{user?.name || 'Guest User'}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">{user?.role.replace('_', ' ') || 'Visitor'}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-hospital-blue w-2/3 rounded-full" />
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span>Profil Terverifikasi</span>
                <span>Role: {user?.role}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Status</p>
                <p className="text-sm font-black text-emerald-600 uppercase">Aktif</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Departemen</p>
                <p className="text-sm font-black text-slate-700 truncate">{user?.department.split(',')[0]}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 text-center">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
          &copy; 2024 RS Santa Elisabeth • Leave Management System v1.0
        </p>
      </footer>
    </div>
  );
}
