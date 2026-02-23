import { normalizeSearchQuery } from '../landing/filter-landing-data';
import type { RecentSearchEntry } from './types';

export type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const RECENT_SEARCHES_STORAGE_KEY = 'finn:recent-searches';
const RECENT_SEARCHES_MAX_ITEMS = 8;
const RECENT_SEARCHES_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function isRecentSearchEntry(value: unknown): value is RecentSearchEntry {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const entry = value as Partial<RecentSearchEntry>;
  return typeof entry.query === 'string' && typeof entry.timestampMs === 'number' && Number.isFinite(entry.timestampMs);
}

function cleanRecentSearches(entries: RecentSearchEntry[], nowMs: number): RecentSearchEntry[] {
  const seen = new Set<string>();
  const filtered: RecentSearchEntry[] = [];

  for (const entry of entries) {
    const normalizedQuery = normalizeSearchQuery(entry.query);
    if (!normalizedQuery) {
      continue;
    }

    if (nowMs - entry.timestampMs > RECENT_SEARCHES_TTL_MS) {
      continue;
    }

    const dedupeKey = normalizedQuery.toLowerCase();
    if (seen.has(dedupeKey)) {
      continue;
    }

    seen.add(dedupeKey);
    filtered.push({
      query: normalizedQuery,
      timestampMs: entry.timestampMs,
    });

    if (filtered.length >= RECENT_SEARCHES_MAX_ITEMS) {
      break;
    }
  }

  return filtered;
}

function writeRecentSearches(storage: StorageLike, entries: RecentSearchEntry[]): void {
  if (!entries.length) {
    storage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
    return;
  }

  storage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(entries));
}

export function readRecentSearches(storage: StorageLike, nowMs = Date.now()): RecentSearchEntry[] {
  const raw = storage.getItem(RECENT_SEARCHES_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      storage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
      return [];
    }

    const validEntries = parsed.filter(isRecentSearchEntry);
    const cleaned = cleanRecentSearches(
      validEntries.sort((left, right) => right.timestampMs - left.timestampMs),
      nowMs
    );

    if (cleaned.length !== validEntries.length) {
      writeRecentSearches(storage, cleaned);
    }

    return cleaned;
  } catch {
    storage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
    return [];
  }
}

export function addRecentSearch(storage: StorageLike, rawQuery: string, nowMs = Date.now()): RecentSearchEntry[] {
  const normalizedQuery = normalizeSearchQuery(rawQuery);
  if (!normalizedQuery) {
    return readRecentSearches(storage, nowMs);
  }

  const existing = readRecentSearches(storage, nowMs);
  const nextEntries = cleanRecentSearches(
    [{ query: normalizedQuery, timestampMs: nowMs }, ...existing],
    nowMs
  );

  writeRecentSearches(storage, nextEntries);
  return nextEntries;
}

export function clearRecentSearches(storage: StorageLike): void {
  storage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
}
