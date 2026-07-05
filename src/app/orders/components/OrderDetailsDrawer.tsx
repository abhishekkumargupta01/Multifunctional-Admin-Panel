'use client';

import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Order } from '@/types';
import { OrderInvoice } from './OrderInvoice';
import { Printer, Download, MapPin, CreditCard, ShoppingCart, Truck, CheckCircle, Package, Clock, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useAppDispatch } from '@/hooks';
import { updateOrderStatus } from '@/store/orderSlice';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface OrderDetailsDrawerProps {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderDetailsDrawer({ order, open, onOpenChange }: OrderDetailsDrawerProps) {
  const dispatch = useAppDispatch();
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: invoiceRef,
    documentTitle: order ? `Invoice-${order.id}` : 'Invoice',
  });

  if (!order) return null;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'confirmed': return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case 'processing': return <Package className="w-4 h-4 text-indigo-500" />;
      case 'packed': return <Package className="w-4 h-4 text-purple-500" />;
      case 'shipped': return <Truck className="w-4 h-4 text-cyan-500" />;
      case 'out_for_delivery': return <Truck className="w-4 h-4 text-teal-500" />;
      case 'delivered': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-rose-500" />;
      default: return <Clock className="w-4 h-4" />;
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

  const handleStatusChange = (newStatus: Order['status']) => {
    let paymentStatus: Order['paymentStatus'] | undefined;
    if (newStatus === 'delivered' && order.paymentStatus !== 'paid') {
      paymentStatus = 'paid';
    } else if (newStatus === 'cancelled') {
      paymentStatus = 'refunded';
    }
    dispatch(updateOrderStatus({ id: order.id, status: newStatus, paymentStatus }));
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="sm:max-w-[600px] w-full p-0 flex flex-col bg-popover/95 backdrop-blur-xl border-l border-border/50 overflow-hidden shadow-2xl">
          <SheetHeader className="p-6 border-b border-border/50 bg-secondary/10">
            <div className="flex items-start justify-between pr-8">
              <div>
                <SheetTitle className="text-xl font-bold flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                  Order Details
                </SheetTitle>
                <SheetDescription className="mt-1.5 flex items-center gap-2">
                  <span className="font-mono bg-secondary/50 px-2 py-0.5 rounded-md text-foreground">{order.id}</span>
                  <span className="text-muted-foreground">&bull;</span>
                  <span className="text-muted-foreground">{format(new Date(order.createdAt), 'MMM dd, yyyy HH:mm')}</span>
                </SheetDescription>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={() => handlePrint()} title="Print / Download PDF" className="bg-background/50 backdrop-blur-md">
                  <Printer className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="mt-4 flex items-center gap-4">
              <div className="flex-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Update Status</label>
                <Select value={order.status} onValueChange={(val) => handleStatusChange(val as Order['status'])}>
                  <SelectTrigger className="h-9 bg-background/50 border-border/50 rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-border/50">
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
              <div className="flex-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Payment Status</label>
                <div className="h-9 flex items-center">
                  {getPaymentBadge(order.paymentStatus)}
                </div>
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
            {/* Customer & Addresses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Shipping Address
                </h4>
                <div className="p-4 rounded-xl border border-border/40 bg-secondary/10 space-y-1 text-sm">
                  <div className="font-semibold text-foreground">{order.customerName}</div>
                  <div className="text-muted-foreground text-xs mb-2">{order.customerEmail}</div>
                  <div className="text-muted-foreground leading-relaxed">{order.shippingAddress}</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" /> Payment Method
                </h4>
                <div className="p-4 rounded-xl border border-border/40 bg-secondary/10 space-y-1 text-sm h-full">
                  <div className="font-semibold text-foreground">{order.paymentMethod}</div>
                  <div className="text-muted-foreground mt-2">
                    Billing address same as shipping address.
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Order Items</h4>
              <div className="rounded-xl border border-border/40 overflow-hidden bg-secondary/5">
                <table className="w-full text-sm text-left">
                  <thead className="bg-secondary/20 border-b border-border/40 text-xs font-medium text-muted-foreground">
                    <tr>
                      <th className="p-3 pl-4">Product</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Price</th>
                      <th className="p-3 text-right pr-4">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/20">
                    {order.products.map((item, idx) => (
                      <tr key={idx} className="hover:bg-secondary/10 transition-colors">
                        <td className="p-3 pl-4 font-medium text-foreground">{item.name}</td>
                        <td className="p-3 text-center text-muted-foreground">{item.quantity}</td>
                        <td className="p-3 text-right text-muted-foreground">{formatCurrency(item.price)}</td>
                        <td className="p-3 text-right pr-4 font-semibold text-foreground">
                          {formatCurrency(item.price * item.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-full sm:w-2/3 md:w-1/2 space-y-2 text-sm bg-secondary/5 p-4 rounded-xl border border-border/40">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>{formatCurrency(order.tax)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{order.shippingCharge === 0 ? 'Free' : formatCurrency(order.shippingCharge)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-500">
                    <span>Discount</span>
                    <span>-{formatCurrency(order.discount)}</span>
                  </div>
                )}
                <div className="border-t border-border/40 pt-2 mt-2 flex justify-between font-bold text-lg text-foreground">
                  <span>Total</span>
                  <span className="text-primary">{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-4 pb-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Order Timeline</h4>
              <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border/50 before:to-transparent">
                {order.timeline.map((event, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-background bg-secondary/80 text-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 absolute -left-[27px] md:static">
                      {getStatusIcon(event.status)}
                    </div>
                    <div className="w-full md:w-[calc(50%-2rem)] p-3 rounded-xl border border-border/40 bg-secondary/10 shadow-sm text-sm">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-semibold text-foreground capitalize">{event.status.replace('_', ' ')}</div>
                        <time className="text-xs font-medium text-muted-foreground">{format(new Date(event.date), 'MMM dd, HH:mm')}</time>
                      </div>
                      <div className="text-muted-foreground text-xs">{event.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </SheetContent>
      </Sheet>

      {/* Hidden Invoice Component for Printing */}
      <OrderInvoice ref={invoiceRef} order={order} />
    </>
  );
}
