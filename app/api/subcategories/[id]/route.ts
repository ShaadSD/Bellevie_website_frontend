import { NextResponse } from 'next/server';
import { getAllSubcategories } from '@/lib/subcategories';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const data = await getAllSubcategories(id);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy Subcategories API error:', error);
    return NextResponse.json({ error: 'Failed to fetch subcategories' }, { status: 500 });
  }
}
