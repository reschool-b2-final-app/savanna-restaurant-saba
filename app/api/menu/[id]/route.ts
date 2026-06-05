// app/api/menu/[id]/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
 
// ─── GET /api/menu/[id] ───────────────────────────────
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
 
    // prisma.menuItem.findUnique() = SELECT ... WHERE id = ?
    const item = await prisma.menuItem.findUnique({
      where: { id },
      include: { category: true },
    });
 
    if (!item) {
      return NextResponse.json(
        { success: false, error: `კერძი ID:${id} ვერ მოიძებნა` },
        { status: 404 }
      );
    }
 
    return NextResponse.json({ success: true, data: item });
 
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'ბაზის შეცდომა' },
      { status: 500 }
    );
  }
}
 
// ─── PUT /api/menu/[id] ───────────────────────────────
// კერძის განახლება (available-ის შეცვლა ან ნებისმიერი ველი)
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id   = parseInt(params.id);
    const body = await request.json();
 
    // prisma.menuItem.update() = UPDATE MenuItem SET ... WHERE id = ?
    const updated = await prisma.menuItem.update({
      where: { id },
      data:  body,     // body-დან რასაც გამოგზავნის - განახლდება
    });
 
    return NextResponse.json({ success: true, data: updated });
 
  } catch (error: any) {
    // Prisma error P2025 = record not found
    if (error.code === 'P2025') {
      return NextResponse.json(
        { success: false, error: 'ვერ მოიძებნა' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'სერვერის შეცდომა' },
      { status: 500 }
    );
  }
}
 
// ─── DELETE /api/menu/[id] ────────────────────────────
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
 
    // prisma.menuItem.delete() = DELETE FROM MenuItem WHERE id = ?
    const deleted = await prisma.menuItem.delete({
      where: { id },
    });
 
    return NextResponse.json({ success: true, data: deleted });
 
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json(
        { success: false, error: 'ვერ მოიძებნა' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'სერვერის შეცდომა' },
      { status: 500 }
    );
  }
}

