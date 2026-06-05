// app/api/menu/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
 
// ─── GET /api/menu ────────────────────────────────────
// ასევე: GET /api/menu?category=1
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('category');
 
    const items = await prisma.menuItem.findMany({
      where: categoryId
        ? { categoryId: parseInt(categoryId) }
        : {},  // where: {} = ფილტრი არ არის = ყველა
 
      include: { category: true },  // category-ს ობიექტიც ჩართე
      orderBy: { id: 'asc' },
    });
 
    return NextResponse.json({ success: true, data: items });
 
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'ბაზის შეცდომა' },
      { status: 500 }
    );
  }
}
 
// ─── POST /api/menu ───────────────────────────────────
// ახალი კერძის დამატება
export async function POST(request: Request) {
  try {
    const body = await request.json();
 
    // validation
    if (!body.name || !body.price || !body.categoryId) {
      return NextResponse.json(
        { success: false, error: 'name, price, categoryId სავალდებულოა' },
        { status: 400 }
      );
    }
 
    // prisma.menuItem.create() = INSERT INTO MenuItem ...
    const newItem = await prisma.menuItem.create({
      data: {
        name:        body.name,
        description: body.description ?? '',
        price:       body.price,
        imageUrl:    body.imageUrl ?? '/images/default.jpg',
        categoryId:  body.categoryId,
        available:   body.available ?? true,
      },
      include: { category: true },
    });
 
    return NextResponse.json(
      { success: true, data: newItem },
      { status: 201 }
    );
 
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'სერვერის შეცდომა' },
      { status: 500 }
    );
  }
}

