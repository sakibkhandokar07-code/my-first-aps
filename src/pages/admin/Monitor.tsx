import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../store/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Activity, Wifi, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminMonitor() {
  const { clients, packages } = useAppContext();
  const activeClients = clients.filter(c => c.status === 'active');

  const [speedData, setSpeedData] = useState([
    { time: '10:00', download: 450, upload: 120 },
    { time: '10:05', download: 480, upload: 150 },
    { time: '10:10', download: 500, upload: 140 },
    { time: '10:15', download: 420, upload: 110 },
    { time: '10:20', download: 490, upload: 160 },
    { time: '10:25', download: 520, upload: 180 },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeedData(prev => {
        const newData = [...prev.slice(1)];
        const last = prev[prev.length - 1];
        const newTime = new Date();
        newData.push({
          time: `${newTime.getHours()}:${newTime.getMinutes().toString().padStart(2, '0')}`,
          download: Math.max(300, Math.min(600, last.download + (Math.random() * 100 - 50))),
          upload: Math.max(50, Math.min(250, last.upload + (Math.random() * 50 - 25))),
        });
        return newData;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-indigo-600 text-white border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-indigo-100 font-medium">Total Bandwidth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold flex items-end gap-2">
              1.2 <span className="text-lg font-normal text-indigo-200">Gbps</span>
            </div>
            <div className="mt-4 flex gap-4 text-sm text-indigo-100">
              <div className="flex items-center gap-1">
                <ArrowDownRight className="w-4 h-4" /> 850 Mbps
              </div>
              <div className="flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4" /> 350 Mbps
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-slate-500 font-medium">Active Connections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white flex items-end gap-2">
              {activeClients.length} <span className="text-lg font-normal text-slate-500">clients</span>
            </div>
            <div className="mt-4 text-sm text-emerald-500 flex items-center gap-1">
              <Activity className="w-4 h-4" /> Network Stable
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-slate-500 font-medium">Average Latency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white flex items-end gap-2">
              24 <span className="text-lg font-normal text-slate-500">ms</span>
            </div>
            <div className="mt-4 text-sm text-slate-500 flex items-center gap-1">
              <Wifi className="w-4 h-4" /> Optimal Performance
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-500" />
            Network Traffic (Live)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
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
                <Area type="monotone" dataKey="download" name="Download (Mbps)" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorDownload)" isAnimationActive={false} />
                <Area type="monotone" dataKey="upload" name="Upload (Mbps)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorUpload)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top Consumers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeClients.slice(0, 5).map((client, index) => {
              const pkg = packages.find(p => p.id === client.packageId);
              const usage = Math.floor(Math.random() * 500) + 100; // Simulated usage in GB
              return (
                <div key={client.id} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-xs">
                      #{index + 1}
                    </div>
                    <div>
                      <p className="font-medium dark:text-slate-200">{client.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{pkg?.name} ({pkg?.speed})</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-indigo-600 dark:text-indigo-400">{usage} GB</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">This month</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
