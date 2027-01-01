/**
 * Static `index.html` wins over vercel.json rewrites, so Accept negotiation
 * for the homepage must run in Routing Middleware before the filesystem.
 */
function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const accept = acceptHeader.toLowerCase();
  if (!accept.includes("text/markdown")) return false;

  const parts = accept.split(",").map((part) => part.trim());
  let mdQ = -1;
  let htmlQ = -1;

  for (const part of parts) {
    const [type, ...params] = part.split(";").map((item) => item.trim());
    const qParam = params.find((item) => item.startsWith("q="));
    const q = qParam ? Number.parseFloat(qParam.slice(2)) : 1;
    if (Number.isNaN(q)) continue;
    if (type === "text/markdown") mdQ = Math.max(mdQ, q);
    if (type === "text/html") htmlQ = Math.max(htmlQ, q);
  }

  if (mdQ < 0) return false;
  if (htmlQ < 0) return true;
  return mdQ >= htmlQ;
}

export default function middleware(request: Request) {
  const url = new URL(request.url);
  if (url.pathname !== "/" && url.pathname !== "") {
    return;
  }
  if (!prefersMarkdown(request.headers.get("accept"))) {
    return;
  }
  return new Response(null, {
    headers: {
      "x-middleware-rewrite": new URL("/index.md", request.url).href,
      Vary: "Accept",
    },
  });
}

export const config = {
  matcher: ["/", "/index.html"],
};
