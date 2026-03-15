import React, { useState } from 'react';
import { useAppContext } from '../store/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Wifi } from 'lucide-react';

export default function Login() {
  const { login } = useAppContext();
  const [role, setRole] = useState<'admin' | 'client'>('admin');
  const [clientId, setClientId] = useState('WIFI1001');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(role, role === 'client' ? clientId : undefined);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-2">
            <Wifi className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <CardTitle className="text-2xl">Smart WiFi Manager</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-6">
            <Button 
              variant={role === 'admin' ? 'default' : 'outline'} 
              className="flex-1" 
              onClick={() => setRole('admin')}
            >
              Admin
            </Button>
            <Button 
              variant={role === 'client' ? 'default' : 'outline'} 
              className="flex-1" 
              onClick={() => setRole('client')}
            >
              Client
            </Button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {role === 'admin' ? (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="admin@smartwifi.com" defaultValue="admin@smartwifi.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input type="password" placeholder="••••••••" defaultValue="password" />
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Client ID</label>
                  <Input 
                    type="text" 
                    placeholder="WIFI1001" 
                    value={clientId} 
                    onChange={(e) => setClientId(e.target.value)} 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input type="password" placeholder="••••••••" defaultValue="password" />
                </div>
              </>
            )}
            <Button type="submit" className="w-full">Sign In</Button>
          </form>
          
          <div className="mt-6 text-center text-xs text-slate-500">
            <p>Demo Credentials:</p>
            <p>Admin: admin@smartwifi.com / password</p>
            <p>Client: WIFI1001 / password</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
