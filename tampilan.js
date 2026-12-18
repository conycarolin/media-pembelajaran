/* Tampilan baru (mengikuti desain): shell, beranda, materi, video, soal, hasil belajar */
const P = { home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>', book: '<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>', video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>', check: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 6-7"/>', chart: '<path d="M4 20V4M4 20h16M9 17v-6M14 17V8M19 17v-9"/>', mega: '<path d="M3 10v4h4l8 5V5L7 10zM19 9a4 4 0 010 6"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>', out: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 7M22 20c0-3-2-5-4-5.5"/>', bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>', play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>', chev: '<path d="M6 9l6 6 6-6"/>', thumb: '<path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3l-1 4h6a2 2 0 012 2l-2 7a2 2 0 01-2 1H7"/>', save: '<path d="M6 3h12v18l-6-4-6 4z"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', tick: '<path d="M5 12l5 5 9-10"/>', cap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>', trophy: '<path d="M8 4h8v6a4 4 0 01-8 0zM8 6H4c0 3 1 5 4 5M16 6h4c0 3-1 5-4 5M12 14v4M8 20h8"/>', q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17v.5"/>', pie: '<path d="M12 3a9 9 0 109 9h-9z"/>', clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h6"/>', square: '<rect x="5" y="5" width="14" height="14" rx="2"/>', cc: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', right: '<path d="M5 12h14M13 6l6 6-6 6"/>' };
const ic = (n, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
const NAVIC = { beranda: "home", materi: "book", video: "video", soal: "check", hasil: "chart", rekap: "chart", pengumuman: "mega", profil: "user", pengguna: "users" };
const AVC = { siswa: "#2f6df0", guru: "#1b9a86", admin: "#7a4df0" };
const AV = (role, s = 38) => `<svg viewBox="0 0 40 40" width="${s}" height="${s}" style="border-radius:50%;flex:none"><circle cx="20" cy="20" r="20" fill="#cfe0ff"/><path d="M6 40c0-9 6-13 14-13s14 4 14 13z" fill="${AVC[role] || "#2f6df0"}"/><circle cx="20" cy="17" r="8" fill="#f5c9a3"/><path d="M11.5 16c-1-8 6-11 11-9 4 1 6 5 6 9-2-3-4-4-8-4-4 0-7 1-9 4z" fill="#2c2a4a"/></svg>`;
const THUMB = {
  m1: '<svg viewBox="0 0 80 90"><rect x="16" y="6" width="48" height="78" rx="4" fill="#23262f"/><rect x="22" y="12" width="36" height="46" rx="2" fill="#2f3441"/><circle cx="40" cy="35" r="14" fill="#1a1d25" stroke="#4b5263" stroke-width="2"/><circle cx="40" cy="35" r="4" fill="#4b5263"/><path d="M24 64h32M24 69h32M24 74h32" stroke="#4b5263" stroke-width="2"/><circle cx="52" cy="80" r="2" fill="#3b82f6"/></svg>',
  m2: '<svg viewBox="0 0 80 90"><rect x="10" y="8" width="60" height="74" rx="3" fill="#1b1d24"/><rect x="26" y="16" width="22" height="22" rx="2" fill="#8d95a6"/><rect x="31" y="21" width="12" height="12" fill="#c5cad6"/><rect x="54" y="14" width="4" height="34" fill="#3a3f4b"/><rect x="60" y="14" width="4" height="34" fill="#3a3f4b"/><rect x="16" y="52" width="48" height="6" fill="#d9dde6"/><rect x="16" y="62" width="30" height="5" fill="#d9dde6"/><rect x="16" y="14" width="6" height="26" fill="#3a3f4b"/><circle cx="56" cy="72" r="3" fill="#3b82f6"/></svg>',
  m3: '<svg viewBox="0 0 80 90"><rect x="8" y="14" width="52" height="52" rx="4" fill="#2b2e38"/><circle cx="34" cy="40" r="19" fill="#161820" stroke="#555d70" stroke-width="2"/><circle cx="34" cy="40" r="5" fill="#f59e0b"/><g stroke="#555d70" stroke-width="1.5" fill="none"><circle cx="34" cy="40" r="11"/><path d="M34 21v38M15 40h38"/></g><path d="M60 24c14 0 14 14 6 18s-8 14 4 20" stroke="#e3a21a" stroke-width="3" fill="none"/><path d="M60 34c10 0 10 10 4 14" stroke="#c0392b" stroke-width="3" fill="none"/></svg>',
  m4: '<svg viewBox="0 0 80 90"><rect x="8" y="10" width="64" height="44" rx="3" fill="#1d2a44"/><rect x="11" y="13" width="58" height="36" fill="#3d7be8"/><path d="M11 49l20-18 14 12 10-8 14 14z" fill="#2a5fc2"/><rect x="36" y="54" width="8" height="10" fill="#8a93a6"/><rect x="26" y="64" width="28" height="4" rx="2" fill="#8a93a6"/><rect x="10" y="74" width="46" height="9" rx="2" fill="#2b2e38"/><rect x="62" y="75" width="8" height="8" rx="4" fill="#2b2e38"/></svg>'
};
const HERO = '<svg viewBox="0 0 150 100"><rect x="14" y="6" width="44" height="88" rx="4" fill="#23262f"/><rect x="19" y="12" width="34" height="46" rx="2" fill="#2f3441"/><circle cx="36" cy="35" r="13" fill="#1a1d25" stroke="#4b5263" stroke-width="2"/><path d="M20 68h32M20 74h32M20 80h32" stroke="#4b5263" stroke-width="2"/><rect x="70" y="22" width="68" height="46" rx="3" fill="#1d2a44"/><rect x="73" y="25" width="62" height="40" fill="#3d7be8"/><path d="M73 62l22-20 15 13 11-9 14 16z" fill="#2a5fc2"/><rect x="99" y="68" width="10" height="12" fill="#8a93a6"/><rect x="88" y="80" width="32" height="5" rx="2" fill="#8a93a6"/></svg>';
const DESC = { m1: "Mengenal komputer, fungsi, dan jenis-jenis komputer yang digunakan saat ini.", m2: "Mempelajari komponen utama komputer beserta fungsi dan spesifikasinya.", m3: "Langkah-langkah merakit komputer dengan benar sesuai prosedur.", m4: "Instalasi sistem operasi dan pengujian untuk memastikan komputer bekerja dengan baik." };
MATERI.forEach(m => { m.ringkas = DESC[m.id] || m.ringkas; });
const tglJam = d => { const x = new Date(d); return [x.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }), x.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(".", ":")]; };
const topikMateri = m => [...(m.isi + (m.lanjut || "")).matchAll(/<h3>(.*?)<\/h3>/g)].map(x => x[1].replace(/^\d+\.\s*/, ""));

/* ---------- Shell ---------- */
function renderShell(user, page, view) {
  const active = page === "kerjakan" ? "soal" : page === "baca" ? "materi" : page;
  const lbl = (NAV[user.role].find(n => n[0] === active) || [0, 0, ""])[2];
  const title = { video: "Video Pembelajaran", soal: "Soal Latihan", hasil: "Hasil Belajar" }[active] || (["beranda", "materi"].includes(active) ? "" : lbl);
  const nInfo = db.info().length;
  app.innerHTML = `<div class="shell">
  <aside class="side" id="side"><div class="brand"><div class="logo">${ic("book", 22)}</div><div class="bt">Media<br>Pembelajaran</div></div>
    <nav class="nav">${NAV[user.role].map(([k, , l]) => `<a href="#/${k}" class="${k === active ? "on" : ""}">${ic(NAVIC[k], 20)}${l}</a>`).join("")}
    <a href="#" id="out">${ic("out", 20)}Keluar</a></nav>
    <div class="me">${AV(user.role, 42)}<div><b class="sm">${esc(user.nama)}</b><div class="mut sm" style="text-transform:capitalize">${user.role}</div><div class="sm"><span class="dot"></span>Online</div></div></div></aside>
  <div class="main"><header class="top"><div class="row" style="gap:14px"><button class="burger" id="bg" aria-label="Menu">☰</button><b style="font-size:17px">${title}</b></div>
    <div class="row" style="gap:18px"><a class="bell" href="#/pengumuman" aria-label="Pengumuman">${ic("bell", 22)}${nInfo ? `<i>${nInfo}</i>` : ""}</a>
    <div class="uchip">${AV(user.role, 38)}<div class="uc"><b class="sm">${esc(user.nama)}</b><div class="mut sm" style="text-transform:capitalize">${user.role}</div></div><span class="mut">${ic("chev", 16)}</span></div></div></header>
  <main class="page">${typeof view === "string" ? view : view.html}</main></div></div>`;
  $("#bg").onclick = () => $("#side").classList.toggle("open");
  $("#side").onclick = e => { if (e.target === $("#side")) $("#side").classList.remove("open"); };
  $("#out").onclick = e => { e.preventDefault(); LS.set("mp_session", null); location.hash = ""; route(); };
}

/* ---------- Beranda ---------- */
function beranda(u) {
  if (u.role === "guru") return berandaGuru(u);
  if (u.role === "admin") return berandaAdmin(u);
  const hs = myHasil(u), last = hs.at(-1), info = db.info().slice(-1)[0];
  const nSoal = Object.values(SOAL).reduce((a, b) => a + b.length, 0);
  const st = (cls, icon, l, v, s, h) => `<a class="st ${cls}" href="#/${h}"><span class="sic">${ic(icon, 26)}</span><div><span class="sl">${l}</span><b>${v}</b><span class="mut sm">${s}</span></div></a>`;
  return `<h1>Selamat datang, ${esc(u.nama.split(",")[0])} 👋</h1><p class="mut" style="margin-bottom:18px">Semangat belajar hari ini!</p>
  <div class="grid g4">${st("st-blue", "book", "Materi", MATERI.length, "Materi Tersedia", "materi")}${st("st-red", "play", "Video", VIDEO.length, "Video Tersedia", "video")}${st("st-orange", "clip", "Soal", nSoal, "Soal Latihan", "soal")}${st("st-green", "chart", "Nilai Terakhir", last ? last.nilai : "–", last ? predikat(last.nilai)[0] : "Belum ada", "hasil")}</div>
  <div class="row" style="margin:26px 0 12px"><h2 style="margin:0">Materi Terbaru</h2><a href="#/materi">Lihat Semua</a></div>
  <div class="grid g4">${MATERI.map(m => `<div class="card mc"><div class="mt"><div class="th">${THUMB[m.id]}</div><div><b>${m.judul}</b><div class="mut sm">${MAPEL.replace(/^Dasar /, "Dasar ")}</div></div></div><a class="btn ghost wide" href="#/baca/${m.id}">Pelajari</a></div>`).join("")}</div>
  <div class="card" style="margin-top:22px"><div class="row"><h2 style="margin:0">Pengumuman</h2><a href="#/pengumuman">Lihat Semua</a></div>
  ${info ? `<div class="ann"><span class="annic">${ic("mega", 24)}</span><div style="flex:1"><div class="row"><b>${esc(info.judul)}</b><span class="mut sm">${tglIndo(info.tgl)}</span></div><div class="mut sm">${esc(info.isi)}</div></div></div>` : '<p class="mut">Belum ada pengumuman.</p>'}</div>`;
}

/* ---------- Materi ---------- */
function materi(u) {
  const done = db.selesai()[u.email] || [];
  return crumb(["Beranda", "#/beranda"], ["Materi", "#/materi"], [MAPEL]) + `<div class="card mhead"><div class="hi">${HERO}</div><div><h1>${MAPEL}</h1><p class="mut sm" style="max-width:420px;margin:6px 0 10px">Pelajari materi dasar perakitan komputer mulai dari pengenalan komponen hingga instalasi dan pengujian.</p><span class="mut sm">${ic("book", 16)} &nbsp;${MATERI.length} Materi &nbsp;•&nbsp; ${MATERI.length} Topik</span></div></div>
  <h2 style="margin:22px 0 10px">Daftar Materi</h2>
  ${MATERI.map((m, i) => `<div class="card mrow"><div class="row" style="gap:16px;flex-wrap:wrap"><div class="num lg">${i + 1}</div><div class="th2">${THUMB[m.id]}</div>
  <div style="flex:1;min-width:200px"><b>${m.judul}</b> ${done.includes(m.id) ? '<span class="tag t-ok">Selesai</span>' : ""}<div class="mut sm">${m.ringkas}</div></div>
  <span class="mut sm nw">${ic("doc", 16)} ${m.file} File</span><a class="btn ghost" href="#/baca/${m.id}">Buka Materi</a><button class="chv" data-x="${m.id}" aria-label="Rincian topik">${ic("chev", 18)}</button></div>
  <ul class="topik" id="tp-${m.id}" hidden>${topikMateri(m).map(t => `<li>${t}</li>`).join("")}</ul></div>`).join("")}
  <div class="tipbar">${ic("info", 18)}<span><b>Petunjuk:</b> Pelajari materi secara berurutan agar mudah memahami proses perakitan komputer.</span></div>`;
}
function materiAfter() { document.querySelectorAll(".chv").forEach(b => b.onclick = () => { const t = $("#tp-" + b.dataset.x); t.hidden = !t.hidden; b.classList.toggle("up", !t.hidden); }); }
const _materi = materi; materi = u => ({ html: _materi(u), after: materiAfter });

/* ---------- Video ---------- */
function video(u, id) {
  const idx = Math.max(0, VIDEO.findIndex(v => v.id === id)), v = VIDEO[idx], m = matById(v.materi);
  const player = v.youtube ? `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(v.youtube)}" title="${esc(v.judul)}" allowfullscreen></iframe>` : `<div class="ph"><div class="e">🎬</div><h2 style="color:#fff;margin:8px 0 4px">${v.judul}</h2><div style="opacity:.7" class="sm">Isi properti <code>youtube</code> pada data.js</div></div>`;
  const rel = [...VIDEO.filter(x => x.id !== v.id && x.materi === v.materi), ...VIDEO.filter(x => x.id !== v.id && x.materi !== v.materi)].slice(0, 3);
  const likes = LS.get("mp_like", {}), liked = (likes[v.id] || []).includes(u.email), saved = (LS.get("mp_save_" + u.email, [])).includes(v.id);
  return { html: crumb(["Beranda", "#/beranda"], ["Video", "#/video"], [MAPEL, "#/materi"], [v.judul]) + `<div class="grid g2"><div><h1 style="margin-bottom:12px">${v.judul}</h1><div class="player">${player}</div>
  <div class="row vhead"><div><b style="font-size:17px">${v.judul}</b><div class="mut sm">${v.deskripsi}</div></div><div class="vact"><button class="btn ghost sm ${liked ? "act" : ""}" id="lk">${ic("thumb", 16)} ${(likes[v.id] || []).length}</button><button class="btn ghost sm ${saved ? "act" : ""}" id="sv">${ic("save", 16)} ${saved ? "Tersimpan" : "Simpan"}</button><button class="btn ghost sm" id="sh">${ic("share", 16)} Bagikan</button></div></div>
  <p class="mut sm" style="margin:8px 0 14px">${ic("clock", 15)} ${v.durasi} &nbsp;&nbsp; 📘 ${m.judul}</p>
  <div class="card"><div class="tabs"><button class="on" data-t="d">Deskripsi</button><button data-t="c">Catatan</button><button data-t="q">Tanya Jawab</button></div><div id="tb"></div></div>
  <div class="row" style="margin-top:14px">${idx > 0 ? `<a class="btn ghost" href="#/video/${VIDEO[idx - 1].id}">${ic("left", 16)} Video Sebelumnya</a>` : "<span></span>"}${idx < VIDEO.length - 1 ? `<a class="btn" href="#/video/${VIDEO[idx + 1].id}">Video Selanjutnya ${ic("right", 16)}</a>` : ""}</div></div>
  <div style="display:grid;gap:16px;align-content:start"><div class="card"><h2>Daftar Video</h2>${VIDEO.map(x => `<a class="vi ${x.id === v.id ? "on" : ""}" href="#/video/${x.id}"><span class="pc">${ic("play", 12)}</span><span style="flex:1">${x.judul}</span><span class="mut sm">${x.durasi}</span></a>`).join("")}</div>
  <div class="card"><h2>Video Terkait</h2>${rel.map(x => `<a class="rel" href="#/video/${x.id}"><img src="https://img.youtube.com/vi/${encodeURIComponent(x.youtube)}/mqdefault.jpg" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><div><b class="sm">${x.judul}</b><div class="mut sm">${x.durasi}</div></div></a>`).join("")}</div>
  <div class="card help"><span class="hq">${ic("q", 26)}</span><div><b>Butuh Bantuan?</b><p class="mut sm">Jika ada yang belum dipahami, kamu bisa bertanya di menu Tanya Jawab atau hubungi guru pembimbing.</p></div></div></div></div>`,
  after() {
    const key = "mp_note_" + u.email + v.id, tb = $("#tb");
    const show = t => {
      document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
      if (t === "d") tb.innerHTML = `<p>${v.deskripsi}</p><div class="tipbar" style="margin-top:12px">${ic("info", 18)}<span><b>Catatan:</b> Disarankan untuk menonton video hingga selesai agar pemahaman lebih maksimal.</span></div>`;
      else if (t === "c") { tb.innerHTML = `<textarea id="nt" rows="5" placeholder="Tulis catatanmu di sini…"></textarea><p class="mut sm">Tersimpan otomatis di perangkat ini.</p>`; $("#nt").value = LS.get(key, ""); $("#nt").oninput = e => LS.set(key, e.target.value); }
      else { const qa = (LS.get("mp_qa", {})[v.id] || []);
        tb.innerHTML = `<form id="qf" style="display:grid;gap:8px"><textarea name="t" rows="3" placeholder="Tulis pertanyaanmu…" required></textarea><button class="btn" style="justify-self:start">Kirim Pertanyaan</button></form><div style="margin-top:14px">${qa.length ? qa.slice().reverse().map(x => `<div class="qa">${AV(x.role, 30)}<div><b class="sm">${esc(x.nama)}</b> <span class="mut sm">· ${x.role} · ${tglIndo(x.tgl)}</span><div>${esc(x.t)}</div></div></div>`).join("") : '<p class="mut sm">Belum ada pertanyaan.</p>'}</div>`;
        $("#qf").onsubmit = e => { e.preventDefault(); const all = LS.get("mp_qa", {}); (all[v.id] = all[v.id] || []).push({ nama: u.nama, role: u.role, t: new FormData(e.target).get("t"), tgl: new Date().toISOString() }); LS.set("mp_qa", all); show("q"); toast("Pertanyaan terkirim"); }; }
    };
    document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => show(b.dataset.t)); show("d");
    $("#lk").onclick = () => { const l = LS.get("mp_like", {}), a = l[v.id] || []; l[v.id] = a.includes(u.email) ? a.filter(x => x !== u.email) : [...a, u.email]; LS.set("mp_like", l); route(); };
    $("#sv").onclick = () => { const k = "mp_save_" + u.email, s = LS.get(k, []); LS.set(k, s.includes(v.id) ? s.filter(x => x !== v.id) : [...s, v.id]); route(); };
    $("#sh").onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => toast("Link disalin"), () => toast("Salin link dari kolom alamat")); };
  } };
}

/* ---------- Soal ---------- */
function kerjakan(u, id) {
  const m = matById(id); if (!m) { location.hash = "#/soal"; return ""; }
  if (!quiz || quiz.id !== id) quiz = { id, i: 0, jwb: Array(SOAL[id].length).fill(null), sisa: 30 * 60, selesai: false };
  const fmt = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  const draw = () => {
    const qs = SOAL[id], q = qs[quiz.i], n = quiz.jwb.filter(x => x !== null).length;
    $(".page").innerHTML = crumb(["Beranda", "#/beranda"], ["Soal", "#/soal"], [MAPEL]) + `<div class="grid g2"><div><div class="card"><div class="row" style="align-items:flex-start"><div><h2 style="margin:0">${MAPEL}</h2><span class="mut">${m.judul}</span></div><div class="timer"><span class="tic">${ic("clock", 26)}</span><div style="text-align:left"><span class="sm">Sisa Waktu</span><b id="tm">${fmt(quiz.sisa)}</b></div></div></div>
    <p class="sm" style="margin:14px 0 6px">Soal ${quiz.i + 1} dari ${qs.length}</p><div class="bar"><i style="width:${(quiz.i + 1) / qs.length * 100}%"></i></div>
    <div class="qbox"><p><b class="qn">${quiz.i + 1}.</b> ${esc(q.q)}</p>${q.o.map((o, j) => `<button class="opt ${quiz.jwb[quiz.i] === j ? "sel" : ""}" data-j="${j}"><span class="k">${"ABCD"[j]}</span>${esc(o)}</button>`).join("")}</div>
    <div class="row" style="margin-top:18px"><button class="btn ghost" id="pv" ${quiz.i === 0 ? "disabled" : ""}>${ic("left", 16)} Soal Sebelumnya</button>${quiz.i < qs.length - 1 ? `<button class="btn" id="nx">Soal Selanjutnya ${ic("right", 16)}</button>` : `<button class="btn" id="fin">Kumpulkan ✓</button>`}</div></div>
    <div class="qnav">${qs.map((_, k) => `<button data-n="${k}" class="${k === quiz.i ? "cur" : quiz.jwb[k] !== null ? "ans" : ""}">${k + 1}${k !== quiz.i && quiz.jwb[k] !== null ? `<i>${ic("tick", 10)}</i>` : ""}</button>`).join("")}</div>
    <p class="mut sm legend">Keterangan: <span><i style="background:#16a34a"></i>Sudah Dijawab</span><span><i style="background:#1559e6"></i>Sedang Dikerjakan</span><span><i style="background:#b8c0d0"></i>Belum Dijawab</span></p></div>
    <div style="display:grid;gap:16px;align-content:start"><div class="card"><h2>Informasi Pengerjaan</h2>
    <div class="ir"><span>${ic("doc", 18)} Jumlah Soal</span><b>${qs.length}</b></div><div class="ir"><span>${ic("cc", 18)} Soal Dijawab</span><b>${n}</b></div><div class="ir"><span>${ic("square", 18)} Soal Belum Dijawab</span><b>${qs.length - n}</b></div>
    <button class="btn ghost wide" id="fin2" style="margin-top:12px">Akhiri dan Kumpulkan</button></div>
    <div class="card"><h2>Materi Terkait</h2><div class="mt"><div class="th">${THUMB[m.id]}</div><div><b>${m.judul}</b><div class="mut sm">${MAPEL}</div><a class="btn ghost sm" style="margin-top:8px" href="#/baca/${m.id}">Lihat Materi</a></div></div></div>
    <div class="card"><h2 style="display:flex;gap:8px;align-items:center"><span class="hq" style="width:30px;height:30px">${ic("cap", 18)}</span>Petunjuk</h2><ul class="sm mut" style="padding-left:18px;display:grid;gap:6px"><li>Pilih satu jawaban yang paling tepat.</li><li>Klik “Soal Selanjutnya” untuk menyimpan jawaban dan berpindah.</li><li>Pastikan semua soal telah dijawab sebelum mengumpulkan.</li></ul></div></div></div>`;
    document.querySelectorAll(".opt").forEach(b => b.onclick = () => { quiz.jwb[quiz.i] = +b.dataset.j; draw(); });
    document.querySelectorAll(".qnav button").forEach(b => b.onclick = () => { quiz.i = +b.dataset.n; draw(); });
    if ($("#pv")) $("#pv").onclick = () => { quiz.i--; draw(); };
    if ($("#nx")) $("#nx").onclick = () => { quiz.i++; draw(); };
    [$("#fin"), $("#fin2")].forEach(b => b && (b.onclick = () => { const k = quiz.jwb.filter(x => x === null).length; if (k && !confirm(`Masih ada ${k} soal belum dijawab. Kumpulkan sekarang?`)) return; submit(); }));
  };
  const submit = () => {
    clearInterval(quizTimer);
    const qs = SOAL[id], benar = qs.filter((q, k) => quiz.jwb[k] === q.k).length, nilai = Math.round(benar / qs.length * 100);
    const hs = db.hasil(); hs.push({ email: u.email, nama: u.nama, materi: id, benar, total: qs.length, nilai, tgl: new Date().toISOString(), jwb: quiz.jwb });
    db.saveHasil(hs); quiz = null; location.hash = "#/hasil/detail/" + (hs.length - 1);
  };
  return { html: `<div></div>`, after() { draw(); quizTimer = setInterval(() => { if (!quiz) return; quiz.sisa--; const t = $("#tm"); if (t) t.textContent = fmt(quiz.sisa); if (quiz.sisa <= 0) { toast("Waktu habis, jawaban dikumpulkan"); submit(); } }, 1000); } };
}

/* ---------- Hasil Belajar ---------- */
let hasilMore = false;
function chart(vals, labels) {
  if (vals.length < 2) return `<p class="mut sm">Grafik muncul setelah kamu mengerjakan minimal 2 kali.</p>`;
  const v = vals.slice(-6), lb = labels.slice(-6), W = 300, H = 170, p = 26, x = i => p + 6 + i * (W - 2 * p - 12) / (v.length - 1), y = n => H - 28 - n / 100 * (H - 50);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik nilai">${[0, 25, 50, 75, 100].map(g => `<line x1="${p}" x2="${W - 8}" y1="${y(g)}" y2="${y(g)}" stroke="#e3e9f5"/><text x="${p - 5}" y="${y(g) + 3}" font-size="8" text-anchor="end" fill="#5b6784">${g}</text>`).join("")}
  <polyline fill="none" stroke="#1559e6" stroke-width="2" points="${v.map((n, i) => `${x(i)},${y(n)}`).join(" ")}"/>${v.map((n, i) => `<circle cx="${x(i)}" cy="${y(n)}" r="3.5" fill="#1559e6"/><text x="${x(i)}" y="${y(n) - 8}" font-size="8" text-anchor="middle">${n}</text><text x="${x(i)}" y="${H - 10}" font-size="8" text-anchor="middle" fill="#5b6784">${lb[i]}</text>`).join("")}</svg>`;
}
const _hasilLama = hasil; hasil = function (u, a, b) {
  if (a === "detail") return _hasilLama(u, a, b);
  const all = db.hasil(), mine = all.map((h, i) => ({ ...h, i })).filter(h => h.email === u.email);
  const tot = mine.reduce((s, h) => s + h.total, 0), bn = mine.reduce((s, h) => s + h.benar, 0);
  const avg = mine.length ? Math.round(mine.reduce((s, h) => s + h.nilai, 0) / mine.length) : 0;
  const tile = (cls, icon, l, v, s) => `<div class="tile ${cls}"><span class="sic sm2">${ic(icon, 20)}</span><div><span class="sl">${l}</span><b>${v}</b><span class="mut sm">${s}</span></div></div>`;
  const rows = mine.slice().reverse(), shown = hasilMore ? rows : rows.slice(0, 5);
  const per = MATERI.map(m => { const x = mine.filter(h => h.materi === m.id).at(-1); return [m.judul, x ? x.nilai : 0]; });
  const col = n => n >= 75 ? "var(--ok)" : n >= 60 ? "var(--warn)" : "var(--bad)";
  return { html: crumb(["Beranda", "#/beranda"], ["Hasil Belajar"]) + `<div class="grid g2"><div style="display:grid;gap:16px;align-content:start">
  <div class="card"><h2>Ringkasan Hasil Belajar</h2><div class="grid g4">${tile("st-blue", "doc", "Total Pengerjaan", tot, "Soal")}${tile("st-green", "tick", "Dijawab Benar", bn, "Soal")}${tile("st-orange", "x", "Dijawab Salah", tot - bn, "Soal")}${tile("st-pur", "pie", "Rata-rata Nilai", avg, mine.length ? predikat(avg)[0] : "–")}</div></div>
  <div class="card"><h2>Riwayat Pengerjaan</h2>${mine.length ? `<div style="overflow:auto"><table><tr><th>No</th><th>Materi</th><th>Tgl Pengerjaan</th><th>Skor</th><th>Nilai</th><th>Status</th><th>Aksi</th></tr>${shown.map((h, k) => { const [p, c] = predikat(h.nilai), [d, j] = tglJam(h.tgl); return `<tr><td>${k + 1}</td><td><div class="mt" style="gap:10px"><div class="th3">${THUMB[h.materi]}</div><div><b class="sm">${matById(h.materi).judul}</b><div class="mut sm">(${h.total} Soal)</div></div></div></td><td class="sm">${d}<br><span class="mut">${j}</span></td><td>${h.benar} / ${h.total}</td><td><b style="color:${col(h.nilai)}">${h.nilai}</b></td><td><span class="tag ${c}">${p}</span></td><td><a class="btn ghost sm" href="#/hasil/detail/${h.i}">Lihat Detail</a></td></tr>`; }).join("")}</table></div>${rows.length > 5 ? `<div style="text-align:center;margin-top:12px"><button class="btn ghost sm" id="more">${hasilMore ? "Tampilkan Lebih Sedikit" : "Muat Lebih Banyak"} ${ic("chev", 14)}</button></div>` : ""}` : `<p class="mut">Belum ada riwayat. <a href="#/soal">Kerjakan soal sekarang</a>.</p>`}</div></div>
  <div style="display:grid;gap:16px;align-content:start"><div class="card"><h2>Grafik Perkembangan Nilai</h2>${chart(mine.map(h => h.nilai), mine.map(h => new Date(h.tgl).toLocaleDateString("id-ID", { day: "numeric", month: "short" })))}</div>
  <div class="card bars"><h2>Nilai per Materi</h2>${per.map(([n, v]) => `<div class="r"><div><span>${n}</span><b>${v}</b></div><div class="bar"><i style="width:${v}%;background:${col(v)}"></i></div></div>`).join("")}</div>
  <div class="card help"><span class="hq tro">${ic("trophy", 26)}</span><div><b style="color:#b45309">Tetap Semangat!</b><p class="mut sm">Kamu sudah mengerjakan ${tot} soal. Tingkatkan terus pemahamanmu dan raih nilai terbaik!</p></div></div></div></div>`,
  after() { const b = $("#more"); if (b) b.onclick = () => { hasilMore = !hasilMore; route(); }; } };
};

pull().then(route);
