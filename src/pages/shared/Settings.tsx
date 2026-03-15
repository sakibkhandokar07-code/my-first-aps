import React from 'react';
import { useAppContext } from '../../store/AppContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { User, Lock, Bell, Shield } from 'lucide-react';

export default function Settings() {
  const { currentUser } = useAppContext();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-500" />
            Profile Information
          </CardTitle>
          <CardDescription>Update your account details and public profile.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name</label>
              <Input defaultValue={currentUser?.name} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input defaultValue={currentUser?.email} type="email" />
            </div>
            {currentUser?.role === 'client' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input defaultValue={(currentUser as any).phone} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Address</label>
                  <Input defaultValue={(currentUser as any).address} />
                </div>
              </>
            )}
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-indigo-500" />
            Security
          </CardTitle>
          <CardDescription>Manage your password and security preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2 max-w-md">
            <label className="text-sm font-medium">Current Password</label>
            <Input type="password" />
          </div>
          <div className="space-y-2 max-w-md">
            <label className="text-sm font-medium">New Password</label>
            <Input type="password" />
          </div>
          <div className="space-y-2 max-w-md">
            <label className="text-sm font-medium">Confirm New Password</label>
            <Input type="password" />
          </div>
          <Button>Update Password</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-indigo-500" />
            Notifications
          </CardTitle>
          <CardDescription>Choose what notifications you want to receive.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <p className="font-medium dark:text-slate-200">Email Notifications</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Receive emails about your account activity.</p>
            </div>
            <div className="w-10 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
            </div>
          </div>
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <p className="font-medium dark:text-slate-200">Push Notifications</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Receive push notifications on your device.</p>
            </div>
            <div className="w-10 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
            </div>
          </div>
          {currentUser?.role === 'client' && (
            <div className="flex items-center justify-between pb-2">
              <div>
                <p className="font-medium dark:text-slate-200">Payment Reminders</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Get notified 3 days before your bill is due.</p>
              </div>
              <div className="w-10 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {currentUser?.role === 'admin' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-500" />
              System Preferences
            </CardTitle>
            <CardDescription>Manage global settings for the ISP platform.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <p className="font-medium dark:text-slate-200">Auto-generate Client IDs</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Automatically assign IDs like WIFI1001 to new clients.</p>
              </div>
              <div className="w-10 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
              </div>
            </div>
            <div className="flex items-center justify-between pb-2">
              <div>
                <p className="font-medium dark:text-slate-200">Maintenance Mode</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Display a maintenance message to all clients.</p>
              </div>
              <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
