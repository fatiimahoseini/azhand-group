/**
 * Prefixes a root-relative asset or page path with Astro's configured BASE_URL
 * so links and images work both on GitHub Pages (`/azhand-group/...`) and on a root domain (`/...`).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (path === "/" || path === "") {
    return base ? `${base}/` : "/";
  }
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}
