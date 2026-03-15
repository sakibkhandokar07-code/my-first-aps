/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useAppContext } from './store/AppContext';
import Login from './pages/Login';
import Layout from './components/Layout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminClients from './pages/admin/Clients';
import AdminBilling from './pages/admin/Billing';
import AdminMonitor from './pages/admin/Monitor';
import ClientDashboard from './pages/client/Dashboard';
import Messages from './pages/shared/Messages';
import Notifications from './pages/shared/Notifications';
import Settings from './pages/shared/Settings';

function AppContent() {
  const { currentUser } = useAppContext();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!currentUser) {
    return <Login />;
  }

  const renderAdminContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminDashboard />;
      case 'clients': return <AdminClients />;
      case 'billing': return <AdminBilling />;
      case 'monitor': return <AdminMonitor />;
      case 'messages': return <Messages />;
      case 'notifications': return <Notifications />;
      case 'settings': return <Settings />;
      default: return <div className="p-8 text-center text-slate-500">Feature coming soon...</div>;
    }
  };

  const renderClientContent = () => {
    switch (activeTab) {
      case 'dashboard':
      case 'profile':
      case 'package':
      case 'bills':
      case 'speed': return <ClientDashboard />;
      case 'support': return <Messages />;
      case 'notifications': return <Notifications />;
      case 'settings': return <Settings />;
      default: return <div className="p-8 text-center text-slate-500">Feature coming soon...</div>;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {currentUser.role === 'admin' ? renderAdminContent() : renderClientContent()}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

