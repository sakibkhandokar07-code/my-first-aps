import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Client, Package, Bill, Message, Notification, AuditLog } from '../types';
import { mockClients, mockPackages, mockBills, mockMessages, mockNotifications, mockAuditLogs } from './mockData';

interface AppState {
  currentUser: User | null;
  clients: Client[];
  packages: Package[];
  bills: Bill[];
  messages: Message[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  isDarkMode: boolean;
}

interface AppContextType extends AppState {
  login: (role: 'admin' | 'client', id?: string) => void;
  logout: () => void;
  toggleDarkMode: () => void;
  addClient: (client: Omit<Client, 'id' | 'joinedAt'>) => void;
  updateClient: (id: string, data: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  payBill: (id: string) => void;
  sendMessage: (receiverId: string, content: string) => void;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>({
    currentUser: null,
    clients: mockClients,
    packages: mockPackages,
    bills: mockBills,
    messages: mockMessages,
    notifications: mockNotifications,
    auditLogs: mockAuditLogs,
    isDarkMode: false,
  });

  const login = (role: 'admin' | 'client', id?: string) => {
    if (role === 'admin') {
      setState(s => ({ ...s, currentUser: { id: 'admin1', role: 'admin', name: 'Super Admin', email: 'admin@smartwifi.com' } }));
    } else if (role === 'client' && id) {
      const client = state.clients.find(c => c.clientId === id || c.id === id);
      if (client) {
        setState(s => ({ ...s, currentUser: client }));
      } else {
        alert('Client not found');
      }
    }
  };

  const logout = () => setState(s => ({ ...s, currentUser: null }));

  const toggleDarkMode = () => {
    setState(s => {
      const newMode = !s.isDarkMode;
      if (newMode) document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
      return { ...s, isDarkMode: newMode };
    });
  };

  const addClient = (clientData: Omit<Client, 'id' | 'joinedAt'>) => {
    const newClient: Client = {
      ...clientData,
      id: `c${Date.now()}`,
      joinedAt: new Date().toISOString(),
    };
    setState(s => ({
      ...s,
      clients: [...s.clients, newClient],
      auditLogs: [{ id: `a${Date.now()}`, adminId: s.currentUser?.id || '', action: 'CREATE_CLIENT', targetId: newClient.id, details: `Created client ${newClient.name}`, timestamp: new Date().toISOString() }, ...s.auditLogs]
    }));
  };

  const updateClient = (id: string, data: Partial<Client>) => {
    setState(s => ({
      ...s,
      clients: s.clients.map(c => c.id === id ? { ...c, ...data } : c),
      auditLogs: [{ id: `a${Date.now()}`, adminId: s.currentUser?.id || '', action: 'UPDATE_CLIENT', targetId: id, details: `Updated client ${id}`, timestamp: new Date().toISOString() }, ...s.auditLogs]
    }));
  };

  const deleteClient = (id: string) => {
    setState(s => ({
      ...s,
      clients: s.clients.filter(c => c.id !== id),
      auditLogs: [{ id: `a${Date.now()}`, adminId: s.currentUser?.id || '', action: 'DELETE_CLIENT', targetId: id, details: `Deleted client ${id}`, timestamp: new Date().toISOString() }, ...s.auditLogs]
    }));
  };

  const payBill = (id: string) => {
    setState(s => ({
      ...s,
      bills: s.bills.map(b => b.id === id ? { ...b, status: 'paid', paidAt: new Date().toISOString() } : b)
    }));
  };

  const sendMessage = (receiverId: string, content: string) => {
    if (!state.currentUser) return;
    const newMessage: Message = {
      id: `m${Date.now()}`,
      senderId: state.currentUser.id,
      receiverId,
      content,
      timestamp: new Date().toISOString(),
      read: false
    };
    setState(s => ({ ...s, messages: [...s.messages, newMessage] }));
  };

  const markNotificationRead = (id: string) => {
    setState(s => ({
      ...s,
      notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n)
    }));
  };

  return (
    <AppContext.Provider value={{
      ...state,
      login, logout, toggleDarkMode, addClient, updateClient, deleteClient, payBill, sendMessage, markNotificationRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
