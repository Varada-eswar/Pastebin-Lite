import { notFound } from 'next/navigation';

interface PasteData {
  content: string;
  remaining_views?: number;
  expires_at?: string;
}

async function getPaste(id: string): Promise<PasteData | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/pastes/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      return null;
    }
    return await res.json();
  } catch (error) {
    return null;
  }
}

export default async function PastePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const paste = await getPaste(id);

  if (!paste) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl w-full">
        <h1 className="text-2xl font-bold mb-4">Paste</h1>
        <div className="mb-4">
          {paste.remaining_views !== undefined && (
            <p className="text-sm text-gray-600">Remaining views: {paste.remaining_views}</p>
          )}
          {paste.expires_at && (
            <p className="text-sm text-gray-600">Expires at: {new Date(paste.expires_at).toLocaleString()}</p>
          )}
        </div>
        <pre className="bg-gray-50 p-4 rounded border overflow-x-auto whitespace-pre-wrap break-words">
          {paste.content}
        </pre>
      </div>
    </div>
  );
}
