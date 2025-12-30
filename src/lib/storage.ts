import { kv } from '@vercel/kv';

export interface Paste {
  id: string;
  content: string;
  created_at: number;
  ttl_seconds?: number;
  max_views?: number;
  views: number;
}

class Storage {
  private kv: any;
  private inMemory: Map<string, Paste>;

  constructor() {
    if (process.env.KV_URL) {
      this.kv = kv;
    } else {
      this.inMemory = new Map();
    }
  }

  async get(key: string): Promise<Paste | null> {
    if (this.kv) {
      return await this.kv.get(key);
    } else {
      return this.inMemory.get(key) || null;
    }
  }

  async set(key: string, value: Paste): Promise<void> {
    if (this.kv) {
      await this.kv.set(key, value);
    } else {
      this.inMemory.set(key, value);
    }
  }

  async del(key: string): Promise<void> {
    if (this.kv) {
      await this.kv.del(key);
    } else {
      this.inMemory.delete(key);
    }
  }
}

export const storage = new Storage();
