export function formatCount(value: number): string {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`;
  }

  return String(value);
}

export function formatDate(value: string | null): string {
  if (!value) {
    return 'just now';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'just now';
  }

  const diffMs = Date.now() - date.getTime();
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < hour) {
    const mins = Math.max(Math.round(diffMs / minute), 1);
    return `${mins}m ago`;
  }

  if (diffMs < day) {
    const hours = Math.max(Math.round(diffMs / hour), 1);
    return `${hours}h ago`;
  }

  if (diffMs < 7 * day) {
    const days = Math.max(Math.round(diffMs / day), 1);
    return `${days}d ago`;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}
