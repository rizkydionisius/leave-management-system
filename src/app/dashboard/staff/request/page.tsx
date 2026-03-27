'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { MOCK_LEAVE_BALANCES } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { User as UserIcon, FileText, Info, CheckCircle2 } from 'lucide-react';
import { LeaveType } from '@/types';
import { cn } from '@/lib/utils';

export default function LeaveRequestPage() {
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  
  // Find balanced for current user
  const userBalances = MOCK_LEAVE_BALANCES.filter(b => b.user_id === user?.id);
  const annualLeave = userBalances.find(b => b.leave_type === 'Cuti Tahunan');
  const bigLeave = userBalances.find(b => b.leave_type === 'Cuti Besar');

  const [formData, setFormData] = useState({
    duration: '',
    startDate: '',
    leaveType: 'Cuti Tahunan' as LeaveType,
    period: '',
  });

  if (!user) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Auto-scroll to top to see success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const selectedBalance = formData.leaveType === 'Cuti Tahunan' ? annualLeave : bigLeave;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-hospital-blue tracking-tight">Formulir Permohonan Cuti</h2>
        <p className="text-sm text-muted-foreground">Silakan lengkapi data permohonan cuti Anda di bawah ini secara akurat.</p>
      </div>

      {submitted && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-6 py-4 rounded-xl flex items-center gap-4 animate-in slide-in-from-top-4 shadow-sm">
          <div className="bg-emerald-500 p-1 rounded-full text-white">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-emerald-900">Permohonan Berhasil Dikirim!</p>
            <p className="text-sm opacity-90">Permohonan cuti Anda telah masuk ke sistem dan menunggu persetujuan dari Kepala Sekretariat RS.</p>
          </div>
        </div>
      )}

      {/* SECTION 1: AUTO-FILLED PROFILE (READ-ONLY) */}
      <Card className="overflow-hidden border-none shadow-md ring-1 ring-black/5">
        <CardHeader className="bg-slate-50 border-b border-border/60 py-4">
          <div className="flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-hospital-blue" />
            <CardTitle className="text-base uppercase tracking-wider font-bold">Identitas Pegawai</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-12 pt-6">
          <div className="space-y-1">
            <Label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80">Nama Lengkap</Label>
            <p className="font-semibold text-foreground border-b border-dotted border-border pb-1">{user.name}</p>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80">Tanggal Mulai Bekerja</Label>
            <p className="font-semibold text-foreground border-b border-dotted border-border pb-1">
              {new Date(user.start_date_of_employment).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80">Unit Kerja / Departemen</Label>
            <p className="font-semibold text-foreground border-b border-dotted border-border pb-1">{user.department}</p>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80">Status Karyawan</Label>
            <p className="font-semibold text-foreground border-b border-dotted border-border pb-1">{user.employee_status}</p>
          </div>
          <div className="space-y-1 md:col-span-1 lg:col-span-2">
            <Label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80">Jabatan</Label>
            <p className="font-semibold text-foreground border-b border-dotted border-border pb-1">{user.position}</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* SECTION 2: INPUT SECTION */}
        <div className="lg:col-span-8">
          <Card className="shadow-lg border-none ring-1 ring-black/5">
            <CardHeader className="bg-slate-50 border-b border-border/60 py-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-hospital-blue" />
                <CardTitle className="text-base uppercase tracking-wider font-bold">Pengajuan Cuti</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="duration" className="text-sm font-bold">Lama Cuti (Hari Kerja)</Label>
                    <div className="relative">
                      <Input 
                        id="duration" 
                        type="number" 
                        placeholder="0" 
                        required 
                        className="pl-4 pr-16 h-12 text-lg font-bold border-2 focus:border-hospital-blue transition-all"
                        value={formData.duration}
                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                      />
                      <span className="absolute right-4 top-3.5 text-xs font-bold text-muted-foreground uppercase">HARI</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="startDate" className="text-sm font-bold">Tanggal Mulai Cuti</Label>
                    <Input 
                      id="startDate" 
                      type="date" 
                      required 
                      className="h-12 border-2 focus:border-hospital-blue transition-all px-4"
                      value={formData.startDate}
                      onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-bold">Jenis Cuti</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['Cuti Tahunan', 'Cuti Besar'].map((type) => (
                      <label 
                        key={type} 
                        className={cn(
                          "flex items-center justify-between px-6 py-4 rounded-xl border-2 cursor-pointer transition-all duration-200 group",
                          formData.leaveType === type 
                            ? "bg-accent border-primary ring-2 ring-primary/20" 
                            : "bg-white border-border hover:border-primary/40 hover:bg-slate-50"
                        )}
                      >
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors",
                                formData.leaveType === type ? "border-primary" : "border-muted-foreground/30"
                            )}>
                                {formData.leaveType === type && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                            </div>
                            <span className={cn(
                                "font-bold tracking-tight",
                                formData.leaveType === type ? "text-primary" : "text-muted-foreground"
                            )}>{type}</span>
                        </div>
                        <input 
                          type="radio" 
                          name="leaveType" 
                          value={type} 
                          className="sr-only"
                          checked={formData.leaveType === type}
                          onChange={() => setFormData({...formData, leaveType: type as LeaveType})}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="period" className="text-sm font-bold">Periode Keperluan / Alasan</Label>
                  <Input 
                    id="period" 
                    placeholder="Masukkan alasan atau detail keperluan cuti..." 
                    required 
                    className="h-12 border-2 focus:border-hospital-blue transition-all px-4"
                    value={formData.period}
                    onChange={(e) => setFormData({...formData, period: e.target.value})}
                  />
                </div>

                <div className="pt-6">
                  <Button type="submit" className="w-full h-14 text-base font-bold uppercase tracking-widest shadow-lg hover:shadow-primary/20 transition-all rounded-xl" size="lg">
                    Kirim Permohonan Cuti
                  </Button>
                  <p className="text-center text-[10px] text-muted-foreground mt-4 italic font-medium">
                    * Dengan menekan tombol di atas, Anda menyatakan bahwa data yang diisi adalah benar dan dapat dipertanggungjawabkan.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* SECTION 3: LEAVE BALANCE INFO (READ-ONLY) */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-md ring-1 ring-primary/20 bg-primary/[0.01] overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10 py-4">
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-hospital-blue" />
                <CardTitle className="text-base uppercase tracking-wider font-bold">Sisa Saldo Cuti</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-border/60 shadow-sm">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Tahun Aktif</span>
                <span className="text-lg font-black text-hospital-blue">{selectedBalance?.year || new Date().getFullYear()}</span>
              </div>
              
              <div className="space-y-3">
                <div className="p-5 bg-white rounded-xl border border-border/60 shadow-sm relative overflow-hidden group">
                  <div className="absolute right-[-10px] bottom-[-10px] opacity-[0.03] group-hover:scale-110 transition-transform">
                    <FileText size={80} />
                  </div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Cuti Terpakai</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-black text-slate-700">{selectedBalance?.taken_days || 0}</p>
                    <p className="text-xs font-bold text-muted-foreground uppercase">HARI</p>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-hospital-blue to-blue-700 text-white rounded-xl shadow-xl shadow-blue-900/10 relative overflow-hidden group">
                  <div className="absolute right-[-10px] bottom-[-10px] opacity-[0.1] group-hover:rotate-12 transition-transform">
                    <Info size={100} />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-2 opacity-80">Saldo Tersisa</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-5xl font-black underline decoration-hospital-teal/40 decoration-4 underline-offset-4 tracking-tighter">
                      {selectedBalance?.remaining_days || 0}
                    </p>
                    <p className="text-sm font-bold opacity-80 uppercase tracking-widest">HARI</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100 mt-6 ring-1 ring-amber-200/50">
                <Info className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                <p className="text-[10px] text-amber-900 leading-relaxed font-medium">
                  <span className="font-bold">Informasi:</span> Saldo di atas adalah sisa hak cuti Anda untuk jenis <span className="underline">{formData.leaveType}</span>. Saldo akan otomatis berkurang setelah permohonan disetujui sepenuhnya oleh SDM.
                </p>
              </div>
            </CardContent>
          </Card>
          
          <div className="px-2">
             <div className="flex items-center gap-3 text-muted-foreground/60 mb-2">
                <div className="h-[1px] flex-1 bg-border" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Bantuan</span>
                <div className="h-[1px] flex-1 bg-border" />
             </div>
             <p className="text-[10px] text-center leading-relaxed">
                Kendala pengisian formulir? <br />Hubungi <span className="font-bold text-hospital-blue underline underline-offset-2">Bagian Sekretariat RS</span> (Ext. 401)
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
