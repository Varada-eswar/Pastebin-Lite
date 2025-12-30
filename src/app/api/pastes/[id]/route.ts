import { NextRequest, NextResponse } from 'next/server';
import { storage, Paste } from '@/lib/storage';

function getCurrentTime(request: NextRequest): number {
  if (process.env.TEST_MODE === '1') {
    const testNow = request.headers.get('x-test-now-ms');
    if (testNow) {
      return parseInt(testNow, 10);
    }
  }
  return Date.now();
}

function isExpired(paste: Paste, now: number): boolean {
  if (paste.ttl_seconds) {
    return now > paste.created_at + paste.ttl_seconds * 1000;
  }
  return false;
}

function isViewLimitExceeded(paste: Paste): boolean {
  if (paste.max_views) {
    return paste.views >= paste.max_views;
  }
  return false;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const paste = await storage.get(id);

    if (!paste) {
      return NextResponse.json({ error: 'Paste not found' }, { status: 404 });
    }

    const now = getCurrentTime(request);

    if (isExpired(paste, now) || isViewLimitExceeded(paste)) {
      await storage.del(id);
      return NextResponse.json({ error: 'Paste not found' }, { status: 404 });
    }

    // Increment views
    paste.views += 1;
    await storage.set(id, paste);

    const remaining_views = paste.max_views ? paste.max_views - paste.views : null;
    const expires_at = paste.ttl_seconds ? new Date(paste.created_at + paste.ttl_seconds * 1000).toISOString() : null;

    return NextResponse.json({
      content: paste.content,
      remaining_views,
      expires_at,
    });
  } catch (error) {
    console.error('Error fetching paste:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
