/* =====================================================
   SCRIPT.JS — membangun halaman dari config.js + semua fitur
   ===================================================== */
const C = CONFIG;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const icons = () => window.lucide && lucide.createIcons();

/* ---------- Toast ---------- */
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Isi konten dari config ---------- */
function render() {
  const names = `<span>${esc(C.groom.nick)}</span><em>&amp;</em><span>${esc(C.bride.nick)}</span>`;
  const J = { timeZone: "Asia/Jakarta" }, wd = new Date(C.weddingDate);
  const dateText = new Date(C.weddingDate).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  $("#cover").style.backgroundImage = `url(${C.coverPhoto})`;
  $("#hero").style.backgroundImage = `url(${C.heroPhoto || C.coverPhoto})`;
  $("#dMonth").textContent = wd.toLocaleDateString("id-ID", { ...J, month: "long" });
  $("#dDay").textContent = wd.toLocaleDateString("id-ID", { ...J, weekday: "long" });
  $("#dNum").textContent = wd.toLocaleDateString("id-ID", { ...J, day: "numeric" });
  $("#dTime").textContent = wd.toLocaleTimeString("id-ID", { ...J, hour: "2-digit", minute: "2-digit" }) + " WIB";
  $("#dYear").textContent = wd.toLocaleDateString("id-ID", { ...J, year: "numeric" });
  $("#heartA").src = C.heartPhotos[0]; $("#heartB").src = C.heartPhotos[1];
  $("#brushImg").src = C.venuePhoto;
  mandala();
  $("#closing").style.backgroundImage = `url(${C.closingPhoto})`;
  ["#cvNames", "#heroNames", "#closingNames"].forEach((s) => ($(s).innerHTML = names));
  $("#cvDate").textContent = dateText;
  $("#heroLine").textContent = C.heroLine;
  $("#opening").textContent = C.openingText;
  $("#quote").textContent = C.quote;
  $("#closingText").textContent = C.closingText;
  document.title = `The Wedding Of ${C.groom.nick} & ${C.bride.nick}`;

  const person = (p) => `<div class="person reveal">${p.photo ? `<img src="${p.photo}" alt="${esc(p.nick)}" loading="lazy">` : ""}<h3>${esc(p.full)}</h3><p>${esc(p.parents)}</p><p>${esc(p.bio)}</p></div>`;
  $("#coupleBox").innerHTML = person(C.groom) + `<div class="amp reveal">&amp;</div>` + person(C.bride);

  $("#timeline").innerHTML = C.story.map((s) => `<div class="tl reveal"><time>${esc(s.date)}</time><h3>${esc(s.title)}</h3><img src="${s.photo}" alt="${esc(s.title)}" loading="lazy"><p>${esc(s.text)}</p></div>`).join("");

  const tm = (d) => new Date(d).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
  $("#eventBox").innerHTML = C.events.map((e) => {
    const d = new Date(e.start).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
    return `<div class="prog reveal"><time>${tm(e.start)}</time><div><h3>${esc(e.title)}</h3><p>${d}<br>${esc(e.timeLabel)}</p><p><b>${esc(e.place)}</b><br>${esc(e.address)}</p>
      <div class="row"><a class="btn sm" href="${e.maps}" target="_blank" rel="noopener"><i data-lucide="map-pin"></i> Buka Maps</a>
      <a class="btn sm ghost" href="${calendarLink(e)}" target="_blank" rel="noopener"><i data-lucide="calendar-plus"></i> Simpan ke Kalender</a></div></div></div>`;
  }).join("");

  $("#galleryBox").innerHTML = C.gallery.map((g, i) => `<img class="reveal" src="${g}" data-i="${i}" alt="Foto prewedding ${i + 1}" loading="lazy">`).join("");

  $("#giftBox").innerHTML = C.gifts.map((g) => `<div class="card reveal"><i data-lucide="landmark"></i><h3>${esc(g.bank)}</h3><div class="num">${esc(g.number)}</div><p>a.n. ${esc(g.name)}</p>
    <div class="row"><button class="btn ghost" data-copy="${esc(g.number)}"><i data-lucide="copy"></i> Salin nomor</button></div></div>`).join("") +
    (C.qrImage ? `<div class="card reveal"><i data-lucide="qr-code"></i><h3>QR Code</h3><img class="qr" src="${C.qrImage}" alt="QR hadiah digital" onerror="this.parentNode.remove()"></div>` : "");
  $("#giftAddr").textContent = C.giftAddress || "";
}

/* ---------- Foto bulat dengan bingkai mandala ---------- */
function mandala() {
  const dia = (x, y, w, h) => `M${x},${y - h} L${x + w},${y} L${x},${y + h} L${x - w},${y} Z`;
  let dots = "";
  for (let i = 0; i < 24; i++) { if (i % 3 === 0) continue; const a = i * 15 * Math.PI / 180; dots += `<circle cx="${(150 + 131 * Math.sin(a)).toFixed(1)}" cy="${(150 - 131 * Math.cos(a)).toFixed(1)}" r="1.7"/>`; }
  const big = `<path d="${dia(150, 26, 13, 19)}"/><path d="${dia(150, 26, 5, 8)}" fill="#F2B544" stroke="none"/><path d="M137,30C122,40 108,34 106,24C105,18 112,15 115,20"/><path d="M163,30C178,40 192,34 194,24C195,18 188,15 185,20"/>`;
  const rot = (list, inner) => list.map((r) => `<g transform="rotate(${r} 150 150)">${inner}</g>`).join("");
  $("#mandala").innerHTML = `<img src="${C.detailPhoto}" alt="Foto mempelai"><svg viewBox="0 0 300 300" fill="none" stroke="#E2793F" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="150" cy="150" r="111" stroke-width="1"/><circle cx="150" cy="150" r="118"/><circle cx="150" cy="150" r="123" stroke="#F2B544" stroke-width="1"/><g fill="#F2B544" stroke="none">${dots}</g>${rot([0, 90, 180, 270], big)}${rot([45, 135, 225, 315], `<path d="${dia(150, 17, 5, 9)}"/>`)}</svg>`;
}

/* ---------- Google Calendar ---------- */
function calendarLink(e) {
  const f = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const p = new URLSearchParams({ action: "TEMPLATE", text: `${e.title} ${C.groom.nick} & ${C.bride.nick}`, dates: `${f(e.start)}/${f(e.end)}`, location: `${e.place}, ${e.address}` });
  return "https://calendar.google.com/calendar/render?" + p;
}

/* ---------- Countdown ---------- */
function countdown() {
  const box = $("#countdown"), target = new Date(C.weddingDate).getTime();
  const tick = () => {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const v = [["Hari", 86400], ["Jam", 3600], ["Menit", 60], ["Detik", 1]].map(([l, n]) => { const x = Math.floor(s / n); s -= x * n; return `<div><b>${String(x).padStart(2, "0")}</b><span>${l}</span></div>`; });
    box.innerHTML = v.join("");
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- Penyimpanan RSVP & ucapan (local / Supabase) ---------- */
const B = C.backend, useSb = B.provider === "supabase" && B.supabaseUrl && B.supabaseKey;
const sbFetch = (q = "", opt = {}) => fetch(`${B.supabaseUrl}/rest/v1/${B.table}${q}`, { ...opt, headers: { apikey: B.supabaseKey, Authorization: `Bearer ${B.supabaseKey}`, "Content-Type": "application/json", ...(opt.headers || {}) } });

async function saveEntry(row) {
  row.created_at = new Date().toISOString();
  if (useSb) {
    const r = await sbFetch("", { method: "POST", body: JSON.stringify(row), headers: { Prefer: "return=minimal" } });
    if (!r.ok) throw new Error("Gagal menyimpan");
  } else {
    const all = JSON.parse(localStorage.getItem("wedding_rows") || "[]");
    all.unshift(row);
    localStorage.setItem("wedding_rows", JSON.stringify(all));
  }
}
async function loadEntries() {
  if (useSb) {
    const r = await sbFetch("?select=*&order=created_at.desc&limit=100");
    return r.ok ? r.json() : [];
  }
  return JSON.parse(localStorage.getItem("wedding_rows") || "[]");
}
async function showWishes() {
  let rows = [];
  try { rows = (await loadEntries()).filter((r) => r.message && r.message.trim()); } catch (e) {}
  $("#wishList").innerHTML = rows.length
    ? rows.map((r) => `<div class="wish"><b>${esc(r.name)}</b><small>${r.attend ? esc(r.attend) : "Ucapan"}</small><p>${esc(r.message)}</p></div>`).join("")
    : `<p class="center">Belum ada ucapan. Jadilah yang pertama menulis.</p>`;
}
function forms() {
  const submit = (form, extra, okMsg) => form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const btn = form.querySelector("button"); btn.disabled = true;
    try {
      await saveEntry({ name: d.name.trim(), message: (d.message || "").trim(), guests: Number(d.guests || 0), attend: d.attend || null, ...extra });
      form.reset(); toast(okMsg); showWishes();
    } catch (e) { toast("Gagal mengirim. Periksa koneksi lalu coba lagi."); }
    btn.disabled = false;
  });
  submit($("#rsvpForm"), {}, "Konfirmasi terkirim. Terima kasih.");
  submit($("#wishForm"), {}, "Ucapan terkirim. Terima kasih.");
}

/* ---------- Salin rekening ---------- */
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); }
  catch { const t = document.createElement("textarea"); t.value = b.dataset.copy; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
  toast("Nomor rekening disalin");
});

/* ---------- Lightbox ---------- */
function lightbox() {
  const lb = $("#lightbox"), img = lb.querySelector("img"); let i = 0;
  const show = (n) => { i = (n + C.gallery.length) % C.gallery.length; img.src = C.gallery[i]; };
  $("#galleryBox").addEventListener("click", (e) => { const t = e.target.closest("img"); if (t) { show(+t.dataset.i); lb.hidden = false; } });
  lb.querySelector(".lb-x").onclick = () => (lb.hidden = true);
  lb.querySelector(".lb-p").onclick = () => show(i - 1);
  lb.querySelector(".lb-n").onclick = () => show(i + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lb.hidden = true;
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
}

/* ---------- Animasi muncul saat scroll & menu aktif ---------- */
function observers() {
  const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.15 });
  $$(".reveal").forEach((n) => io.observe(n));
  const links = $$("#nav a");
  const so = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) so.observe(s); });
  const top = $("#topBtn");
  addEventListener("scroll", () => top.classList.toggle("show", scrollY > 600), { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Musik ---------- */
const audio = new Audio(C.music.file);
audio.loop = true; audio.volume = C.music.volume;
function setupMusic() {
  const btn = $("#musicBtn");
  const sync = () => btn.classList.toggle("spin", !audio.paused);
  btn.onclick = () => { audio.paused ? audio.play().catch(() => toast("File musik belum ada di assets/audio")) : audio.pause(); };
  audio.addEventListener("play", sync); audio.addEventListener("pause", sync);
}

/* ---------- Kelopak di cover ---------- */
function petals() {
  $(".petals").innerHTML = Array.from({ length: 16 }, () => `<i style="left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 8}s;animation-delay:${-Math.random() * 12}s;transform:scale(${0.6 + Math.random()})"></i>`).join("");
}

/* ---------- Tombol Buka Undangan ---------- */
$("#openBtn").onclick = () => {
  audio.play().catch(() => {}); // musik dimulai setelah interaksi pengguna
  $("#cover").classList.add("open");
  document.body.classList.remove("locked");
  ["#main", "#nav", "#musicBtn"].forEach((s) => ($(s).hidden = false));
  scrollTo(0, 0);
  setTimeout(() => ($("#cover").hidden = true), 1400);
  observers();
};

/* ---------- Mulai ---------- */
const guest = new URLSearchParams(location.search).get("to"); // contoh: index.html?to=Budi
if (guest) $("#guest").textContent = guest;
render(); countdown(); forms(); lightbox(); setupMusic(); petals(); showWishes(); icons();
addEventListener("load", () => setTimeout(() => $("#loader").classList.add("done"), 600));
