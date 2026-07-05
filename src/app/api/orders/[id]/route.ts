import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

type Params = Promise<{ id: string }>;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function PATCH(req: NextRequest, { params }: { params: Params }) {
  await delay(400);
  try {
    const { id } = await params;
    const body = await req.json();

    const existing = db.getOrderById(id);
    if (!existing) {
      return NextResponse.json({ message: 'Order not found' }, { status: 404 });
    }

    const updated = db.updateOrderStatus(id, body.status, body.paymentStatus);
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
