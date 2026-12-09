// When the site is served from a sub-path (e.g. GitHub Pages project site at
// /portfolio), Next.js applies `basePath` to routes and framework assets.
// Plain <img>/<a> tags in project HTML do not get that prefix automatically,
// so they are passed through this helper.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path) {
  if (!path || !path.startsWith("/") || path.startsWith("//")) return path;
  return `${basePath}${path}`;
}

export function prefixContentPaths(html) {
  if (!basePath) return html;
  return html.replace(/(src|href)="\/(?!\/)/g, `$1="${basePath}/`);
}
