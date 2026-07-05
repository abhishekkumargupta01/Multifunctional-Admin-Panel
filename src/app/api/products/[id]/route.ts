import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

type Params = Promise<{ id: string }>;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function PUT(req: NextRequest, { params }: { params: Params }) {
  await delay(500);
  try {
    const { id } = await params;
    const body = await req.json();
    
    const existing = db.getProductById(id);
    if (!existing) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    const price = body.price !== undefined ? parseFloat(body.price) : undefined;
    const stock = body.stock !== undefined ? parseInt(body.stock) : undefined;

    if (price !== undefined && (isNaN(price) || price < 0)) {
      return NextResponse.json({ message: 'Price must be a positive number' }, { status: 400 });
    }
    
    if (stock !== undefined && (isNaN(stock) || stock < 0)) {
      return NextResponse.json({ message: 'Stock must be a positive integer' }, { status: 400 });
    }

    const updatedProduct = db.updateProduct(id, {
      ...body,
      ...(price !== undefined ? { price } : {}),
      ...(stock !== undefined ? { stock } : {}),
    });

    return NextResponse.json(updatedProduct);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Params }) {
  await delay(400);
  try {
    const { id } = await params;
    const success = db.deleteProduct(id);
    if (!success) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Product deleted successfully', id });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
