import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SupportTicket } from '@/types';

interface SupportState {
  items: SupportTicket[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string;
  priorityFilter: string;
  dateRange: { start: string; end: string };
}

const mockTickets: SupportTicket[] = [
  {
    id: 'tic-1',
    customerId: 'cust-1',
    customerName: 'Alice Johnson',
    customerEmail: 'alice@example.com',
    subject: 'Order delayed',
    message: 'My order #ORD-2026-8901 is delayed. Can you provide an update?',
    status: 'open',
    priority: 'high',
    createdAt: '2026-07-04T10:00:00Z',
    updatedAt: '2026-07-04T10:00:00Z',
  },
  {
    id: 'tic-2',
    customerId: 'cust-2',
    customerName: 'Bob Smith',
    customerEmail: 'bob@example.com',
    subject: 'Refund request',
    message: 'I would like to request a refund for the defective keyboard I received.',
    status: 'in_progress',
    priority: 'medium',
    createdAt: '2026-07-03T14:30:00Z',
    updatedAt: '2026-07-04T09:15:00Z',
  },
  {
    id: 'tic-3',
    customerId: 'cust-3',
    customerName: 'Charlie Davis',
    customerEmail: 'charlie@example.com',
    subject: 'Question about product specs',
    message: 'Does the Optima monitor support USB-C power delivery?',
    status: 'resolved',
    priority: 'low',
    createdAt: '2026-07-01T11:20:00Z',
    updatedAt: '2026-07-02T16:45:00Z',
  },
];

const getInitialTickets = (): SupportTicket[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_tickets');
    if (stored) {
      try { return JSON.parse(stored); } catch { return mockTickets; }
    }
  }
  return mockTickets;
};

const initialState: SupportState = {
  items: typeof window !== 'undefined' ? getInitialTickets() : mockTickets,
  isLoading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'All',
  priorityFilter: 'All',
  dateRange: { start: '', end: '' },
};

const supportSlice = createSlice({
  name: 'support',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<string>) {
      state.statusFilter = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<string>) {
      state.priorityFilter = action.payload;
    },
    setDateRange(state, action: PayloadAction<{ start: string; end: string }>) {
      state.dateRange = action.payload;
    },
    updateTicketStatus(state, action: PayloadAction<{ id: string; status: SupportTicket['status'] }>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index].status = action.payload.status;
        state.items[index].updatedAt = new Date().toISOString();
        if (typeof window !== 'undefined') localStorage.setItem('dashboard_tickets', JSON.stringify(state.items));
      }
    },
    deleteTicket(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_tickets', JSON.stringify(state.items));
    }
  }
});

export const { setSearchQuery, setStatusFilter, setPriorityFilter, setDateRange, updateTicketStatus, deleteTicket } = supportSlice.actions;
export default supportSlice.reducer;
