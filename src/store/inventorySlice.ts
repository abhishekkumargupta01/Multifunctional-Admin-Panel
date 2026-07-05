import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InventoryStats } from '@/types';
import { Product } from '@/types'; // Inventory uses products as basis

interface InventoryState {
  stats: InventoryStats;
  searchQuery: string;
}

const initialStats: InventoryStats = {
  totalStock: 3450,
  lowStockItems: 12,
  outOfStockItems: 3,
};

const initialState: InventoryState = {
  stats: initialStats,
  searchQuery: '',
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    updateInventoryStats(state, action: PayloadAction<InventoryStats>) {
      state.stats = action.payload;
    }
  }
});

export const { setSearchQuery, updateInventoryStats } = inventorySlice.actions;
export default inventorySlice.reducer;
