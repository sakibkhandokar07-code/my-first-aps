import React from 'react';
import { useAppContext } from '../../store/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Activity, Download, Wifi, CreditCard, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ClientDashboard() {
  const { currentUser, packages, bills, payBill } = useAppContext();
  
  if (!currentUser || currentUser.role !== 'client') return null;

  const clientPackage = packages.find(p => p.id === currentUser.packageId);
  const myBills = bills.filter(b => b.clientId === currentUser.id);
  const unpaidBills = myBills.filter(b => b.status === 'unpaid' || b.status === 'overdue');
  
  const speedData = [
    { time: '10:00', download: 45, upload: 12 },
    { time: '10:05', download: 48, upload: 15 },
    { time: '10:10', download: 50, upload: 14 },
    { time: '10:15', download: 42, upload: 11 },
    { time: '10:20', download: 49, upload: 16 },
    { time: '10:25', download: 52, upload: 18 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="w-5 h-5 text-indigo-500" />
              Current Package
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{clientPackage?.name || 'Unknown'}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Up to {clientPackage?.speed}</p>
              </div>
              <div className="mt-4 sm:mt-0 text-left sm:text-right">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">${clientPackage?.price}<span className="text-sm font-normal text-slate-500">/mo</span></div>
                <Badge variant={currentUser.status === 'active' ? 'success' : 'destructive'} className="mt-1">
                  {currentUser.status === 'active' ? 'Connected' : 'Disconnected'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-500" />
              Billing Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            {unpaidBills.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">You have unpaid bills</span>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white">
                  ${unpaidBills.reduce((sum, b) => sum + b.amount, 0)}
                </div>
                <Button className="w-full" onClick={() => payBill(unpaidBills[0].id)}>
                  Pay Now
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-4 text-center">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-3">
                  <CreditCard className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="font-medium text-slate-900 dark:text-white">All caught up!</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">No pending payments.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-500" />
            Live Speed Monitor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={speedData}>
                <defs>
                  <linearGradient id="colorDownload" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="download" name="Download (Mbps)" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorDownload)" />
                <Area type="monotone" dataKey="upload" name="Upload (Mbps)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorUpload)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Bills</CardTitle>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" /> Download All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myBills.slice(0, 5).map(bill => (
              <div key={bill.id} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="font-medium dark:text-slate-200">Bill for {bill.month}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Due: {new Date(bill.dueDate).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold dark:text-slate-200">${bill.amount}</p>
                    <Badge variant={bill.status === 'paid' ? 'success' : bill.status === 'overdue' ? 'destructive' : 'warning'}>
                      {bill.status}
                    </Badge>
                  </div>
                  {bill.status !== 'paid' && (
                    <Button size="sm" onClick={() => payBill(bill.id)}>Pay</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
