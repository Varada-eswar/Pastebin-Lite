import { NextRequest, NextResponse } from 'next/server';
import { storage, Paste } from '@/lib/storage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, ttl_seconds, max_views } = body;

    if (!content || typeof content !== 'string' || content.trim() === '') {
      return NextResponse.json({ error: 'content is required and must be a non-empty string' }, { status: 400 });
    }

    if (ttl_seconds !== undefined && (typeof ttl_seconds !== 'number' || ttl_seconds < 1)) {
      return NextResponse.json({ error: 'ttl_seconds must be an integer ≥ 1' }, { status: 400 });
    }

    if (max_views !== undefined && (typeof max_views !== 'number' || max_views < 1)) {
      return NextResponse.json({ error: 'max_views must be an integer ≥ 1' }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const paste: Paste = {
      id,
      content,
      created_at: Date.now(),
      ttl_seconds,
      max_views,
      views: 0,
    };

    await storage.set(id, paste);

    const url = `${request.nextUrl.origin}/p/${id}`;
    return NextResponse.json({ id, url });
  } catch (error) {
    console.error('Error creating paste:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
