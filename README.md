# Pastebin Lite

A simple Pastebin-like application built with Next.js, allowing users to create and share text pastes with optional TTL and view limits.

## Features

- Create text pastes
- Shareable URLs
- Optional time-to-live (TTL) expiry
- Optional view count limits
- API endpoints for health check, creating, and fetching pastes
- HTML rendering for viewing pastes

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Persistence**: Vercel KV (Redis-like key-value store)
- **Deployment**: Vercel

## Persistence Layer

This application uses Vercel KV for persistence, which is a Redis-like key-value store provided by Vercel. It ensures data survives across requests in serverless environments. For local development, it falls back to an in-memory Map.

## Installation and Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Local Development

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd pastebin-lite
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

For production deployment on Vercel, set the following environment variable:

- `KV_URL`: The connection URL for Vercel KV (automatically set by Vercel when KV is enabled)

For local development, no environment variables are required as it uses in-memory storage.

## API Endpoints

### Health Check
- **GET** `/api/healthz`
- Returns: `{"ok": true}`

### Create Paste
- **POST** `/api/pastes`
- Body: `{ "content": "string", "ttl_seconds": number?, "max_views": number? }`
- Returns: `{ "id": "string", "url": "string" }`

### Fetch Paste
- **GET** `/api/pastes/:id`
- Returns: `{ "content": "string", "remaining_views": number?, "expires_at": "string?" }`

### View Paste
- **GET** `/p/:id`
- Returns HTML page with paste content

## Deployment

1. Push your code to a Git repository.
2. Connect the repository to Vercel.
3. Enable Vercel KV in your Vercel project settings.
4. Deploy the application.

## Testing

The application supports deterministic expiry testing via the `TEST_MODE=1` environment variable and `x-test-now-ms` header for setting the current time.

## License

This project is for educational purposes as part of a coding assignment.
