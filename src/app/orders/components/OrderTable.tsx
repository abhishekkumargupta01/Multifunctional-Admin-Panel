'use client';

import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Order } from '@/types';
import { Eye, Edit2, Trash2, Clock, CheckCircle, Truck, Package, XCircle, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import { format } from 'date-fns';

interface OrderTableProps {
  orders: Order[];
  selectedIds: string[];
  onSelectIds: (ids: string[]) => void;
  onViewOrder: (order: Order) => void;
  onDeleteOrder: (id: string) => void;
  isLoading: boolean;
}

export function OrderTable({ orders, selectedIds, onSelectIds, onViewOrder, onDeleteOrder, isLoading }: OrderTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(orders.length / pageSize);

  const paginatedOrders = orders.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectIds(paginatedOrders.map(o => o.id));
    } else {
      onSelectIds([]);
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      onSelectIds([...selectedIds, id]);
    } else {
      onSelectIds(selectedIds.filter(selectedId => selectedId !== id));
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-amber-500 mr-2" />;
      case 'confirmed': return <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />;
      case 'processing': return <Package className="w-4 h-4 text-indigo-500 mr-2" />;
      case 'packed': return <Package className="w-4 h-4 text-purple-500 mr-2" />;
      case 'shipped': return <Truck className="w-4 h-4 text-cyan-500 mr-2" />;
      case 'out_for_delivery': return <Truck className="w-4 h-4 text-teal-500 mr-2" />;
      case 'delivered': return <CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-rose-500 mr-2" />;
      default: return <Clock className="w-4 h-4 mr-2" />;
    }
  };

  const getPaymentBadge = (paymentStatus: string) => {
    switch (paymentStatus) {
      case 'paid':
        return <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/10">Paid</Badge>;
      case 'pending':
        return <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/10">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500/10">Failed</Badge>;
      case 'refunded':
        return <Badge className="bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 hover:bg-purple-500/10">Refunded</Badge>;
      default:
        return <Badge variant="secondary">{paymentStatus}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md p-12 text-center flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center border border-dashed border-border/50 bg-card/45 rounded-2xl">
        <Inbox className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
        <h3 className="font-semibold text-xl text-foreground">No Orders Found</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-2">
          Try adjusting your filters or search criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-secondary/20 border-b border-border/50">
              <TableRow>
                <TableHead className="w-[50px] pl-6 py-4">
                  <Checkbox 
                    checked={paginatedOrders.length > 0 && selectedIds.length === paginatedOrders.length}
                    onCheckedChange={(checked) => handleSelectAll(checked as boolean)}
                  />
                </TableHead>
                <TableHead className="whitespace-nowrap font-semibold">Order ID</TableHead>
                <TableHead className="whitespace-nowrap font-semibold">Customer</TableHead>
                <TableHead className="whitespace-nowrap font-semibold">Date</TableHead>
                <TableHead className="whitespace-nowrap font-semibold">Status</TableHead>
                <TableHead className="whitespace-nowrap font-semibold">Payment</TableHead>
                <TableHead className="whitespace-nowrap font-semibold">Total</TableHead>
                <TableHead className="text-right pr-6 whitespace-nowrap font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedOrders.map((order) => (
                <TableRow 
                  key={order.id} 
                  className={`border-b border-border/40 hover:bg-secondary/10 transition-colors ${selectedIds.includes(order.id) ? 'bg-primary/5 hover:bg-primary/10' : ''}`}
                >
                  <TableCell className="pl-6 py-4">
                    <Checkbox 
                      checked={selectedIds.includes(order.id)}
                      onCheckedChange={(checked) => handleSelectOne(order.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell className="font-medium text-sm py-4 whitespace-nowrap">
                    {order.id}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={order.customerAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${order.customerName}`}
                        alt={order.customerName}
                        className="w-8 h-8 rounded-full border border-border/50 bg-secondary"
                      />
                      <div>
                        <div className="font-semibold text-foreground text-sm whitespace-nowrap">{order.customerName}</div>
                        <div className="text-xs text-muted-foreground whitespace-nowrap">{order.customerEmail}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm py-4 whitespace-nowrap text-muted-foreground">
                    {format(new Date(order.createdAt), 'MMM dd, yyyy')}
                  </TableCell>
                  <TableCell className="py-4 whitespace-nowrap">
                    <div className="flex items-center capitalize text-sm font-medium">
                      {getStatusIcon(order.status)}
                      {order.status.replace('_', ' ')}
                    </div>
                  </TableCell>
                  <TableCell className="py-4 whitespace-nowrap">
                    {getPaymentBadge(order.paymentStatus)}
                  </TableCell>
                  <TableCell className="py-4 whitespace-nowrap">
                    <div className="font-semibold text-sm">{formatCurrency(order.totalAmount)}</div>
                    <div className="text-xs text-muted-foreground">{order.products.length} {order.products.length === 1 ? 'item' : 'items'}</div>
                  </TableCell>
                  <TableCell className="text-right pr-6 py-4 whitespace-nowrap">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onViewOrder(order)}
                        className="w-8 h-8 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDeleteOrder(order.id)}
                        className="w-8 h-8 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                        title="Delete Order"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <div className="text-xs text-muted-foreground">
            Showing <span className="font-medium text-foreground">{(currentPage - 1) * pageSize + 1}</span> to <span className="font-medium text-foreground">{Math.min(currentPage * pageSize, orders.length)}</span> of <span className="font-medium text-foreground">{orders.length}</span> orders
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0 rounded-lg border-border/50 bg-card/60 backdrop-blur-md"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-sm font-medium px-2 text-foreground">
              {currentPage} / {totalPages}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="h-8 w-8 p-0 rounded-lg border-border/50 bg-card/60 backdrop-blur-md"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
