import React, { useState } from 'react';
import { useAppContext } from '../../store/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Send, User as UserIcon } from 'lucide-react';

export default function Messages() {
  const { currentUser, messages, clients, sendMessage } = useAppContext();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');

  const isAdmin = currentUser?.role === 'admin';

  // If client, the only contact is admin1
  const contacts = isAdmin ? clients : [{ id: 'admin1', name: 'Support Team', role: 'admin' }];
  
  // Auto-select first contact if none selected
  if (!selectedUserId && contacts.length > 0) {
    setSelectedUserId(contacts[0].id);
  }

  const selectedContact = contacts.find(c => c.id === selectedUserId);

  const conversation = messages.filter(m => 
    (m.senderId === currentUser?.id && m.receiverId === selectedUserId) ||
    (m.senderId === selectedUserId && m.receiverId === currentUser?.id)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUserId) return;
    sendMessage(selectedUserId, newMessage);
    setNewMessage('');
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex gap-6">
      {isAdmin && (
        <Card className="w-1/3 flex flex-col h-full hidden md:flex">
          <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <CardTitle>Conversations</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-0">
            {contacts.map(contact => (
              <div 
                key={contact.id}
                onClick={() => setSelectedUserId(contact.id)}
                className={`flex items-center gap-3 p-4 cursor-pointer border-b border-slate-100 dark:border-slate-800 transition-colors ${selectedUserId === contact.id ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}
              >
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
                  {contact.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-slate-900 dark:text-slate-100">{contact.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate w-40">
                    {messages.filter(m => m.senderId === contact.id || m.receiverId === contact.id).pop()?.content || 'No messages yet'}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card className={`flex-1 flex flex-col h-full ${!isAdmin ? 'w-full' : ''}`}>
        <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-400">
              {selectedContact?.name.charAt(0) || <UserIcon className="w-5 h-5" />}
            </div>
            <div>
              <CardTitle>{selectedContact?.name || 'Select a conversation'}</CardTitle>
              <p className="text-xs text-emerald-500">Online</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col">
          {conversation.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-slate-500">
              No messages yet. Start the conversation!
            </div>
          ) : (
            conversation.map(msg => {
              const isMe = msg.senderId === currentUser?.id;
              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-none'}`}>
                    <p className="text-sm">{msg.content}</p>
                    <p className={`text-[10px] mt-1 ${isMe ? 'text-indigo-200' : 'text-slate-500 dark:text-slate-400'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input 
              placeholder="Type your message..." 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!newMessage.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
