'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { markAsRead, markAllAsRead, deleteNotification, setFilter } from '@/store/notificationSlice';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, ShoppingCart, AlertTriangle, User, Settings, CheckCheck, Trash2, Inbox } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NotificationsPage() {
  const dispatch = useAppDispatch();
  const { items, filter } = useAppSelector((state) => state.notifications);

  const filteredItems = items.filter(n => filter === 'all' || (filter === 'unread' && !n.isRead));

  const getIcon = (type: string) => {
    switch (type) {
      case 'order': return <ShoppingCart className="w-5 h-5 text-blue-500" />;
      case 'inventory': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'customer': return <User className="w-5 h-5 text-emerald-500" />;
      case 'system': return <Settings className="w-5 h-5 text-purple-500" />;
      default: return <Bell className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'order': return 'bg-blue-500/10';
      case 'inventory': return 'bg-amber-500/10';
      case 'customer': return 'bg-emerald-500/10';
      case 'system': return 'bg-purple-500/10';
      default: return 'bg-secondary';
    }
  };

  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return "just now";
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Notifications</h1>
          <p className="text-muted-foreground text-sm">
            Stay updated on activities across your store.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => dispatch(markAllAsRead())} className="rounded-xl border-border/50 bg-card/60 backdrop-blur-md">
            <CheckCheck className="w-4 h-4 mr-2" /> Mark all as read
          </Button>
        </div>
      </div>

      <div className="flex space-x-2 mb-6">
        <Button 
          variant={filter === 'all' ? 'default' : 'outline'} 
          onClick={() => dispatch(setFilter('all'))}
          className={cn("rounded-xl", filter !== 'all' && "border-border/50 bg-card/60")}
        >
          All
        </Button>
        <Button 
          variant={filter === 'unread' ? 'default' : 'outline'} 
          onClick={() => dispatch(setFilter('unread'))}
          className={cn("rounded-xl", filter !== 'unread' && "border-border/50 bg-card/60")}
        >
          Unread
          {items.filter(n => !n.isRead).length > 0 && (
            <Badge variant="secondary" className="ml-2 bg-primary-foreground/20">{items.filter(n => !n.isRead).length}</Badge>
          )}
        </Button>
      </div>

      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
          <Inbox className="w-10 h-10 text-muted-foreground mb-3" />
          <h3 className="font-semibold text-lg text-foreground">No Notifications</h3>
          <p className="text-sm text-muted-foreground max-w-sm mt-1">
            You're all caught up! There are no notifications to display.
          </p>
        </div>
      ) : (
        <div className="flex flex-col space-y-3">
          {filteredItems.map(notification => (
            <div 
              key={notification.id} 
              className={cn(
                "p-4 rounded-2xl border transition-all duration-200 flex items-start space-x-4",
                notification.isRead ? "bg-card/40 border-border/30 opacity-75" : "bg-card/80 border-border/60 shadow-sm backdrop-blur-md"
              )}
            >
              <div className={cn("p-3 rounded-full flex-shrink-0", getBgColor(notification.type))}>
                {getIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className={cn("text-base font-semibold", !notification.isRead && "text-foreground")}>
                    {notification.title}
                  </h4>
                  <span className="text-xs text-muted-foreground ml-4 whitespace-nowrap">
                    {timeAgo(notification.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1 pr-8">
                  {notification.message}
                </p>
                {!notification.isRead && (
                  <div className="mt-3 flex space-x-3">
                    <button 
                      onClick={() => dispatch(markAsRead(notification.id))}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      Mark as read
                    </button>
                  </div>
                )}
              </div>
              <div className="flex-shrink-0">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => dispatch(deleteNotification(notification.id))}
                  className="w-8 h-8 rounded-lg text-muted-foreground hover:bg-rose-500/10 hover:text-rose-500"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
