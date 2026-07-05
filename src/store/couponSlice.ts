import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Coupon } from '@/types';

interface CouponState {
  items: Coupon[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string;
  dateRange: { start: string; end: string };
}

const mockCoupons: Coupon[] = [
  {
    id: 'coup-1',
    code: 'SUMMER2026',
    type: 'percentage',
    discountValue: 20,
    usageLimit: 500,
    usageCount: 145,
    expiryDate: '2026-08-31T23:59:59Z',
    status: 'active',
    createdAt: '2026-06-01T10:00:00Z',
  },
  {
    id: 'coup-2',
    code: 'WELCOME50',
    type: 'fixed',
    discountValue: 50,
    usageLimit: 1000,
    usageCount: 890,
    expiryDate: '2026-12-31T23:59:59Z',
    status: 'active',
    createdAt: '2026-01-01T10:00:00Z',
  },
  {
    id: 'coup-3',
    code: 'FLASH10',
    type: 'percentage',
    discountValue: 10,
    usageLimit: 100,
    usageCount: 100,
    expiryDate: '2026-05-31T23:59:59Z',
    status: 'expired',
    createdAt: '2026-05-01T10:00:00Z',
  },
];

const getInitialCoupons = (): Coupon[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_coupons');
    if (stored) {
      try { return JSON.parse(stored); } catch { return mockCoupons; }
    }
  }
  return mockCoupons;
};

const initialState: CouponState = {
  items: typeof window !== 'undefined' ? getInitialCoupons() : mockCoupons,
  isLoading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'All',
  dateRange: { start: '', end: '' },
};

const couponSlice = createSlice({
  name: 'coupons',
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
    addCoupon(state, action: PayloadAction<Coupon>) {
      state.items.unshift(action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_coupons', JSON.stringify(state.items));
    },
    updateCoupon(state, action: PayloadAction<Coupon>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        if (typeof window !== 'undefined') localStorage.setItem('dashboard_coupons', JSON.stringify(state.items));
      }
    },
    deleteCoupon(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_coupons', JSON.stringify(state.items));
    }
  }
});

export const { setSearchQuery, setStatusFilter, setDateRange, addCoupon, updateCoupon, deleteCoupon } = couponSlice.actions;
export default couponSlice.reducer;
