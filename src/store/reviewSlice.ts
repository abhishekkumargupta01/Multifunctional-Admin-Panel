import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Review } from '@/types';

interface ReviewState {
  items: Review[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string;
  dateRange: { start: string; end: string };
}

const mockReviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    productName: 'AcousticMax Wireless Headphones',
    customerId: 'cust-1',
    customerName: 'Alice Johnson',
    customerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    rating: 5,
    comment: 'Absolutely love these headphones. The noise cancellation is unreal!',
    status: 'approved',
    createdAt: '2026-07-01T14:30:00Z',
  },
  {
    id: 'rev-2',
    productId: 'prod-3',
    productName: 'Optima 34" Curved Monitor',
    customerId: 'cust-2',
    customerName: 'Bob Smith',
    customerAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&h=100&q=80',
    rating: 4,
    comment: 'Great monitor, but the stand could be a bit sturdier.',
    status: 'pending',
    createdAt: '2026-07-02T09:15:00Z',
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    productName: 'ClickPro Mechanical Keyboard',
    customerId: 'cust-3',
    customerName: 'Charlie Davis',
    rating: 2,
    comment: 'One of the keys started double-typing after a week. Need a replacement.',
    status: 'rejected',
    createdAt: '2026-07-03T11:45:00Z',
  },
];

const getInitialReviews = (): Review[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_reviews');
    if (stored) {
      try { return JSON.parse(stored); } catch { return mockReviews; }
    }
  }
  return mockReviews;
};

const initialState: ReviewState = {
  items: typeof window !== 'undefined' ? getInitialReviews() : mockReviews,
  isLoading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'All',
  dateRange: { start: '', end: '' },
};

const reviewSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<string>) {
      state.statusFilter = action.payload;
    },
    setDateRange(state, action: PayloadAction<{ start: string; end: string }>) {
      state.dateRange = action.payload;
    },
    updateReviewStatus(state, action: PayloadAction<{ id: string; status: Review['status'] }>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index].status = action.payload.status;
        if (typeof window !== 'undefined') localStorage.setItem('dashboard_reviews', JSON.stringify(state.items));
      }
    },
    deleteReview(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_reviews', JSON.stringify(state.items));
    }
  }
});

export const { setSearchQuery, setStatusFilter, setDateRange, updateReviewStatus, deleteReview } = reviewSlice.actions;
export default reviewSlice.reducer;
