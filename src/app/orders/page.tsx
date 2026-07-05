'use client';

import { useEffect, useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import {
  fetchOrdersStart,
  fetchOrdersSuccess,
  fetchOrdersFailure,
  bulkUpdateOrderStatus,
  bulkDeleteOrders,
  deleteOrder,
} from '@/store/orderSlice';
import api from '@/lib/api';
import { Order } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, Loader2, Download, Trash2, CheckSquare } from 'lucide-react';
import { toast } from 'sonner';

// Components
import { OrderStats } from './components/OrderStats';
import { OrderFilters } from './components/OrderFilters';
import { OrderTable } from './components/OrderTable';
import { OrderDetailsDrawer } from './components/OrderDetailsDrawer';
import { exportOrdersToCSV } from '@/lib/exportUtils';

export default function OrdersPage() {
  const dispatch = useAppDispatch();
  const { items: orders, isLoading, error, statusFilter, paymentFilter, searchQuery, dateRange } = useAppSelector((state) => state.orders);

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Bulk action states
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);
  const [bulkStatusValue, setBulkStatusValue] = useState<string>('');

  // Delete single state
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadOrders() {
      if (orders.length > 0) return; // Prevent double fetch if already loaded
      dispatch(fetchOrdersStart());
      try {
        const res = await api.get<Order[]>('/api/orders');
        dispatch(fetchOrdersSuccess(res.data));
      } catch (err: any) {
        dispatch(fetchOrdersFailure(err.message || 'Failed to fetch orders.'));
      }
    }
    loadOrders();
  }, [dispatch, orders.length]);

  // Derived filtered orders
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch =
        o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
      const matchesPayment = paymentFilter === 'All' || o.paymentStatus === paymentFilter;

      let matchesDate = true;
      if (dateRange?.start || dateRange?.end) {
        const orderDate = new Date(o.createdAt);
        orderDate.setHours(0, 0, 0, 0);

        if (dateRange.start) {
          const startDate = new Date(dateRange.start);
          startDate.setHours(0, 0, 0, 0);
          if (orderDate < startDate) matchesDate = false;
        }
        if (dateRange.end) {
          const endDate = new Date(dateRange.end);
          endDate.setHours(23, 59, 59, 999);
          if (orderDate > endDate) matchesDate = false;
        }
      }

      return matchesSearch && matchesStatus && matchesPayment && matchesDate;
    });
  }, [orders, searchQuery, statusFilter, paymentFilter, dateRange]);

  const handleExportCSV = () => {
    const dataToExport = selectedIds.length > 0
      ? orders.filter(o => selectedIds.includes(o.id))
      : filteredOrders;

    exportOrdersToCSV(dataToExport);
    toast.success(`Exported ${dataToExport.length} orders to CSV`);
  };

  const handleBulkStatusChange = () => {
    if (!bulkStatusValue || selectedIds.length === 0) return;
    dispatch(bulkUpdateOrderStatus({ ids: selectedIds, status: bulkStatusValue as Order['status'] }));
    setBulkStatusValue('');
    setSelectedIds([]);
    toast.success(`Updated status for ${selectedIds.length} orders`);
  };

  const confirmBulkDelete = () => {
    dispatch(bulkDeleteOrders(selectedIds));
    setIsBulkDeleteOpen(false);
    toast.success(`Deleted ${selectedIds.length} orders successfully`);
    setSelectedIds([]);
  };

  const confirmSingleDelete = () => {
    if (deletingId) {
      dispatch(deleteOrder(deletingId));
      setDeletingId(null);
      toast.success('Order deleted successfully');
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Orders Management</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track, manage, and analyze your customer orders efficiently.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={handleExportCSV} variant="outline" className="rounded-xl shadow-sm bg-card/60 backdrop-blur-md">
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-500 text-sm flex items-center">
          <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Analytics & Stats section */}
      <OrderStats />
      {/* Bulk Actions Bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between p-3 mb-6 rounded-xl border border-primary/20 bg-primary/5 text-primary shadow-sm animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center">
            <CheckSquare className="w-5 h-5 mr-2" />
            <span className="font-semibold text-sm">{selectedIds.length} orders selected</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Select value={bulkStatusValue} onValueChange={(val) => setBulkStatusValue(val || '')}>
                <SelectTrigger className="w-[140px] h-9 bg-background/60 border-primary/20">
                  <SelectValue placeholder="Update Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm" onClick={handleBulkStatusChange} disabled={!bulkStatusValue}>
                Apply
              </Button>
            </div>
            <div className="w-px h-6 bg-primary/20 mx-1"></div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setIsBulkDeleteOpen(true)}
              className="bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white border-0 shadow-none"
            >
              <Trash2 className="w-4 h-4 mr-1.5" /> Delete Selected
            </Button>
          </div>
        </div>
      )}

      {/* Filters */}
      <OrderFilters />

      {/* Table */}
      <OrderTable
        orders={filteredOrders}
        selectedIds={selectedIds}
        onSelectIds={setSelectedIds}
        onViewOrder={(order) => {
          setSelectedOrder(order);
          setIsDetailOpen(true);
        }}
        onDeleteOrder={(id) => setDeletingId(id)}
        isLoading={isLoading}
      />

      {/* Drawers & Dialogs */}
      <OrderDetailsDrawer
        order={selectedOrder}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
      />

      {/* Bulk Delete Dialog */}
      <Dialog open={isBulkDeleteOpen} onOpenChange={setIsBulkDeleteOpen}>
        <DialogContent className="sm:max-w-[420px] border border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center text-rose-500 text-lg font-bold">
              <AlertCircle className="mr-2 w-5 h-5 flex-shrink-0" /> Bulk Delete Orders
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground pt-2">
              You are about to permanently delete <strong>{selectedIds.length}</strong> orders. This action cannot be undone. Are you sure you want to proceed?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="pt-4">
            <Button variant="ghost" onClick={() => setIsBulkDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmBulkDelete}>Delete All Selected</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Single Delete Dialog */}
      <Dialog open={!!deletingId} onOpenChange={(open) => !open && setDeletingId(null)}>
        <DialogContent className="sm:max-w-[420px] border border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center text-rose-500 text-lg font-bold">
              <AlertCircle className="mr-2 w-5 h-5 flex-shrink-0" /> Delete Order
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground pt-2">
              Are you sure you want to delete order <strong>{deletingId}</strong>? This action is permanent and cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="pt-4">
            <Button variant="ghost" onClick={() => setDeletingId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmSingleDelete}>Delete Permanently</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </DashboardLayout>
  );
}
