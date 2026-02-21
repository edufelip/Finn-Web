const MAX_SLUG_LENGTH = 72;

function normalizeSlugPart(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\x00-\x7F]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, MAX_SLUG_LENGTH)
    .replace(/-+$/g, '');
}

export function buildSlugToken(id: number, label: string, preferredSlug?: string | null): string {
  const safeId = Number.isFinite(id) && id > 0 ? Math.trunc(id) : 0;
  const normalizedPreferred = normalizeSlugPart(preferredSlug?.trim() ?? '');
  const normalizedLabel = normalizeSlugPart(label.trim());
  const slugPart = normalizedPreferred || normalizedLabel || 'item';
  return `${safeId}-${slugPart}`;
}

export function extractTokenId(value: string): number | null {
  const match = value.trim().match(/^(\d+)(?:-|$)/);
  if (!match) {
    return null;
  }
  const parsed = Number(match[1]);
  return Number.isFinite(parsed) ? parsed : null;
}
