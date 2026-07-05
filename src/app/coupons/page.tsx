'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { addCoupon, updateCoupon, deleteCoupon, setSearchQuery, setStatusFilter, setDateRange } from '@/store/couponSlice';
import { Coupon } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, Edit2, Trash2, Inbox, AlertTriangle, Percent, RotateCcw } from 'lucide-react';

export default function CouponsPage() {
  const dispatch = useAppDispatch();
  const { items: coupons, searchQuery, statusFilter, dateRange } = useAppSelector((state) => state.coupons);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage' as 'percentage' | 'fixed',
    discountValue: 0,
    usageLimit: 0,
    expiryDate: '',
    status: 'active' as 'active' | 'inactive' | 'expired',
  });

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setFormMode('add');
    setFormData({ code: '', type: 'percentage', discountValue: 0, usageLimit: 0, expiryDate: '', status: 'active' });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (coupon: Coupon) => {
    setFormMode('edit');
    setEditingId(coupon.id);
    setFormData({
      code: coupon.code,
      type: coupon.type,
      discountValue: coupon.discountValue,
      usageLimit: coupon.usageLimit,
      expiryDate: coupon.expiryDate ? new Date(coupon.expiryDate).toISOString().substring(0, 16) : '',
      status: coupon.status,
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code) return;

    if (formMode === 'add') {
      const newCoupon: Coupon = {
        id: `coup-${Date.now()}`,
        code: formData.code.toUpperCase(),
        type: formData.type,
        discountValue: formData.discountValue,
        usageLimit: formData.usageLimit,
        usageCount: 0,
        expiryDate: new Date(formData.expiryDate).toISOString(),
        status: formData.status,
        createdAt: new Date().toISOString(),
      };
      dispatch(addCoupon(newCoupon));
    } else if (editingId) {
      const existing = coupons.find(c => c.id === editingId);
      if (existing) {
        dispatch(updateCoupon({
          ...existing,
          code: formData.code.toUpperCase(),
          type: formData.type,
          discountValue: formData.discountValue,
          usageLimit: formData.usageLimit,
          expiryDate: new Date(formData.expiryDate).toISOString(),
          status: formData.status,
        }));
      }
    }
    setIsFormOpen(false);
  };

  const handleDelete = () => {
    if (deletingId) {
      dispatch(deleteCoupon(deletingId));
      setIsDeleteOpen(false);
    }
  };

  const filteredCoupons = coupons.filter(c => {
    const matchesSearch = c.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    
    let matchesDate = true;
    if (dateRange?.start || dateRange?.end) {
      const itemDate = new Date(c.createdAt);
      itemDate.setHours(0, 0, 0, 0);
      if (dateRange.start) {
        const startDate = new Date(dateRange.start);
        startDate.setHours(0, 0, 0, 0);
        if (itemDate < startDate) matchesDate = false;
      }
      if (dateRange.end) {
        const endDate = new Date(dateRange.end);
        endDate.setHours(23, 59, 59, 999);
        if (itemDate > endDate) matchesDate = false;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleResetFilters = () => {
    dispatch(setSearchQuery(''));
    dispatch(setStatusFilter('All'));
    dispatch(setDateRange({ start: '', end: '' }));
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Coupons</h1>
          <p className="text-muted-foreground text-sm">
            Create and manage discount codes for your customers.
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="rounded-xl shadow-sm">
          <Plus className="mr-1.5 h-4 w-4" /> Create Coupon
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search by coupon code..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="pl-9 bg-card/60 backdrop-blur-md border-border/50 focus-visible:ring-primary h-10 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap md:flex-nowrap gap-4">
          <div className="w-full md:w-[160px]">
            <Select value={statusFilter} onValueChange={(val) => val && dispatch(setStatusFilter(val))}>
              <SelectTrigger className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="border-border/50 rounded-xl">
                <SelectItem value="All" className="rounded-lg">All Statuses</SelectItem>
                <SelectItem value="active" className="rounded-lg">Active</SelectItem>
                <SelectItem value="inactive" className="rounded-lg">Inactive</SelectItem>
                <SelectItem value="expired" className="rounded-lg">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>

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

          <Button 
            variant="outline" 
            onClick={handleResetFilters} 
            className="rounded-xl border-border/50 h-10 px-4 text-muted-foreground hover:text-foreground bg-card/60 backdrop-blur-md"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {filteredCoupons.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
          <Inbox className="w-10 h-10 text-muted-foreground mb-3" />
          <h3 className="font-semibold text-lg text-foreground">No Coupons Found</h3>
          <p className="text-sm text-muted-foreground max-w-sm mt-1">
            Try adjusting your search criteria or create a new coupon.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/15 border-b border-border/50">
              <TableRow>
                <TableHead className="pl-6">Code</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-6 w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCoupons.map((coupon) => (
                <TableRow key={coupon.id} className="border-b border-border/40 hover:bg-muted/20">
                  <TableCell className="pl-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Percent className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-foreground">{coupon.code}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <span className="font-medium">
                      {coupon.type === 'percentage' ? `${coupon.discountValue}% Off` : `$${coupon.discountValue} Off`}
                    </span>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="text-sm">
                      <span className="font-medium text-foreground">{coupon.usageCount}</span> / {coupon.usageLimit > 0 ? coupon.usageLimit : '∞'} used
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-sm text-muted-foreground">
                    {new Date(coupon.expiryDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="py-4">
                    {coupon.status === 'active' ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">Active</Badge>
                    ) : coupon.status === 'expired' ? (
                      <Badge className="bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20">Expired</Badge>
                    ) : (
                      <Badge className="bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20">Inactive</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right pr-6 py-4 space-x-1">
                    <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(coupon)} className="w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { setDeletingId(coupon.id); setIsDeleteOpen(true); }} className="w-8 h-8 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[500px] border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>{formMode === 'add' ? 'Create Coupon' : 'Edit Coupon'}</DialogTitle>
            <DialogDescription>Configure discount details and limits.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Coupon Code *</label>
                <Input
                  required
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                  className="border-border/50 uppercase"
                  placeholder="e.g. SUMMER2026"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                  className="flex h-9 w-full rounded-md border border-border/50 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-ring dark:bg-zinc-900"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Discount Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as 'percentage' | 'fixed'})}
                  className="flex h-9 w-full rounded-md border border-border/50 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-ring dark:bg-zinc-900"
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount ($)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Discount Value *</label>
                <Input
                  type="number"
                  required
                  min="0"
                  value={formData.discountValue}
                  onChange={(e) => setFormData({...formData, discountValue: Number(e.target.value)})}
                  className="border-border/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Usage Limit (0 = Unlimited)</label>
                <Input
                  type="number"
                  required
                  min="0"
                  value={formData.usageLimit}
                  onChange={(e) => setFormData({...formData, usageLimit: Number(e.target.value)})}
                  className="border-border/50"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Expiry Date *</label>
                <Input
                  type="datetime-local"
                  required
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                  className="border-border/50 dark:bg-zinc-900"
                />
              </div>
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>Cancel</Button>
              <Button type="submit">Save Coupon</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-[420px] border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center text-rose-500 font-bold">
              <AlertTriangle className="mr-2 w-5 h-5" /> Delete Coupon
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this coupon? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="pt-4">
            <Button variant="ghost" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
