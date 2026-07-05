import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(req: NextRequest) {
  await delay(400);
  try {
    const orders = db.getOrders();
    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  await delay(500);
  try {
    const body = await req.json();

    if (!body.customerName || !body.customerEmail || !body.products || body.products.length === 0) {
      return NextResponse.json({ message: 'Missing required order details' }, { status: 400 });
    }

    const totalAmount = body.products.reduce((sum: number, p: any) => sum + (p.price * p.quantity), 0);

    const newOrder = db.addOrder({
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerAvatar: body.customerAvatar || '',
      shippingAddress: body.shippingAddress || 'N/A',
      billingAddress: body.billingAddress || 'N/A',
      products: body.products,
      subtotal: totalAmount,
      tax: totalAmount * 0.08,
      shippingCharge: 0,
      discount: 0,
      totalAmount: totalAmount * 1.08,
      status: body.status || 'pending',
      paymentStatus: body.paymentStatus || 'pending',
      paymentMethod: body.paymentMethod || 'Credit Card',
      timeline: [{ status: body.status || 'pending', date: new Date().toISOString(), description: 'Order created' }]
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
