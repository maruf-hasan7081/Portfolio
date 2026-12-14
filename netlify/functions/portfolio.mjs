const API_BASE =
  process.env.API_BASE_URL?.replace(/\/$/, "") ||
  "https://portfolio-api-7tdv.onrender.com";

export default async () => {
  try {
    const res = await fetch(`${API_BASE}/api/v1/portfolio/`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const body = await res.text();
    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch {
    const fallback = await import("../../lib/portfolioFallback.json", {
      with: { type: "json" },
    });
    return new Response(JSON.stringify(fallback.default), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=60",
      },
    });
  }
};