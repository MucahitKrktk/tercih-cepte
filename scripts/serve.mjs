// Derlenen siteyi (out/) yerelde gösterir: npm run preview
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", process.env.OUT_DIR ?? "out");
const base = process.env.BASE_PATH ?? "";
const port = Number(process.env.PORT ?? 4173);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".png": "image/png" };

createServer(async (req, res) => {
  let file;
  try {
    const { pathname } = new URL(req.url, "http://x");
    if (!pathname.startsWith(base + "/")) return res.writeHead(404).end();
    file = path.join(root, decodeURIComponent(pathname.slice(base.length)));
  } catch {
    return res.writeHead(400).end();
  }
  if (file !== root && !file.startsWith(root + path.sep)) return res.writeHead(403).end();
  if (!path.extname(file)) file = path.join(file, "index.html");
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404, { "content-type": types[".html"] }).end(await readFile(path.join(root, "404.html")).catch(() => "404"));
  }
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
