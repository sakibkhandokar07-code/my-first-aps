export type Role = 'admin' | 'client';

export interface User {
  id: string;
  role: Role;
  name: string;
  email: string;
  avatar?: string;
}

export interface Client extends User {
  role: 'client';
  clientId: string; // e.g., WIFI1001
  phone: string;
  address: string;
  packageId: string;
  status: 'active' | 'inactive';
  joinedAt: string;
  ipAddress?: string;
  macAddress?: string;
}

export interface Package {
  id: string;
  name: string;
  speed: string; // e.g., "50 Mbps"
  price: number;
  validityDays: number;
}

export interface Bill {
  id: string;
  clientId: string;
  amount: number;
  status: 'paid' | 'unpaid' | 'overdue';
  dueDate: string;
  paidAt?: string;
  month: string; // e.g., "2026-03"
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'payment' | 'maintenance' | 'alert' | 'info';
  timestamp: string;
  read: boolean;
}

export interface AuditLog {
  id: string;
  adminId: string;
  action: string;
  targetId?: string;
  details: string;
  timestamp: string;
}
