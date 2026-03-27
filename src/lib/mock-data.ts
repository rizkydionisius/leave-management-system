import { User, LeaveBalance, LeaveRequest } from '@/types';

export const MOCK_USERS: User[] = [
  {
    id: 'user_1',
    name: 'Budi Santoso',
    role: 'staff',
    start_date_of_employment: '2020-01-15',
    department: 'Keuangan, SDM, dan Umum',
    employee_status: 'Karyawan Tetap',
    position: 'Staf Administrasi',
  },
  {
    id: 'user_2',
    name: 'Dr. Siti Aminah',
    role: 'kasek_rs',
    start_date_of_employment: '2015-05-20',
    department: 'Keuangan, SDM, dan Umum',
    employee_status: 'Karyawan Tetap',
    position: 'Kepala Sekretariat RS',
  },
  {
    id: 'user_3',
    name: 'Hendra Wijaya',
    role: 'kasie_sdm',
    start_date_of_employment: '2018-03-10',
    department: 'Keuangan, SDM, dan Umum',
    employee_status: 'Karyawan Tetap',
    position: 'Kepala Seksi SDM',
  },
];

export const MOCK_LEAVE_BALANCES: LeaveBalance[] = [
  {
    id: 'bal_1',
    user_id: 'user_1',
    leave_type: 'Cuti Tahunan',
    total_days: 12,
    taken_days: 3,
    remaining_days: 9,
    year: 2024,
  },
  {
    id: 'bal_2',
    user_id: 'user_1',
    leave_type: 'Cuti Besar',
    total_days: 20,
    taken_days: 0,
    remaining_days: 20,
    year: 2024,
  },
];

export const MOCK_LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: 'req_1',
    user_id: 'user_1',
    duration_days: 3,
    start_date: '2024-03-01',
    leave_type: 'Cuti Tahunan',
    period: 'Maret 2024',
    status: 'approved',
    created_at: '2024-02-20T10:00:00Z',
  },
  {
    id: 'req_2',
    user_id: 'user_1',
    duration_days: 2,
    start_date: '2024-04-15',
    leave_type: 'Cuti Tahunan',
    period: 'April 2024',
    status: 'pending_kasek',
    created_at: '2024-03-25T09:00:00Z',
  },
  {
    id: 'req_3',
    user_id: 'user_1',
    duration_days: 5,
    start_date: '2024-05-10',
    leave_type: 'Cuti Besar',
    period: 'Mei 2024',
    status: 'pending_kasie',
    created_at: '2024-03-20T14:30:00Z',
  },
];
