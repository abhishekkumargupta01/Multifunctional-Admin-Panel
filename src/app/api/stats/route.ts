import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(req: NextRequest) {
  await delay(600); // slightly longer delay for full stats to show skeleton loading nicely
  try {
    const stats = db.getStats();
    return NextResponse.json(stats);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
