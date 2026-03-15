import React from 'react';
import { useAppContext } from '../../store/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Bell, CheckCircle, AlertTriangle, Info, DollarSign } from 'lucide-react';

export default function Notifications() {
  const { currentUser, notifications, markNotificationRead } = useAppContext();

  // Filter notifications based on role
  const myNotifications = notifications.filter(n => 
    currentUser?.role === 'admin' || n.userId === currentUser?.id
  ).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const getIcon = (type: string) => {
    switch (type) {
      case 'payment': return <DollarSign className="w-5 h-5 text-emerald-500" />;
      case 'maintenance': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'alert': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-indigo-500" />
            Notifications
          </CardTitle>
          <Button variant="outline" size="sm" onClick={() => myNotifications.forEach(n => markNotificationRead(n.id))}>
            Mark all as read
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {myNotifications.length === 0 ? (
            <div className="p-8 text-center text-slate-500 dark:text-slate-400">
              No notifications yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {myNotifications.map(notification => (
                <div 
                  key={notification.id} 
                  className={`p-4 flex items-start gap-4 transition-colors ${!notification.read ? 'bg-indigo-50/50 dark:bg-indigo-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}
                >
                  <div className="mt-1 bg-white dark:bg-slate-950 p-2 rounded-full shadow-sm border border-slate-100 dark:border-slate-800">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className={`text-sm font-semibold truncate ${!notification.read ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                        {notification.title}
                      </h4>
                      <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {new Date(notification.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className={`text-sm ${!notification.read ? 'text-slate-700 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                      {notification.message}
                    </p>
                  </div>
                  {!notification.read && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100 dark:hover:bg-indigo-900/30"
                      onClick={() => markNotificationRead(notification.id)}
                    >
                      <CheckCircle className="w-5 h-5" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
