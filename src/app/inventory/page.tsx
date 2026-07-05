'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setSearchQuery, setStatusFilter, setDateRange, updateProduct } from '@/store/productSlice';
import { Product } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, Edit2, Archive, AlertTriangle, Boxes, TrendingDown, PackageMinus, RotateCcw } from 'lucide-react';

export default function InventoryPage() {
  const dispatch = useAppDispatch();
  const { items: products, searchQuery, statusFilter, dateRange } = useAppSelector((state) => state.products);

  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newStock, setNewStock] = useState<number>(0);

  const handleOpenUpdate = (product: Product) => {
    setEditingProduct(product);
    setNewStock(product.stock);
    setIsUpdateOpen(true);
  };

  const handleUpdateStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      dispatch(updateProduct({ ...editingProduct, stock: newStock }));
      setIsUpdateOpen(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    
    let matchesDate = true;
    if (dateRange?.start || dateRange?.end) {
      const itemDate = new Date(p.createdAt);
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

  // Derived Stats
  const totalStock = products.reduce((acc, curr) => acc + curr.stock, 0);
  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Inventory</h1>
          <p className="text-muted-foreground text-sm">
            Track stock levels, update quantities, and manage out-of-stock items.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 flex flex-col relative overflow-hidden group hover:border-primary/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Boxes className="w-16 h-16 text-primary" />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
              <Boxes className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Stock Units</p>
              <h3 className="text-2xl font-bold text-foreground">{totalStock.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 flex flex-col relative overflow-hidden group hover:border-amber-500/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingDown className="w-16 h-16 text-amber-500" />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Low Stock (≤ 10)</p>
              <h3 className="text-2xl font-bold text-foreground">{lowStockCount}</h3>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 flex flex-col relative overflow-hidden group hover:border-rose-500/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <PackageMinus className="w-16 h-16 text-rose-500" />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-rose-500/10 rounded-xl text-rose-500">
              <PackageMinus className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Out of Stock</p>
              <h3 className="text-2xl font-bold text-foreground">{outOfStockCount}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6 mt-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search inventory by product name or category..."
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
                <SelectItem value="draft" className="rounded-lg">Draft</SelectItem>
                <SelectItem value="archived" className="rounded-lg">Archived</SelectItem>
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

      <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/15 border-b border-border/50">
            <TableRow>
              <TableHead className="pl-6 w-[80px]">Image</TableHead>
              <TableHead>Product Name</TableHead>
              <TableHead>SKU / Category</TableHead>
              <TableHead>Stock Level</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-6 w-[120px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id} className="border-b border-border/40 hover:bg-muted/20">
                <TableCell className="pl-6 py-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-xl border border-border/40 bg-secondary"
                  />
                </TableCell>
                <TableCell className="font-medium py-4">
                  <div className="font-semibold text-foreground">{product.name}</div>
                  <div className="text-xs text-muted-foreground">ID: {product.id}</div>
                </TableCell>
                <TableCell className="py-4 text-sm">{product.category}</TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">{product.stock}</span>
                    {product.stock === 0 && (
                      <Badge variant="destructive" className="text-[10px] px-1.5 py-0.5">Out of Stock</Badge>
                    )}
                    {product.stock > 0 && product.stock <= 10 && (
                      <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 text-[10px] px-1.5 py-0.5">Low Stock</Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  {product.status === 'active' ? (
                    <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">Active</Badge>
                  ) : product.status === 'draft' ? (
                    <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">Draft</Badge>
                  ) : (
                    <Badge className="bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20">Archived</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right pr-6 py-4 space-x-1">
                  <Button variant="ghost" size="sm" onClick={() => handleOpenUpdate(product)} className="rounded-lg text-primary hover:bg-primary/10">
                    Update
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Update Stock Dialog */}
      <Dialog open={isUpdateOpen} onOpenChange={setIsUpdateOpen}>
        <DialogContent className="sm:max-w-[420px] border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Update Stock Quantity</DialogTitle>
            <DialogDescription>
              Update the available inventory for {editingProduct?.name}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdateStock} className="space-y-4 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">New Stock Quantity *</label>
              <Input
                type="number"
                required
                min="0"
                value={newStock}
                onChange={(e) => setNewStock(parseInt(e.target.value) || 0)}
                className="border-border/50"
              />
            </div>
            <DialogFooter className="pt-4">
              <Button type="button" variant="ghost" onClick={() => setIsUpdateOpen(false)}>Cancel</Button>
              <Button type="submit">Update Stock</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
