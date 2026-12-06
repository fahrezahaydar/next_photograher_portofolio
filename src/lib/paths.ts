const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const externalPattern = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

/** Prefix a static asset path with the configured base path. */
export function asset(path: string): string {
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** Build a root-relative link that respects the configured base path. */
export function withBase(path: string): string {
  if (externalPattern.test(path)) return path;

  const suffixIndex = path.search(/[?#]/);
  const pathname = suffixIndex === -1 ? path : path.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? '' : path.slice(suffixIndex);

  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (normalized !== '/' && !normalized.endsWith('/')) return `${base}${normalized}/${suffix}`;
  return `${base}${normalized}${suffix}`;
}

/** Normalize a pathname for active-link comparisons. */
export function withoutBase(pathname: string): string {
  let path = pathname;
  if (base && path.startsWith(base)) path = path.slice(base.length);
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && path.endsWith('/')) path = path.slice(0, -1);
  return path || '/';
}
