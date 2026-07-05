import React, { forwardRef } from 'react';
import { Order } from '@/types';

interface OrderInvoiceProps {
  order: Order;
}

export const OrderInvoice = forwardRef<HTMLDivElement, OrderInvoiceProps>(({ order }, ref) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString();
  };

  return (
    <div ref={ref} className="p-10 bg-white text-black font-sans w-full max-w-4xl mx-auto hidden print:block">
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-gray-200 pb-6 mb-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tighter">INVOICE</h1>
          <p className="text-gray-500 mt-1">Invoice #{order.id}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-indigo-600">AdminPanel Store</div>
          <p className="text-sm text-gray-500">123 E-Commerce Blvd</p>
          <p className="text-sm text-gray-500">Suite 400</p>
          <p className="text-sm text-gray-500">contact@adminpanel.com</p>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h3 className="text-sm font-bold uppercase text-gray-400 mb-2">Billed To</h3>
          <p className="font-semibold text-lg text-gray-800">{order.customerName}</p>
          <p className="text-gray-600">{order.customerEmail}</p>
          <p className="text-gray-600 whitespace-pre-wrap">{order.billingAddress}</p>
        </div>
        <div className="text-right">
          <h3 className="text-sm font-bold uppercase text-gray-400 mb-2">Order Details</h3>
          <p className="text-gray-600"><span className="font-semibold">Date:</span> {formatDate(order.createdAt)}</p>
          <p className="text-gray-600"><span className="font-semibold">Payment Method:</span> {order.paymentMethod}</p>
          <p className="text-gray-600"><span className="font-semibold">Status:</span> <span className="uppercase">{order.paymentStatus}</span></p>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600">
              <th className="py-3 px-4 font-bold text-sm uppercase">Item Description</th>
              <th className="py-3 px-4 font-bold text-sm uppercase text-center">Qty</th>
              <th className="py-3 px-4 font-bold text-sm uppercase text-right">Unit Price</th>
              <th className="py-3 px-4 font-bold text-sm uppercase text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {order.products.map((item, idx) => (
              <tr key={idx}>
                <td className="py-4 px-4 font-medium text-gray-800">{item.name}</td>
                <td className="py-4 px-4 text-gray-600 text-center">{item.quantity}</td>
                <td className="py-4 px-4 text-gray-600 text-right">{formatCurrency(item.price)}</td>
                <td className="py-4 px-4 font-medium text-gray-800 text-right">{formatCurrency(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end">
        <div className="w-1/2">
          <div className="flex justify-between py-2 border-b border-gray-100 text-gray-600">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100 text-gray-600">
            <span>Tax</span>
            <span>{formatCurrency(order.tax)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100 text-gray-600">
            <span>Shipping</span>
            <span>{formatCurrency(order.shippingCharge)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between py-2 border-b border-gray-100 text-green-600">
              <span>Discount</span>
              <span>-{formatCurrency(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between py-4 text-xl font-bold text-gray-900 border-t-2 border-gray-200 mt-2">
            <span>Total Amount</span>
            <span>{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-16 text-center text-gray-400 text-sm border-t border-gray-200 pt-8">
        Thank you for your business. For any inquiries about this invoice, please contact support.
      </div>
    </div>
  );
});

OrderInvoice.displayName = 'OrderInvoice';
