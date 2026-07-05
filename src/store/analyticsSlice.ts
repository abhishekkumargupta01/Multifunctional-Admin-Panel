import { createSlice } from '@reduxjs/toolkit';

interface AnalyticsState {
  revenueGrowth: { month: string; currentYear: number; lastYear: number }[];
  topProducts: { name: string; sales: number; revenue: number }[];
  customerGrowth: { month: string; newCustomers: number; returningCustomers: number }[];
}

const initialState: AnalyticsState = {
  revenueGrowth: [
    { month: 'Jan', currentYear: 45000, lastYear: 32000 },
    { month: 'Feb', currentYear: 52000, lastYear: 38000 },
    { month: 'Mar', currentYear: 48000, lastYear: 41000 },
    { month: 'Apr', currentYear: 61000, lastYear: 45000 },
    { month: 'May', currentYear: 59000, lastYear: 52000 },
    { month: 'Jun', currentYear: 75000, lastYear: 58000 },
    { month: 'Jul', currentYear: 82000, lastYear: 61000 },
  ],
  topProducts: [
    { name: 'AcousticMax Headphones', sales: 1245, revenue: 311237 },
    { name: 'Optima 34" Monitor', sales: 856, revenue: 427991 },
    { name: 'ClickPro Keyboard', sales: 2100, revenue: 293979 },
    { name: 'Nomad Backpack', sales: 945, revenue: 178605 },
    { name: 'FitTrack Smartwatch', sales: 1530, revenue: 137684 },
  ],
  customerGrowth: [
    { month: 'Jan', newCustomers: 450, returningCustomers: 320 },
    { month: 'Feb', newCustomers: 520, returningCustomers: 380 },
    { month: 'Mar', newCustomers: 480, returningCustomers: 410 },
    { month: 'Apr', newCustomers: 610, returningCustomers: 450 },
    { month: 'May', newCustomers: 590, returningCustomers: 520 },
    { month: 'Jun', newCustomers: 750, returningCustomers: 580 },
    { month: 'Jul', newCustomers: 820, returningCustomers: 610 },
  ]
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {}
});

export default analyticsSlice.reducer;
