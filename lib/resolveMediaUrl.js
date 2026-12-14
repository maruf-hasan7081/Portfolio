/** Turn /media/... paths into absolute URLs on the live frontend. */
export function resolveMediaUrl(url) {
  if (!url || typeof url !== "string") return url;
  if (/^https?:\/\//i.test(url)) return url;
  if (!url.startsWith("/")) return url;

  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    process.env.URL?.replace(/\/$/, "") ||
    (typeof window !== "undefined" ? window.location.origin : "");

  return base ? `${base}${url}` : url;
}