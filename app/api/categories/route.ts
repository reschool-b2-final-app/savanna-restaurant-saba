// app/api/categories/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
 
export async function GET() {
  try {
    // prisma.category.findMany() = SELECT * FROM Category
    const categories = await prisma.category.findMany({
      orderBy: { id: 'asc' },  // ID-ის მიხედვით დალაგება
    });
 
    return NextResponse.json({ success: true, data: categories });
 
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'ბაზის შეცდომა' },
      { status: 500 }
    );
  }
}

