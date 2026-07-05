'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { addCategory, updateCategory, deleteCategory, setSearchQuery, setStatusFilter, setDateRange } from '@/store/categorySlice';
import { Category } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, Edit2, Trash2, Inbox, AlertTriangle, RotateCcw } from 'lucide-react';

export default function CategoriesPage() {
  const dispatch = useAppDispatch();
  const { items: categories, searchQuery, statusFilter, dateRange } = useAppSelector((state) => state.categories);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    status: 'active' as 'active' | 'inactive',
  });

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setFormMode('add');
    setFormData({ name: '', description: '', image: '', status: 'active' });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (category: Category) => {
    setFormMode('edit');
    setEditingId(category.id);
    setFormData({
      name: category.name,
      description: category.description,
      image: category.image,
      status: category.status,
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (formMode === 'add') {
      const newCategory: Category = {
        id: `cat-${Date.now()}`,
        name: formData.name,
        description: formData.description,
        image: formData.image || 'https://images.unsplash.com/photo-1555529733-0e670560f4e1?auto=format&fit=crop&w=100&h=100&q=80',
        productCount: 0,
        status: formData.status,
        createdAt: new Date().toISOString(),
      };
      dispatch(addCategory(newCategory));
    } else if (editingId) {
      const existing = categories.find(c => c.id === editingId);
      if (existing) {
        dispatch(updateCategory({
          ...existing,
          name: formData.name,
          description: formData.description,
          image: formData.image,
          status: formData.status,
        }));
      }
    }
    setIsFormOpen(false);
  };

  const handleDelete = () => {
    if (deletingId) {
      dispatch(deleteCategory(deletingId));
      setIsDeleteOpen(false);
    }
  };

  const filteredCategories = categories.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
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
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Categories</h1>
          <p className="text-muted-foreground text-sm">
            Organize your products into categories for easier navigation.
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="rounded-xl shadow-sm">
          <Plus className="mr-1.5 h-4 w-4" /> Add Category
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6 mt-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search categories..."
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

      {filteredCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
          <Inbox className="w-10 h-10 text-muted-foreground mb-3" />
          <h3 className="font-semibold text-lg text-foreground">No Categories Found</h3>
          <p className="text-sm text-muted-foreground max-w-sm mt-1">
            Try adjusting your search criteria or add a new category.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/15 border-b border-border/50">
              <TableRow>
                <TableHead className="pl-6 w-[80px]">Image</TableHead>
                <TableHead>Category Details</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-6 w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCategories.map((category) => (
                <TableRow key={category.id} className="border-b border-border/40 hover:bg-muted/20">
                  <TableCell className="pl-6 py-4">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-12 h-12 object-cover rounded-xl border border-border/40 bg-secondary"
                    />
                  </TableCell>
                  <TableCell className="font-medium py-4">
                    <div className="font-semibold text-foreground">{category.name}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-[300px]">{category.description}</div>
                  </TableCell>
                  <TableCell className="py-4 text-sm">{category.productCount} Items</TableCell>
                  <TableCell className="py-4">
                    {category.status === 'active' ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">Active</Badge>
                    ) : (
                      <Badge className="bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20">Inactive</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right pr-6 py-4 space-x-1">
                    <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(category)} className="w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { setDeletingId(category.id); setIsDeleteOpen(true); }} className="w-8 h-8 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10">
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
            <DialogTitle>{formMode === 'add' ? 'Add Category' : 'Edit Category'}</DialogTitle>
            <DialogDescription>Fill in the category details below.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Name *</label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="border-border/50"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
                className="flex w-full rounded-md border border-border/50 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:bg-zinc-900"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Image URL</label>
              <Input
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                className="border-border/50"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value as 'active' | 'inactive'})}
                className="flex h-9 w-full rounded-md border border-border/50 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-ring dark:bg-zinc-900"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <DialogFooter className="pt-4">
              <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>Cancel</Button>
              <Button type="submit">Save Category</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-[420px] border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center text-rose-500 font-bold">
              <AlertTriangle className="mr-2 w-5 h-5" /> Delete Category
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this category? This action cannot be undone.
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
