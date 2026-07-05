import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Notification } from '@/types';

interface NotificationState {
  items: Notification[];
  filter: 'all' | 'unread';
}

const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'New Order Received',
    message: 'Order #ORD-2026-8901 was placed by Alice Johnson.',
    type: 'order',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
  },
  {
    id: 'notif-2',
    title: 'Low Stock Alert',
    message: 'ClickPro Mechanical Keyboard is running low on stock (Only 2 left).',
    type: 'inventory',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  },
  {
    id: 'notif-3',
    title: 'New User Registration',
    message: 'Bob Smith just created an account.',
    type: 'customer',
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
  },
  {
    id: 'notif-4',
    title: 'System Update Completed',
    message: 'The dashboard was successfully updated to version 2.1.0.',
    type: 'system',
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
  },
];

const getInitialNotifications = (): Notification[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_notifications');
    if (stored) {
      try { return JSON.parse(stored); } catch { return mockNotifications; }
    }
  }
  return mockNotifications;
};

const initialState: NotificationState = {
  items: typeof window !== 'undefined' ? getInitialNotifications() : mockNotifications,
  filter: 'all',
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<'all' | 'unread'>) {
      state.filter = action.payload;
    },
    markAsRead(state, action: PayloadAction<string>) {
      const index = state.items.findIndex(item => item.id === action.payload);
      if (index !== -1) {
        state.items[index].isRead = true;
        if (typeof window !== 'undefined') localStorage.setItem('dashboard_notifications', JSON.stringify(state.items));
      }
    },
    markAllAsRead(state) {
      state.items.forEach(item => { item.isRead = true; });
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_notifications', JSON.stringify(state.items));
    },
    deleteNotification(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_notifications', JSON.stringify(state.items));
    }
  }
});

export const { setFilter, markAsRead, markAllAsRead, deleteNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
