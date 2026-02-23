import { beforeEach, describe, expect, it } from 'vitest';
import { addRecentSearch, clearRecentSearches, readRecentSearches } from './recent-searches';

class MemoryStorage implements Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> {
  private values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.has(key) ? this.values.get(key) ?? null : null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

describe('recent-searches', () => {
  let storage: MemoryStorage;

  beforeEach(() => {
    storage = new MemoryStorage();
  });

  it('stores normalized, deduped recent searches in newest-first order', () => {
    addRecentSearch(storage, '  Leadership ', 1_000);
    addRecentSearch(storage, 'leadership', 2_000);
    addRecentSearch(storage, 'Product design', 3_000);

    const recents = readRecentSearches(storage, 3_000);
    expect(recents).toEqual([
      { query: 'Product design', timestampMs: 3_000 },
      { query: 'leadership', timestampMs: 2_000 },
    ]);
  });

  it('expires old entries based on ttl', () => {
    const now = 40 * 24 * 60 * 60 * 1000;
    addRecentSearch(storage, 'Old', 1_000);
    addRecentSearch(storage, 'Recent', now);

    const recents = readRecentSearches(storage, now);
    expect(recents).toEqual([{ query: 'Recent', timestampMs: now }]);
  });

  it('clears storage entries', () => {
    addRecentSearch(storage, 'Leadership');
    clearRecentSearches(storage);
    expect(readRecentSearches(storage)).toEqual([]);
  });

  it('removes corrupted storage payloads while reading', () => {
    storage.setItem('finn:recent-searches', '{"bad-json"');
    expect(readRecentSearches(storage)).toEqual([]);
    expect(storage.getItem('finn:recent-searches')).toBeNull();
  });

  it('removes non-array storage payloads while reading', () => {
    storage.setItem('finn:recent-searches', JSON.stringify({ query: 'Leadership' }));
    expect(readRecentSearches(storage)).toEqual([]);
    expect(storage.getItem('finn:recent-searches')).toBeNull();
  });
});
