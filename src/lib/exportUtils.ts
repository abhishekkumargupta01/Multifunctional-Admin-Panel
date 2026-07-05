import { Order } from '@/types';

export const exportOrdersToCSV = (orders: Order[], filename: string = 'orders_export.csv') => {
  if (!orders || !orders.length) return;

  const headers = [
    'Order ID',
    'Customer Name',
    'Customer Email',
    'Total Amount',
    'Subtotal',
    'Tax',
    'Shipping Charge',
    'Discount',
    'Status',
    'Payment Status',
    'Payment Method',
    'Date',
    'Items',
  ];

  const csvRows = [headers.join(',')];

  for (const order of orders) {
    const itemsString = order.products.map((p) => `${p.name} (x${p.quantity})`).join('; ');
    
    // Escape quotes and wrap strings in quotes to handle commas
    const escapeStr = (str: string) => `"${str.replace(/"/g, '""')}"`;

    const row = [
      escapeStr(order.id),
      escapeStr(order.customerName),
      escapeStr(order.customerEmail),
      order.totalAmount.toFixed(2),
      order.subtotal.toFixed(2),
      order.tax.toFixed(2),
      order.shippingCharge.toFixed(2),
      order.discount.toFixed(2),
      order.status,
      order.paymentStatus,
      escapeStr(order.paymentMethod),
      new Date(order.createdAt).toLocaleDateString(),
      escapeStr(itemsString),
    ];

    csvRows.push(row.join(','));
  }

  const csvString = csvRows.join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
