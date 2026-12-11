// Local preview server that mimics Cloudflare Pages clean URLs (/faq -> faq.html,
// /blog -> /blog/ -> blog/index.html). Usage: node tools/serve.mjs [port]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.argv[2] || 8787);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const full = path.join(ROOT, p);
  if (!full.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  if (!p.endsWith("/") && fs.existsSync(path.join(full, "index.html"))) {
    res.writeHead(308, { Location: p + "/" }).end();
    return;
  }
  const tries = p.endsWith("/") ? [path.join(full, "index.html")] : [full, full + ".html"];
  for (const f of tries) {
    if (fs.existsSync(f) && fs.statSync(f).isFile()) {
      res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
      return;
    }
  }
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  fs.createReadStream(path.join(ROOT, "404.html")).pipe(res);
}).listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}`));
