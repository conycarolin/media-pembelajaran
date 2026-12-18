/* ============ Util & State ============ */
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
    if (SYNC.includes(k)) fetch("/api/set", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: k, value: v }) }).catch(() => {}); }
};
/* Sinkron dengan server (server.js). Bila dibuka tanpa server, otomatis memakai data lokal browser. */
const SYNC = ["mp_users", "mp_hasil", "mp_info", "mp_selesai", "mp_like", "mp_qa"];
async function pull() {
  try {
    const r = await fetch("/api/all", { cache: "no-store" }); if (!r.ok) return false;
    const d = await r.json(); SYNC.forEach(k => { if (d[k] !== undefined) localStorage.setItem(k, JSON.stringify(d[k])); }); return true;
  } catch { return false; }
}
setInterval(pull, 10000);
const store = { mem: {} };   // cadangan bila localStorage diblokir
const db = {
  users: () => LS.get("mp_users", AKUN_DEMO),
  saveUsers: u => LS.set("mp_users", u),
  session: () => LS.get("mp_session", null),
  hasil: () => LS.get("mp_hasil", []),
  saveHasil: h => LS.set("mp_hasil", h),
  info: () => LS.get("mp_info", PENGUMUMAN_AWAL),
  saveInfo: i => LS.set("mp_info", i),
  selesai: () => LS.get("mp_selesai", {}),
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tglIndo = d => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
const predikat = n => n >= 90 ? ["Sangat Baik", "t-ok"] : n >= 75 ? ["Baik", "t-ok"] : n >= 60 ? ["Cukup", "t-warn"] : ["Perlu Belajar", "t-bad"];
const matById = id => MATERI.find(m => m.id === id);
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2400); }

let quiz = null;          // state kuis berjalan
let quizTimer = null;
let loginRole = "siswa";

const NAV = {
  siswa: [["beranda", "🏠", "Beranda"], ["materi", "📘", "Materi"], ["video", "🎬", "Video"], ["soal", "📝", "Soal"], ["hasil", "📊", "Hasil Belajar"], ["pengumuman", "📢", "Pengumuman"], ["profil", "👤", "Profil"]],
  guru: [["beranda", "🏠", "Beranda"], ["materi", "📘", "Materi"], ["video", "🎬", "Video"], ["rekap", "📊", "Rekap Nilai"], ["pengumuman", "📢", "Pengumuman"], ["profil", "👤", "Profil"]],
  admin: [["beranda", "🏠", "Beranda"], ["pengguna", "👥", "Kelola Pengguna"], ["rekap", "📊", "Rekap Nilai"], ["pengumuman", "📢", "Pengumuman"], ["profil", "👤", "Profil"]]
};

/* ============ Router ============ */
function route() {
  clearInterval(quizTimer);
  const user = db.session();
  const [page = "beranda", a, b] = location.hash.replace("#/", "").split("/");
  if (!user) return renderLogin();
  if (!NAV[user.role].some(n => n[0] === page) && !["kerjakan", "baca"].includes(page)) { location.hash = "#/beranda"; return; }
  const views = { beranda, materi, baca, video, soal, kerjakan, hasil, rekap, pengumuman, profil, pengguna };
  const body = (views[page] || beranda)(user, a, b);
  renderShell(user, page, body);
  const after = body && body.after; if (after) after();
}
window.addEventListener("hashchange", route);

/* ============ Login ============ */
function renderLogin() {
  const IC = { siswa: `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2f6df0" stroke-width="2"><circle cx="12" cy="8" r="4" fill="#2f6df0"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8z" fill="#2f6df0"/></svg>`, guru: `<svg viewBox="0 0 24 24" width="30" height="30"><rect x="9" y="4" width="13" height="10" rx="1.5" fill="#1b9a86"/><circle cx="7" cy="8" r="3" fill="#1b9a86"/><path d="M1 21c0-4 2.5-7 6-7s6 3 6 7z" fill="#1b9a86"/></svg>`, admin: `<svg viewBox="0 0 24 24" width="30" height="30"><path d="M3 8l5 4 4-7 4 7 5-4-2 11H5z" fill="#7a4df0"/></svg>` };
  const DESK = { siswa: "Akses materi, video, dan soal", guru: "Kelola kelas, materi, dan penilaian", admin: "Kelola pengguna, materi, dan sistem" };
  app.innerHTML = `<div class="login">
  <div class="left"><div class="brand"><div class="logo">📖</div><div><div style="font-size:22px;color:#0f2a6b">Media Pembelajaran</div><div class="mut sm" style="font-weight:400">Belajar kapan saja, di mana saja</div></div></div>
    <div class="hero"><svg viewBox="0 0 420 300" width="100%" role="img" aria-label="Ilustrasi belajar daring"><ellipse cx="230" cy="150" rx="190" ry="125" fill="#dbe7ff"/><g fill="#9db8f0"><circle cx="20" cy="90" r="2.5"/><circle cx="32" cy="90" r="2.5"/><circle cx="44" cy="90" r="2.5"/><circle cx="20" cy="102" r="2.5"/><circle cx="32" cy="102" r="2.5"/><circle cx="44" cy="102" r="2.5"/><circle cx="20" cy="114" r="2.5"/><circle cx="32" cy="114" r="2.5"/><circle cx="44" cy="114" r="2.5"/></g>
<rect x="60" y="18" width="48" height="48" rx="12" fill="#fff"/><path d="M78 30l16 12-16 12z" fill="#2f6df0"/><rect x="18" y="140" width="46" height="46" rx="12" fill="#fff"/><rect x="31" y="152" width="20" height="24" rx="3" fill="#8fb0f5"/><rect x="36" y="159" width="10" height="2.5" fill="#fff"/><rect x="36" y="165" width="10" height="2.5" fill="#fff"/><rect x="26" y="205" width="46" height="46" rx="12" fill="#fff"/><path d="M49 216l13 7v14l-13 7-13-7v-14z" fill="#2f6df0"/>
<rect x="128" y="40" width="210" height="150" rx="10" fill="#1f3f8f"/><rect x="136" y="50" width="194" height="128" rx="5" fill="#fff"/><rect x="144" y="58" width="120" height="68" rx="3" fill="#dfe9ff"/><path d="M204 70l-38 14 38 14 38-14z" fill="#1f3f8f"/><path d="M218 92v14c0 6-28 6-28 0V92" fill="#2f6df0"/><circle cx="204" cy="138" r="14" fill="#fff" stroke="#c9d8fb" stroke-width="2"/><path d="M200 131l11 7-11 7z" fill="#2f6df0"/><rect x="274" y="58" width="48" height="12" fill="#e6edfb"/><rect x="274" y="76" width="48" height="12" fill="#e6edfb"/><rect x="274" y="94" width="48" height="12" fill="#e6edfb"/><rect x="144" y="158" width="60" height="4" fill="#c9d8fb"/><rect x="144" y="166" width="90" height="4" fill="#c9d8fb"/><rect x="200" y="190" width="30" height="16" fill="#1f3f8f"/><rect x="176" y="204" width="78" height="8" rx="4" fill="#a9bde8"/>
<rect x="250" y="226" width="140" height="14" rx="3" fill="#1f3f8f"/><rect x="258" y="212" width="130" height="14" rx="3" fill="#f2a516"/><rect x="250" y="198" width="140" height="14" rx="3" fill="#1f3f8f"/>
<rect x="46" y="228" width="30" height="26" rx="4" fill="#f4f1ea"/><path d="M61 228c-12-6-18-22-10-34 6 10 10 14 10 34zM61 228c10-8 16-22 14-34-8 8-12 14-14 34z" fill="#37a867"/>
<path d="M62 280c0-34 18-58 50-58s52 20 54 58z" fill="#2f6df0"/><circle cx="116" cy="178" r="24" fill="#f5c9a3"/><path d="M92 176c0-22 16-30 32-26 14 4 22 14 18 30-8-12-16-14-26-12-10 2-18 6-24 8z" fill="#2c2a4a"/><circle cx="108" cy="182" r="2" fill="#2c2a4a"/><circle cx="126" cy="182" r="2" fill="#2c2a4a"/><path d="M110 192q7 5 14 0" stroke="#c0734f" stroke-width="2" fill="none"/>
<path d="M150 252l86 0-12 26h-90z" fill="#c9cfdd"/><rect x="128" y="228" width="86" height="56" rx="5" fill="#b8c0d4" transform="rotate(-8 170 256)"/><circle cx="170" cy="256" r="5" fill="#fff"/><path d="M96 244c20 4 40 8 64 4l4 14c-30 6-54 0-70-8z" fill="#2f6df0"/><rect x="24" y="280" width="372" height="8" rx="4" fill="#c9d8fb"/></svg></div>
    <div class="quote"><span class="qm">“</span>Pendidikan adalah bekal terbaik<br>untuk masa depan.</div></div>
  <div class="right"><form id="f" novalidate>
    <div style="text-align:center"><h1>Login</h1><p class="mut">Silakan masuk untuk melanjutkan</p></div>
    <label>Email<div class="fld"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#5b6784" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg></i><input id="em" type="email" placeholder="Masukkan email" required autocomplete="username"></div></label>
    <label>Password<div class="fld"><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#5b6784" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg></i><input id="pw" type="password" placeholder="Masukkan password" required autocomplete="current-password"><button type="button" class="eye" id="eye" aria-label="Tampilkan password"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#5b6784" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></label>
    <div id="err" class="err" role="alert"></div>
    <button class="btn big">Masuk</button>
    <div class="or"><span>atau</span></div>
    <div class="mut sm" style="text-align:center">Masuk sebagai</div>
    <div class="roles">${["siswa", "guru", "admin"].map(r => `<button type="button" class="role ${r === loginRole ? "on" : ""}" data-r="${r}">${r === loginRole ? `<span class="rtip">Pilih untuk masuk sebagai ${r[0].toUpperCase() + r.slice(1)}</span>` : ""}<span class="e">${IC[r]}</span><b>${r[0].toUpperCase() + r.slice(1)}</b>${DESK[r]}</button>`).join("")}</div>
    <div class="mut sm" style="text-align:center">Belum punya akun? <a href="#" id="reg">Daftar di sini</a> &nbsp;·&nbsp; <a href="#" id="demo">Isi akun demo</a></div>
  </form></div></div>
  <dialog id="dlg"><form id="rf" style="display:grid;gap:12px"><h2>Daftar Akun Siswa</h2>
    <label>Nama lengkap<input name="nama" required></label><label>Email<input name="email" type="email" required></label>
    <label>Password<input name="password" type="password" minlength="6" required></label>
    <div class="row"><button type="button" class="btn ghost" id="cancel">Batal</button><button class="btn">Daftar</button></div></form></dialog>`;
  app.querySelectorAll(".role").forEach(b => b.onclick = () => { loginRole = b.dataset.r; renderLogin(); });
  $("#demo").onclick = e => { e.preventDefault(); const u = AKUN_DEMO.find(x => x.role === loginRole); $("#em").value = u.email; $("#pw").value = u.password; };
  $("#eye").onclick = () => { const p = $("#pw"); p.type = p.type === "password" ? "text" : "password"; };
  $("#reg").onclick = e => { e.preventDefault(); $("#dlg").showModal(); };
  $("#cancel").onclick = () => $("#dlg").close();
  $("#rf").onsubmit = async e => { e.preventDefault(); await pull();
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
    const us = db.users();
    if (us.some(u => u.email.toLowerCase() === f.email.toLowerCase())) return toast("Email sudah terdaftar");
    us.push({ ...f, role: "siswa", avatar: "🧑‍🎓" }); db.saveUsers(us); $("#dlg").close(); toast("Akun dibuat, silakan masuk");
  };
  $("#f").onsubmit = async e => { e.preventDefault(); await pull();
    e.preventDefault();
    const u = db.users().find(x => x.email.toLowerCase() === $("#em").value.trim().toLowerCase() && x.password === $("#pw").value);
    if (!u) return $("#err").textContent = "Email atau password salah.";
    if (u.role !== loginRole) return $("#err").textContent = `Akun ini terdaftar sebagai ${u.role}. Pilih peran "${u.role}".`;
    LS.set("mp_session", { email: u.email, nama: u.nama, role: u.role, avatar: u.avatar });
    location.hash = "#/beranda"; route();
  };
}

/* ============ Shell ============ */
const crumb = (...p) => `<div class="crumb">${p.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : t).join(" › ")}</div>`;
const myHasil = u => db.hasil().filter(h => h.email === u.email);

/* ============ Views ============ */
const kartu = (c, e, l, v, s, h) => `<a class="card stat statlink" href="#/${h}"><div class="ic ${c}">${e}</div><div><span class="mut sm">${l}</span><b>${v}</b><span class="mut sm">${s}</span></div></a>`;
const aksi = l => `<div class="card"><h2>Aksi Cepat</h2><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${l.map(([h, t]) => `<a class="btn ghost" href="#/${h}">${t}</a>`).join("")}</div></div>`;
const infoBox = () => { const i = db.info().slice(-1)[0]; return `<div class="card" style="margin-top:16px"><div class="row"><h2>Pengumuman Terakhir</h2><a href="#/pengumuman">Kelola</a></div>${i ? `<div class="info"><div class="row"><b>${esc(i.judul)}</b><span class="sm">${tglIndo(i.tgl)}</span></div><div>${esc(i.isi)}</div></div>` : '<p class="mut">Belum ada pengumuman.</p>'}</div>`; };

function berandaGuru(u) {
  const hs = db.hasil(), sis = db.users().filter(x => x.role === "siswa");
  const avg = a => a.length ? Math.round(a.reduce((x, h) => x + h.nilai, 0) / a.length) : "–";
  const per = MATERI.map(m => { const h = hs.filter(x => x.materi === m.id); return `<tr><td>${m.ikon} ${m.judul}</td><td>${h.length}x</td><td><b>${avg(h)}</b></td></tr>`; }).join("");
  const baru = hs.slice(-5).reverse().map(h => `<tr><td>${esc(h.nama)}</td><td>${matById(h.materi).judul}</td><td><b>${h.nilai}</b></td></tr>`).join("");
  return `<h1>Halo, ${esc(u.nama.split(",")[0])} 🧑‍🏫</h1><p class="mut" style="margin-bottom:18px">Pantau perkembangan belajar siswa dan kelola materi kelas.</p>
  <div class="grid g4">${kartu("c-pur", "👥", "Siswa", sis.length, "terdaftar", "rekap")}${kartu("c-pri", "📝", "Pengerjaan", hs.length, "soal latihan", "rekap")}${kartu("c-ok", "📈", "Rata-rata kelas", avg(hs), "seluruh materi", "rekap")}${kartu("c-warn", "🏆", "Nilai tertinggi", hs.length ? Math.max(...hs.map(h => h.nilai)) : "–", "sejauh ini", "rekap")}</div>
  <div class="grid g2 g2e" style="margin-top:16px"><div class="card"><h2>Rata-rata per Materi</h2><div style="overflow:auto"><table><tr><th>Materi</th><th>Dikerjakan</th><th>Rata-rata</th></tr>${per}</table></div></div>
  <div class="card"><h2>Pengerjaan Terbaru</h2>${baru ? `<div style="overflow:auto"><table><tr><th>Siswa</th><th>Materi</th><th>Nilai</th></tr>${baru}</table></div>` : '<p class="mut">Belum ada siswa yang mengerjakan soal.</p>'}</div></div>
  <div style="margin-top:16px">${aksi([["rekap", "📊 Rekap Nilai"], ["pengumuman", "📢 Buat Pengumuman"], ["materi", "📘 Lihat Materi"], ["video", "🎬 Lihat Video"]])}</div>${infoBox()}`;
}

function berandaAdmin(u) {
  const us = db.users(), n = r => us.filter(x => x.role === r).length;
  const nSoal = Object.values(SOAL).reduce((a, b) => a + b.length, 0);
  const baru = us.slice(-5).reverse().map(x => `<tr><td>${x.avatar} ${esc(x.nama)}</td><td>${esc(x.email)}</td><td><span class="tag t-pri">${x.role}</span></td></tr>`).join("");
  return `<h1>Panel Admin, ${esc(u.nama.split(",")[0])} 👑</h1><p class="mut" style="margin-bottom:18px">Kelola akun pengguna dan pantau kondisi sistem.</p>
  <div class="grid g4">${kartu("c-pri", "👥", "Total pengguna", us.length, "akun aktif", "pengguna")}${kartu("c-pur", "🧑‍🎓", "Siswa", n("siswa"), "akun", "pengguna")}${kartu("c-ok", "🧑‍🏫", "Guru", n("guru"), "akun", "pengguna")}${kartu("c-warn", "👑", "Admin", n("admin"), "akun", "pengguna")}</div>
  <div class="card" style="margin-top:16px"><h2>Ringkasan Sistem</h2><div class="grid g4" style="margin-top:8px"><div><span class="mut sm">Materi</span><br><b>${MATERI.length}</b></div><div><span class="mut sm">Video</span><br><b>${VIDEO.length}</b></div><div><span class="mut sm">Soal</span><br><b>${nSoal}</b></div><div><span class="mut sm">Pengerjaan</span><br><b>${db.hasil().length}</b></div></div></div>
  <div class="card" style="margin-top:16px"><div class="row"><h2>Pengguna Terbaru</h2><a href="#/pengguna">Kelola Semua</a></div><div style="overflow:auto"><table><tr><th>Nama</th><th>Email</th><th>Peran</th></tr>${baru}</table></div></div>
  <div style="margin-top:16px">${aksi([["pengguna", "👥 Kelola Pengguna"], ["rekap", "📊 Rekap Nilai"], ["pengumuman", "📢 Pengumuman"]])}</div>${infoBox()}`;
}



function baca(u, id) {
  const m = matById(id); if (!m) { location.hash = "#/materi"; return ""; }
  const i = MATERI.indexOf(m), vids = VIDEO.filter(v => v.materi === m.id);
  const komp = m.komponen ? `<div class="comp-grid">${m.komponen.map((k, j) => `<button class="comp" data-k="${j}"><span class="e">${k.e}</span>${k.n}</button>`).join("")}</div><div class="comp-info" id="ci">Pilih salah satu komponen untuk melihat detail.</div>` : "";
  const html = crumb(["Beranda", "#/beranda"], ["Materi", "#/materi"], [m.judul]) + `<div class="grid g2"><div class="card prose"><h1>${m.judul}</h1>
  <div class="info" style="margin:12px 0"><b>Tujuan pembelajaran</b><ul>${m.tujuan.map(t => `<li>${t}</li>`).join("")}</ul></div>
  ${m.isi}${komp}${m.lanjut || ""}<h3>Ringkasan</h3><p>${m.ringkasan}</p>
  <div class="row" style="margin-top:22px">${i > 0 ? `<a class="btn ghost" href="#/baca/${MATERI[i - 1].id}">← Sebelumnya</a>` : "<span></span>"}
  ${u.role === "siswa" ? `<button class="btn" id="done">Tandai selesai ✓</button>` : ""}${i < MATERI.length - 1 ? `<a class="btn ghost" href="#/baca/${MATERI[i + 1].id}">Selanjutnya →</a>` : "<span></span>"}</div></div>
  <div style="display:grid;gap:16px;align-content:start"><div class="card"><h2>Video terkait</h2>${vids.length ? vids.map(v => `<a class="vitem" href="#/video/${v.id}">▶️ ${v.judul}<span class="t">${v.durasi}</span></a>`).join("") : '<p class="mut sm">Belum ada video.</p>'}</div>
  <div class="card"><h2>Latihan</h2><p class="mut sm">Uji pemahamanmu dengan ${SOAL[m.id].length} soal.</p>${u.role === "siswa" ? `<a class="btn" href="#/kerjakan/${m.id}">Kerjakan Soal</a>` : ""}</div></div></div>`;
  return { html, after() {
    document.querySelectorAll(".comp").forEach(b => b.onclick = () => {
      document.querySelectorAll(".comp").forEach(x => x.classList.remove("on")); b.classList.add("on");
      const k = m.komponen[b.dataset.k]; $("#ci").innerHTML = `<b>${k.n}</b><p><b>Fungsi:</b> ${k.f}</p><p><b>Spesifikasi umum:</b> ${k.s}</p>`;
    });
    const d = $("#done"); if (d) d.onclick = () => { const s = db.selesai(); s[u.email] = [...new Set([...(s[u.email] || []), m.id])]; LS.set("mp_selesai", s); toast("Materi ditandai selesai"); };
  } };
}


function soal(u) {
  return crumb(["Beranda", "#/beranda"], ["Soal"]) + `<h1>Soal Latihan</h1><p class="mut" style="margin-bottom:16px">Pilih materi untuk mulai mengerjakan. Waktu pengerjaan 30 menit per set.</p>
  <div class="grid g4">${MATERI.map(m => { const h = myHasil(u).filter(x => x.materi === m.id).at(-1); return `<div class="card mat"><div class="thumb">${m.ikon}</div><b>${m.judul}</b><span class="mut sm">${SOAL[m.id].length} soal ${h ? `· nilai terakhir <b>${h.nilai}</b>` : ""}</span><a class="btn" href="#/kerjakan/${m.id}">${h ? "Ulangi" : "Mulai"}</a></div>`; }).join("")}</div>`;
}


function hasil(u, a, b) {
  const all = db.hasil(), mine = all.map((h, i) => ({ ...h, i })).filter(h => h.email === u.email);
  if (a === "detail" && all[b]) {
    const h = all[b], qs = SOAL[h.materi], [p, c] = predikat(h.nilai);
    return { html: crumb(["Beranda", "#/beranda"], ["Hasil Belajar", "#/hasil"], ["Detail"]) + `<div class="card" style="margin-bottom:16px"><div class="row"><div><h1>${matById(h.materi).judul}</h1><span class="mut">${new Date(h.tgl).toLocaleString("id-ID")}</span></div><div style="text-align:right"><div style="font-size:38px;font-weight:800">${h.nilai}</div><span class="tag ${c}">${p}</span></div></div><p>Benar <b>${h.benar}</b> dari ${h.total} soal.</p></div>
    ${qs.map((q, k) => `<div class="card" style="margin-bottom:12px"><p><b>${k + 1}.</b> ${esc(q.q)}</p>${q.o.map((o, j) => `<div class="opt ${j === q.k ? "right" : h.jwb[k] === j ? "wrong" : ""}"><span class="k">${"ABCD"[j]}</span>${esc(o)} ${j === q.k ? "✓" : h.jwb[k] === j ? "✗ (jawabanmu)" : ""}</div>`).join("")}</div>`).join("")}
    <a class="btn" href="#/hasil">Kembali</a>` };
  }
  const tot = mine.length, bn = mine.reduce((s, h) => s + h.benar, 0), sl = mine.reduce((s, h) => s + h.total - h.benar, 0);
  const avg = tot ? Math.round(mine.reduce((s, h) => s + h.nilai, 0) / tot) : 0;
  const stat = (c, e, l, v, s) => `<div class="card stat"><div class="ic ${c}">${e}</div><div><span class="mut sm">${l}</span><b>${v}</b><span class="mut sm">${s}</span></div></div>`;
  const per = MATERI.map(m => { const x = mine.filter(h => h.materi === m.id).at(-1); return [m.judul, x ? x.nilai : 0]; });
  return { html: crumb(["Beranda", "#/beranda"], ["Hasil Belajar"]) + `<div class="grid g4">${stat("c-pri", "📄", "Total pengerjaan", tot, "kali")}${stat("c-ok", "✔️", "Dijawab benar", bn, "soal")}${stat("c-warn", "✖️", "Dijawab salah", sl, "soal")}${stat("c-pur", "📈", "Rata-rata nilai", avg, tot ? predikat(avg)[0] : "–")}</div>
  <div class="grid g2 g2e" style="margin-top:16px"><div class="card"><h2>Riwayat Pengerjaan</h2>${tot ? `<div style="overflow:auto"><table><tr><th>Materi</th><th>Tanggal</th><th>Skor</th><th>Nilai</th><th>Status</th><th></th></tr>${mine.slice().reverse().map(h => { const [p, c] = predikat(h.nilai); return `<tr><td>${matById(h.materi).ikon} ${matById(h.materi).judul}</td><td>${new Date(h.tgl).toLocaleDateString("id-ID")}</td><td>${h.benar}/${h.total}</td><td><b>${h.nilai}</b></td><td><span class="tag ${c}">${p}</span></td><td><a class="btn ghost sm" href="#/hasil/detail/${h.i}">Lihat Detail</a></td></tr>`; }).join("")}</table></div>` : `<p class="mut">Belum ada riwayat. <a href="#/soal">Kerjakan soal sekarang</a>.</p>`}</div>
  <div style="display:grid;gap:16px;align-content:start"><div class="card"><h2>Grafik Perkembangan Nilai</h2>${chart(mine.map(h => h.nilai))}</div>
  <div class="card bars"><h2>Nilai per Materi</h2>${per.map(([n, v]) => `<div class="r"><div><span>${n}</span><b>${v}</b></div><div class="bar"><i style="width:${v}%;background:${v >= 75 ? "var(--ok)" : v >= 60 ? "var(--warn)" : "var(--bad)"}"></i></div></div>`).join("")}</div></div></div>` };
}

function rekap(u) {
  const rows = db.hasil().slice().reverse();
  const sis = db.users().filter(x => x.role === "siswa");
  return {
    html: crumb(["Beranda", "#/beranda"], ["Rekap Nilai"]) + `<div class="card"><div class="row"><h2>Rekap Nilai Siswa</h2><button class="btn ghost sm" id="csv">⬇ Unduh CSV</button></div>
  ${rows.length ? `<div style="overflow:auto"><table><tr><th>Siswa</th><th>Materi</th><th>Tanggal</th><th>Skor</th><th>Nilai</th><th>Status</th></tr>${rows.map(h => { const [p, c] = predikat(h.nilai); return `<tr><td>${esc(h.nama)}</td><td>${matById(h.materi).judul}</td><td>${new Date(h.tgl).toLocaleDateString("id-ID")}</td><td>${h.benar}/${h.total}</td><td><b>${h.nilai}</b></td><td><span class="tag ${c}">${p}</span></td></tr>`; }).join("")}</table></div>` : `<p class="mut">Belum ada data pengerjaan dari ${sis.length} siswa terdaftar.</p>`}</div>`,
    after() { $("#csv").onclick = () => {
      const csv = ["Nama,Materi,Tanggal,Benar,Total,Nilai", ...db.hasil().map(h => [h.nama, matById(h.materi).judul, h.tgl, h.benar, h.total, h.nilai].map(x => `"${String(x).replace(/"/g, '""')}"`).join(","))].join("\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" })); a.download = "rekap-nilai.csv"; a.click();
    }; } };
}

function pengumuman(u) {
  const list = db.info().slice().reverse(), can = u.role !== "siswa";
  return { html: crumb(["Beranda", "#/beranda"], ["Pengumuman"]) + (can ? `<form class="card" id="pf" style="display:grid;gap:10px;margin-bottom:16px"><h2>Buat Pengumuman</h2><input name="judul" placeholder="Judul" required><textarea name="isi" rows="3" placeholder="Isi pengumuman" required></textarea><button class="btn" style="justify-self:start">Terbitkan</button></form>` : "") +
  `<div style="display:grid;gap:12px">${list.map(i => `<div class="card"><div class="row"><b>📢 ${esc(i.judul)}</b><span class="mut sm">${tglIndo(i.tgl)}</span></div><p>${esc(i.isi)}</p>${can ? `<button class="btn danger sm" data-del="${i.id}">Hapus</button>` : ""}</div>`).join("") || '<p class="mut">Belum ada pengumuman.</p>'}</div>`,
  after() {
    const f = $("#pf"); if (f) f.onsubmit = e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f)); db.saveInfo([...db.info(), { id: Date.now(), ...d, tgl: new Date().toISOString() }]); route(); toast("Pengumuman diterbitkan"); };
    document.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { db.saveInfo(db.info().filter(i => i.id != b.dataset.del)); route(); });
  } };
}

function pengguna() {
  const us = db.users();
  return { html: crumb(["Beranda", "#/beranda"], ["Kelola Pengguna"]) + `<div class="card"><h2>Daftar Pengguna (${us.length})</h2><div style="overflow:auto"><table><tr><th>Nama</th><th>Email</th><th>Peran</th><th></th></tr>${us.map((x, i) => `<tr><td>${x.avatar} ${esc(x.nama)}</td><td>${esc(x.email)}</td><td><span class="tag t-pri">${x.role}</span></td><td>${AKUN_DEMO.some(d => d.email === x.email) ? '<span class="mut sm">akun demo</span>' : `<button class="btn danger sm" data-u="${i}">Hapus</button>`}</td></tr>`).join("")}</table></div></div>`,
  after() { document.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { if (!confirm("Hapus pengguna ini?")) return; us.splice(+b.dataset.u, 1); db.saveUsers(us); route(); }); } };
}

function profil(u) {
  return { html: crumb(["Beranda", "#/beranda"], ["Profil"]) + `<div class="card" style="max-width:480px"><div class="row" style="justify-content:flex-start;gap:16px"><div class="av" style="width:64px;height:64px;font-size:34px">${u.avatar}</div><div><h2 style="margin:0">${esc(u.nama)}</h2><span class="mut" style="text-transform:capitalize">${u.role} · ${esc(u.email)}</span></div></div>
  <form id="pw" style="display:grid;gap:10px;margin-top:20px"><h3>Ubah password</h3><input name="lama" type="password" placeholder="Password lama" required><input name="baru" type="password" placeholder="Password baru (min. 6 karakter)" minlength="6" required><button class="btn" style="justify-self:start">Simpan</button></form></div>`,
  after() { $("#pw").onsubmit = e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)), us = db.users(), me = us.find(x => x.email === u.email);
    if (me.password !== f.lama) return toast("Password lama salah"); me.password = f.baru; db.saveUsers(us); e.target.reset(); toast("Password diperbarui"); }; } };
}

