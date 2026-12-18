/* Server sederhana tanpa dependensi: menyajikan website + menyimpan akun, nilai, dan pengumuman di data.json */
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const PORT = process.env.PORT || 3000, FILE = process.env.DATA_FILE || path.join(__dirname, "data.json");
const KEYS = ["mp_users", "mp_hasil", "mp_info", "mp_selesai", "mp_like", "mp_qa"];
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".md": "text/plain; charset=utf-8" };
let data = {}; try { data = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch {}
const save = () => fs.writeFile(FILE, JSON.stringify(data), () => {});
const send = (res, code, body, type = "application/json") => { res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" }); res.end(typeof body === "string" ? body : JSON.stringify(body)); };
http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/api/all" && req.method === "GET") return send(res, 200, data);
  if (url.pathname === "/api/set" && req.method === "POST") {
    let b = ""; req.on("data", c => { b += c; if (b.length > 5e6) req.destroy(); });
    req.on("end", () => { try { const { key, value } = JSON.parse(b); if (!KEYS.includes(key)) return send(res, 400, { ok: false }); data[key] = value; save(); send(res, 200, { ok: true }); } catch { send(res, 400, { ok: false }); } });
    return;
  }
  let p = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[\/\\])+/, "");
  if (p === "/" || p === "\\") p = "/index.html";
  const f = path.join(__dirname, p), ext = path.extname(f);
  if (!MIME[ext] || /server\.js|data\.json/.test(p)) return send(res, 404, "Tidak ditemukan", "text/plain");
  fs.readFile(f, (e, c) => e ? send(res, 404, "Tidak ditemukan", "text/plain") : (res.writeHead(200, { "Content-Type": MIME[ext] }), res.end(c)));
}).listen(PORT, "0.0.0.0", () => {
  console.log(`\nWebsite berjalan di: http://localhost:${PORT}`);
  Object.values(os.networkInterfaces()).flat().filter(i => i.family === "IPv4" && !i.internal).forEach(i => console.log(`Dari HP/laptop lain (satu Wi-Fi): http://${i.address}:${PORT}`));
});
