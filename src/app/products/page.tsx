'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';

import {
  fetchStart,
  fetchSuccess,
  fetchFailure,
  addProduct,
  updateProduct,
  deleteProduct,
  setSearchQuery,
  setCategoryFilter,
} from '@/store/productSlice';
import api from '@/lib/api';
import { Product } from '@/types';
import { productSchema, ProductFormValues } from '@/lib/validation/productSchema';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TableSkeleton } from '@/components/shared/LoadingSkeleton';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiLoader, FiAlertTriangle, FiInbox, FiRefreshCcw } from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '@/hooks';

export default function ProductsPage() {
  const dispatch = useAppDispatch();
  const { items: products, isLoading, error, searchQuery, categoryFilter } = useAppSelector((state) => state.products);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form setup — pass input type (z.input) and output type (ProductFormValues) separately
  // to satisfy zodResolver's typing when z.coerce is used (coerce has unknown input type)
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof productSchema>, unknown, ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: undefined,
      category: '',
      stock: undefined,
      image: '',
      status: 'draft',
    },
  });

  // Fetch initial products
  useEffect(() => {
    async function loadProducts() {
      if (products.length > 7) return; // Prevent double fetch if already loaded in mock
      dispatch(fetchStart());
      try {
        const res = await api.get<Product[]>('/api/products');
        dispatch(fetchSuccess(res.data));
      } catch (err: any) {
        dispatch(fetchFailure(err.message || 'Failed to fetch products.'));
      }
    }
    loadProducts();
  }, [dispatch, products.length]);

  // Handle open add modal
  const handleOpenAdd = () => {
    setFormMode('add');
    setEditingProduct(null);
    reset({
      name: '',
      description: '',
      price: 0,
      category: '',
      stock: 0,
      image: '',
      status: 'draft',
    });
    setIsFormOpen(true);
  };

  // Handle open edit modal
  const handleOpenEdit = (product: Product) => {
    setFormMode('edit');
    setEditingProduct(product);
    reset({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      image: product.image,
      status: product.status,
    });
    setIsFormOpen(true);
  };

  // Handle form submission (create/update)
  const onSubmit = async (data: ProductFormValues) => {
    try {
      setIsSubmitting(true);
      if (formMode === 'add') {
        const res = await api.post<Product>('/api/products', data);
        dispatch(addProduct(res.data));
      } else if (formMode === 'edit' && editingProduct) {
        const res = await api.put<Product>(`/api/products/${editingProduct.id}`, data);
        dispatch(updateProduct(res.data));
      }
      setIsFormOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to save product.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle open delete confirmation
  const handleOpenDelete = (id: string) => {
    setDeletingId(id);
    setIsDeleteOpen(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    if (!deletingId) return;
    try {
      setIsSubmitting(true);
      await api.delete(`/api/products/${deletingId}`);
      dispatch(deleteProduct(deletingId));
      setIsDeleteOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to delete product.');
    } finally {
      setIsSubmitting(false);
      setDeletingId(null);
    }
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  const getStatusBadge = (status: Product['status']) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/10">Active</Badge>;
      case 'draft':
        return <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/10">Draft</Badge>;
      case 'archived':
        return <Badge className="bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20 hover:bg-zinc-500/10">Archived</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Products</h1>
          <p className="text-muted-foreground text-sm">
            Manage your store inventory, list products, track pricing and stocks.
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="rounded-xl shadow-sm">
          <FiPlus className="mr-1.5 h-4 w-4" /> Add Product
        </Button>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-500 text-sm flex items-center">
          <FiAlertTriangle className="w-5 h-5 mr-2 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Filters and Search controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 mt-4">
        {/* Search */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search products by name or description..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="pl-9 bg-card/60 backdrop-blur-md border-border/50 focus-visible:ring-primary h-10 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap md:flex-nowrap gap-4">
          {/* Category Filter */}
          <div className="w-full md:w-[200px]">
            <Select
              value={categoryFilter}
              onValueChange={(val) => val && dispatch(setCategoryFilter(val))}
            >
              <SelectTrigger className="bg-card/60 backdrop-blur-md border-border/50 h-10 rounded-xl">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="border-border/50 rounded-xl">
                {categories.map((c) => (
                  <SelectItem key={c} value={c} className="rounded-lg">
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Reset Filters */}
          <Button 
            variant="outline" 
            onClick={() => {
              dispatch(setSearchQuery(''));
              dispatch(setCategoryFilter('All'));
            }} 
            className="rounded-xl border-border/50 h-10 px-4 text-muted-foreground hover:text-foreground bg-card/60 backdrop-blur-md"
          >
            <FiRefreshCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {/* Products Table */}
      {isLoading ? (
        <TableSkeleton rows={6} cols={5} />
      ) : filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
          <FiInbox className="w-10 h-10 text-muted-foreground mb-3" />
          <h3 className="font-semibold text-lg text-foreground">No Products Found</h3>
          <p className="text-sm text-muted-foreground max-w-sm mt-1">
            Try adjusting your search criteria or add a new product using the button above.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/15 border-b border-border/50">
              <TableRow>
                <TableHead className="pl-6 w-[80px]">Image</TableHead>
                <TableHead>Product details</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-6 w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id} className="border-b border-border/40 hover:bg-muted/20">
                  <TableCell className="pl-6 py-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=100&h=100&q=80'}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-xl border border-border/40 bg-secondary"
                    />
                  </TableCell>
                  <TableCell className="font-medium py-4">
                    <div className="font-semibold text-foreground text-sm md:text-base">{product.name}</div>
                    <div className="text-xs text-muted-foreground max-w-[320px] truncate">{product.description}</div>
                  </TableCell>
                  <TableCell className="text-sm py-4">{product.category}</TableCell>
                  <TableCell className="font-semibold text-sm py-4">{formatCurrency(product.price)}</TableCell>
                  <TableCell className="text-sm py-4">
                    <div className="flex items-center space-x-1.5">
                      <span>{product.stock} items</span>
                      {product.stock === 0 && (
                        <Badge variant="destructive" className="text-[10px] px-1.5 py-0.5">Out of Stock</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">{getStatusBadge(product.status)}</TableCell>
                  <TableCell className="text-right pr-6 py-4 space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenEdit(product)}
                      className="w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground"
                    >
                      <FiEdit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenDelete(product.id)}
                      className="w-8 h-8 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Add / Edit Dialog Form */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[500px] border border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">
              {formMode === 'add' ? 'Add New Product' : 'Edit Product'}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Provide the details below to save your product details in the store database.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Product Name *</label>
              <Input
                placeholder="e.g. AcousticMax Wireless Headphones"
                {...register('name')}
                className={errors.name ? 'border-rose-500 focus-visible:ring-rose-500' : 'border-border/50'}
              />
              {errors.name && <p className="text-xs text-rose-500 font-medium">{errors.name.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Category */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Category *</label>
                <Input
                  placeholder="e.g. Audio, Peripherals"
                  {...register('category')}
                  className={errors.category ? 'border-rose-500 focus-visible:ring-rose-500' : 'border-border/50'}
                />
                {errors.category && <p className="text-xs text-rose-500 font-medium">{errors.category.message}</p>}
              </div>

              {/* Status */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Status</label>
                <select
                  {...register('status')}
                  className="flex h-9 w-full rounded-md border border-border/50 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-900"
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Price */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Price ($) *</label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="199.99"
                  {...register('price')}
                  className={errors.price ? 'border-rose-500 focus-visible:ring-rose-500' : 'border-border/50'}
                />
                {errors.price && <p className="text-xs text-rose-500 font-medium">{errors.price.message}</p>}
              </div>

              {/* Stock */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Stock Quantity *</label>
                <Input
                  type="number"
                  placeholder="50"
                  {...register('stock')}
                  className={errors.stock ? 'border-rose-500 focus-visible:ring-rose-500' : 'border-border/50'}
                />
                {errors.stock && <p className="text-xs text-rose-500 font-medium">{errors.stock.message}</p>}
              </div>
            </div>

            {/* Image URL */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Product Image URL</label>
              <Input
                placeholder="https://images.unsplash.com/photo-..."
                {...register('image')}
                className={errors.image ? 'border-rose-500 focus-visible:ring-rose-500' : 'border-border/50'}
              />
              {errors.image && <p className="text-xs text-rose-500 font-medium">{errors.image.message}</p>}
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Description</label>
              <textarea
                placeholder="Describe this product..."
                {...register('description')}
                rows={3}
                className="flex min-h-[60px] w-full rounded-md border border-border/50 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-900"
              />
              {errors.description && <p className="text-xs text-rose-500 font-medium">{errors.description.message}</p>}
            </div>

            <DialogFooter className="pt-2">
              <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} className="shadow-sm">
                {isSubmitting && <FiLoader className="mr-2 animate-spin w-4 h-4" />}
                {formMode === 'add' ? 'Add Product' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-[420px] border border-border/50 bg-popover/95 backdrop-blur-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center text-rose-500 text-lg font-bold">
              <FiAlertTriangle className="mr-2 w-5 h-5 flex-shrink-0" /> Delete Product
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground pt-1.5">
              Are you sure you want to delete this product? This action is permanent and cannot be undone. It will remove the product from your dashboard inventory.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="pt-4">
            <Button variant="ghost" onClick={() => setIsDeleteOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isSubmitting} className="shadow-sm">
              {isSubmitting && <FiLoader className="mr-2 animate-spin w-4 h-4" />}
              Delete Permanently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
