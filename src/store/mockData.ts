import { Client, Package, Bill, Message, Notification, AuditLog } from '../types';

export const mockPackages: Package[] = [
  { id: 'pkg1', name: 'Basic', speed: '20 Mbps', price: 15, validityDays: 30 },
  { id: 'pkg2', name: 'Standard', speed: '50 Mbps', price: 25, validityDays: 30 },
  { id: 'pkg3', name: 'Premium', speed: '100 Mbps', price: 40, validityDays: 30 },
  { id: 'pkg4', name: 'Ultra', speed: '250 Mbps', price: 60, validityDays: 30 },
];

export const mockClients: Client[] = [
  {
    id: 'c1',
    role: 'client',
    clientId: 'WIFI1001',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 555-0101',
    address: '123 Elm St, Apt 4B',
    packageId: 'pkg2',
    status: 'active',
    joinedAt: '2025-01-15T10:00:00Z',
    ipAddress: '192.168.1.101',
    macAddress: '00:1A:2B:3C:4D:5E',
  },
  {
    id: 'c2',
    role: 'client',
    clientId: 'WIFI1002',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1 555-0102',
    address: '456 Oak Ave, Suite 12',
    packageId: 'pkg3',
    status: 'active',
    joinedAt: '2025-02-20T14:30:00Z',
    ipAddress: '192.168.1.102',
    macAddress: '00:1A:2B:3C:4D:5F',
  },
  {
    id: 'c3',
    role: 'client',
    clientId: 'WIFI1003',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    phone: '+1 555-0103',
    address: '789 Pine Rd',
    packageId: 'pkg1',
    status: 'inactive',
    joinedAt: '2025-11-05T09:15:00Z',
    ipAddress: '192.168.1.103',
    macAddress: '00:1A:2B:3C:4D:60',
  },
  {
    id: 'c4',
    role: 'client',
    clientId: 'WIFI1004',
    name: 'Alice Williams',
    email: 'alice@example.com',
    phone: '+1 555-0104',
    address: '321 Maple Dr',
    packageId: 'pkg4',
    status: 'active',
    joinedAt: '2026-01-10T11:45:00Z',
    ipAddress: '192.168.1.104',
    macAddress: '00:1A:2B:3C:4D:61',
  },
];

export const mockBills: Bill[] = [
  { id: 'b1', clientId: 'c1', amount: 25, status: 'paid', dueDate: '2026-03-01T00:00:00Z', paidAt: '2026-02-28T10:00:00Z', month: '2026-03' },
  { id: 'b2', clientId: 'c2', amount: 40, status: 'unpaid', dueDate: '2026-03-05T00:00:00Z', month: '2026-03' },
  { id: 'b3', clientId: 'c3', amount: 15, status: 'overdue', dueDate: '2026-02-01T00:00:00Z', month: '2026-02' },
  { id: 'b4', clientId: 'c4', amount: 60, status: 'paid', dueDate: '2026-03-10T00:00:00Z', paidAt: '2026-03-09T14:20:00Z', month: '2026-03' },
  { id: 'b5', clientId: 'c1', amount: 25, status: 'paid', dueDate: '2026-02-01T00:00:00Z', paidAt: '2026-01-30T09:15:00Z', month: '2026-02' },
];

export const mockMessages: Message[] = [
  { id: 'm1', senderId: 'c1', receiverId: 'admin1', content: 'Hi, my internet is a bit slow today.', timestamp: '2026-03-14T10:00:00Z', read: true },
  { id: 'm2', senderId: 'admin1', receiverId: 'c1', content: 'Hello John, let me check that for you. Can you restart your router?', timestamp: '2026-03-14T10:05:00Z', read: true },
  { id: 'm3', senderId: 'c1', receiverId: 'admin1', content: 'Done. It seems better now, thanks!', timestamp: '2026-03-14T10:15:00Z', read: false },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', userId: 'c2', title: 'Bill Due Soon', message: 'Your bill for March is due on the 5th.', type: 'payment', timestamp: '2026-03-01T08:00:00Z', read: false },
  { id: 'n2', userId: 'c1', title: 'Maintenance Alert', message: 'Scheduled maintenance tonight from 2AM to 4AM.', type: 'maintenance', timestamp: '2026-03-14T12:00:00Z', read: true },
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'a1', adminId: 'admin1', action: 'CREATE_CLIENT', targetId: 'c4', details: 'Created new client Alice Williams', timestamp: '2026-01-10T11:45:00Z' },
  { id: 'a2', adminId: 'admin1', action: 'UPDATE_PACKAGE', targetId: 'c2', details: 'Upgraded Jane Smith to Premium', timestamp: '2026-02-20T14:35:00Z' },
];
