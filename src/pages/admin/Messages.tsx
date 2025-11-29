import { useState, useEffect } from 'react';
import { api, ContactMessage } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Mail, MailOpen, Trash2, Phone } from 'lucide-react';

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const data = await api.getContactMessages();
      setMessages(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to fetch messages', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await api.markMessageRead(id);
      setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to mark message as read', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    
    try {
      await api.deleteMessage(id);
      toast({ title: 'Success', description: 'Message deleted successfully' });
      setMessages(messages.filter(m => m.id !== id));
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete message', variant: 'destructive' });
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div></div>;
  }

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Messages</h1>
          {unreadCount > 0 && (
            <p className="text-purple-400 mt-1">{unreadCount} unread message{unreadCount > 1 ? 's' : ''}</p>
          )}
        </div>
      </div>

      {messages.length === 0 ? (
        <Card className="bg-gray-800 border-gray-700"><CardContent className="p-12 text-center text-gray-400">No messages yet. Contact form submissions will appear here.</CardContent></Card>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <Card key={message.id} className={`bg-gray-800 border-gray-700 ${!message.read ? 'border-l-4 border-l-purple-500' : ''}`}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {message.read ? (
                      <MailOpen className="text-gray-500" size={20} />
                    ) : (
                      <Mail className="text-purple-500" size={20} />
                    )}
                    <div>
                      <CardTitle className="text-white text-lg">{message.name}</CardTitle>
                      <p className="text-sm text-gray-400">{message.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!message.read && <Badge className="bg-purple-600">New</Badge>}
                    <span className="text-xs text-gray-500">
                      {new Date(message.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {message.subject && (
                  <p className="text-gray-300 font-medium">Subject: {message.subject}</p>
                )}
                <p className="text-gray-300 whitespace-pre-wrap">{message.message}</p>
                {message.phone && (
                  <p className="text-gray-400 flex items-center gap-2">
                    <Phone size={14} /> {message.phone}
                  </p>
                )}
                <div className="flex gap-2 pt-2 border-t border-gray-700">
                  {!message.read && (
                    <Button size="sm" variant="outline" onClick={() => handleMarkRead(message.id)}>
                      <MailOpen size={14} className="mr-1" /> Mark as Read
                    </Button>
                  )}
                  <Button size="sm" variant="outline" asChild>
                    <a href={`mailto:${message.email}`}>Reply</a>
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(message.id)}>
                    <Trash2 size={14} className="mr-1" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
