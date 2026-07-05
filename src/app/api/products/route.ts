import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Product } from '@/types';

// Standard simulation delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(req: NextRequest) {
  await delay(400); // simulate network delay
  try {
    const products = db.getProducts();
    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  await delay(500); // simulate network delay
  try {
    const body = await req.json();
    
    // Simple validation
    if (!body.name || !body.price || !body.category) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const price = parseFloat(body.price);
    const stock = parseInt(body.stock || 0);

    if (isNaN(price) || price < 0) {
      return NextResponse.json({ message: 'Price must be a positive number' }, { status: 400 });
    }
    
    if (isNaN(stock) || stock < 0) {
      return NextResponse.json({ message: 'Stock must be a positive integer' }, { status: 400 });
    }

    const newProduct = db.addProduct({
      name: body.name,
      description: body.description || '',
      price,
      category: body.category,
      stock,
      image: body.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&h=400&q=80',
      status: body.status || 'draft',
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
