'use client';

import { useAppDispatch, useAppSelector } from '@/hooks';
import { setSearchQuery, setStatusFilter, setPaymentFilter, setDateRange } from '@/store/orderSlice';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, RotateCcw } from 'lucide-react';

export function OrderFilters() {
  const dispatch = useAppDispatch();
  const { searchQuery, statusFilter, paymentFilter, dateRange } = useAppSelector((state) => state.orders);

  const handleReset = () => {
    dispatch(setSearchQuery(''));
    dispatch(setStatusFilter('All'));
    dispatch(setPaymentFilter('All'));
    dispatch(setDateRange({ start: '', end: '' }));
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search by Order ID, Customer Name, or Email..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          className="pl-9 bg-card/60 backdrop-blur-md border-border/50 focus-visible:ring-primary h-10 rounded-xl"
        />
      </div>

      <div className="flex flex-wrap md:flex-nowrap gap-4">
        {/* Order Status Filter */}
        <div className="w-full md:w-[160px]">
          <Select
            value={statusFilter}
            onValueChange={(val) => val && dispatch(setStatusFilter(val))}
          >
            <SelectTrigger className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl">
              <SelectValue placeholder="Order Status" />
            </SelectTrigger>
            <SelectContent className="border-border/50 rounded-xl">
              <SelectItem value="All" className="rounded-lg">All Statuses</SelectItem>
              <SelectItem value="pending" className="rounded-lg">Pending</SelectItem>
              <SelectItem value="confirmed" className="rounded-lg">Confirmed</SelectItem>
              <SelectItem value="processing" className="rounded-lg">Processing</SelectItem>
              <SelectItem value="packed" className="rounded-lg">Packed</SelectItem>
              <SelectItem value="shipped" className="rounded-lg">Shipped</SelectItem>
              <SelectItem value="out_for_delivery" className="rounded-lg">Out for Delivery</SelectItem>
              <SelectItem value="delivered" className="rounded-lg">Delivered</SelectItem>
              <SelectItem value="cancelled" className="rounded-lg">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Payment Status Filter */}
        <div className="w-full md:w-[160px]">
          <Select
            value={paymentFilter}
            onValueChange={(val) => val && dispatch(setPaymentFilter(val))}
          >
            <SelectTrigger className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl">
              <SelectValue placeholder="Payment Status" />
            </SelectTrigger>
            <SelectContent className="border-border/50 rounded-xl">
              <SelectItem value="All" className="rounded-lg">All Payments</SelectItem>
              <SelectItem value="paid" className="rounded-lg">Paid</SelectItem>
              <SelectItem value="pending" className="rounded-lg">Pending</SelectItem>
              <SelectItem value="failed" className="rounded-lg">Failed</SelectItem>
              <SelectItem value="refunded" className="rounded-lg">Refunded</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Date Range Filters */}
        <div className="w-full md:w-[140px]">
          <Input 
            type="date" 
            value={dateRange?.start || ''}
            onChange={(e) => dispatch(setDateRange({ start: e.target.value, end: dateRange?.end || '' }))}
            className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl text-muted-foreground w-full"
            title="Start Date"
          />
        </div>
        <div className="w-full md:w-[140px]">
          <Input 
            type="date" 
            value={dateRange?.end || ''}
            onChange={(e) => dispatch(setDateRange({ start: dateRange?.start || '', end: e.target.value }))}
            className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl text-muted-foreground w-full"
            title="End Date"
          />
        </div>

        {/* Reset Filters */}
        <Button 
          variant="outline" 
          onClick={handleReset} 
          className="rounded-xl border-border/50 h-10 px-4 text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
}
