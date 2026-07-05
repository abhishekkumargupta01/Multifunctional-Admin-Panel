import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(req: NextRequest) {
  await delay(400);
  try {
    const customers = db.getCustomers();
    return NextResponse.json(customers);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
