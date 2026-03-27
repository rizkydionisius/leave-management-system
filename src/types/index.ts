export type Role = 'staff' | 'kasek_rs' | 'kasie_sdm';

export interface User {
  id: string;
  name: string;
  role: Role;
  start_date_of_employment: string;
  department: string;
  employee_status: string;
  position: string;
}

export type LeaveType = 'Cuti Tahunan' | 'Cuti Besar';

export interface LeaveBalance {
  id: string;
  user_id: string;
  leave_type: LeaveType;
  total_days: number;
  taken_days: number;
  remaining_days: number;
  year: number;
}

export type RequestStatus = 'pending_kasek' | 'pending_kasie' | 'approved' | 'rejected';

export interface LeaveRequest {
  id: string;
  user_id: string;
  duration_days: number;
  start_date: string;
  leave_type: LeaveType;
  period: string;
  status: RequestStatus;
  created_at: string;
}
