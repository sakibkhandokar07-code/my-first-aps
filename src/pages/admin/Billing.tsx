import React, { useState } from 'react';
import { useAppContext } from '../../store/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Download, Plus, Search } from 'lucide-react';
import { Input } from '../../components/ui/Input';

export default function AdminBilling() {
  const { bills, clients, payBill } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBills = bills.filter(bill => {
    const client = clients.find(c => c.id === bill.clientId);
    return client?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           client?.clientId.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search bills by client name or ID..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Generate Bills
          </Button>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Client</th>
                <th className="px-6 py-4 font-medium">Month</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Due Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBills.map((bill) => {
                const client = clients.find(c => c.id === bill.clientId);
                return (
                  <tr key={bill.id} className="bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 dark:text-slate-100">{client?.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{client?.clientId}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{bill.month}</td>
                    <td className="px-6 py-4 font-bold dark:text-slate-200">${bill.amount}</td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{new Date(bill.dueDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <Badge variant={bill.status === 'paid' ? 'success' : bill.status === 'overdue' ? 'destructive' : 'warning'}>
                        {bill.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {bill.status !== 'paid' ? (
                        <Button size="sm" onClick={() => payBill(bill.id)}>Mark Paid</Button>
                      ) : (
                        <span className="text-xs text-slate-500">Paid on {new Date(bill.paidAt!).toLocaleDateString()}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
