/* Rajah Geografi. Setiap mod mengembalikan SVG melalui asas.js.

   mod "peta":   { kawasan:"semenanjung|timur|perairan|dunia", tanda:[{ di:"Johor" | [lon,lat], label:"1", dx, dy }], sorot:["Johor"], tekan:true }
                 tekan: kawasan bertanda membawa data-jawab="<label>", jadi murid boleh menekan peta terus untuk memilih jawapan.
   mod "kompas": { sorok:["TL"] }                     mod "grid":  { titik:[{l:"P",lon:20,lat:10}] }
   mod "denah":  { lajur, baris, item:[{x,y,l,nama}] } mod "lakar": { huruf:true }
   mod "bumi":   lapisan struktur bumi                 mod "plat":  { jenis3:["temu","capah","sesar"] }
   mod "pola":   empat pola petempatan                 mod "keratan": bentuk muka bumi (tanah tinggi hingga pinggir laut) */
const A = require("./asas"), PETA = require("./peta-data");
const jw = (l, isi) => l == null ? isi : `<g data-jawab="${A.esc(l)}">${isi}</g>`;
const cap = (x, y, l, o) => A.bulatan(x, y, 9.5, { isi: (o && o.isi) || "cap", garis: "capGaris", tebal: 1.2 }) + `<text x="${A.bulat(x)}" y="${A.bulat(y + 4)}" font-family="DM Mono,monospace" font-size="12" font-weight="700" text-anchor="middle" fill="var(--geo-cap)">${A.esc(l)}</text>`;
const elips = (x, y, rx, ry, o) => A.laluan(`M${A.bulat(x - rx)} ${A.bulat(y)}A${A.bulat(rx)} ${A.bulat(ry)} 0 1 0 ${A.bulat(x + rx)} ${A.bulat(y)}A${A.bulat(rx)} ${A.bulat(ry)} 0 1 0 ${A.bulat(x - rx)} ${A.bulat(y)}z`, o);
const isiWarna = { lembut:"hijauLembut", sorot:"kuningLembut" };
/* Titik tengah kasar bagi kawasan: purata kotak cincin terbesar. */
function pusat(d){
  let baik = null, m = 0;
  d.split("M").filter(Boolean).forEach(c => { const p = c.replace("z", "").split("L").map(t => t.split(" ").map(Number)); let s = 0, cx = 0, cy = 0;
    p.forEach((a, i) => { const b = p[(i + 1) % p.length], k = a[0] * b[1] - b[0] * a[1]; s += k; cx += (a[0] + b[0]) * k; cy += (a[1] + b[1]) * k; });
    if(Math.abs(s) > m){ m = Math.abs(s); baik = [cx / (3 * s), cy / (3 * s)]; } });
  return baik;
}
function peta(s){
  const K = PETA[s.kawasan]; if(!K) throw new Error("kawasan peta tidak dikenali: " + s.kawasan);
  const skala = K.lebar / (K.b[2] - K.b[0]), Z = s.potong, f = Z ? 300 / ((Z[2] - Z[0]) * skala) : 1, lebar = Z ? 300 : K.lebar, tinggi = Z ? (Z[3] - Z[1]) * skala * f : K.tinggi; /* potong: [barat, selatan, timur, utara] membesarkan sebahagian peta */
  const xy = p => Z ? [(p[0] - Z[0]) * skala * f, (Z[3] - p[1]) * skala * f] : [(p[0] - K.b[0]) * skala, (K.b[3] - p[1]) * skala];
  const tanda = {}; (s.tanda || []).forEach(t => { if(typeof t.di === "string"){ if(!K.wilayah[t.di]) throw new Error("tiada " + t.di + " dalam " + s.kawasan); tanda[t.di] = t; } });
  let isi = A.kotak(0.5, 0.5, lebar - 1, tinggi - 1, { isi: "laut", garis: "garis", bulat: 10, tebal: 1 });
  if(Z) isi += `<svg x="0" y="0" width="${lebar}" height="${A.bulat(tinggi)}"><g transform="translate(${A.bulat(-(Z[0] - K.b[0]) * skala * f)} ${A.bulat(-(K.b[3] - Z[3]) * skala * f)}) scale(${f.toFixed(5)})">`;
  if(K.jiran) isi += A.laluan(K.jiran, { isi: "kertas2", warna: "garis2", tebal: 0.6 });
  Object.keys(K.wilayah).forEach(n => { const so = (s.sorot || []).includes(n), t = tanda[n];
    isi += jw(t && s.tekan !== false ? t.label : null, A.laluan(K.wilayah[n], { isi: so ? "cap" : "darat", warna: s.kawasan === "dunia" ? (so ? "cap" : "darat") : "pantai", tebal: s.kawasan === "dunia" ? 0.4 : 0.9 })); });
  if(Z) isi += "</g></svg>";
  (s.tanda || []).forEach(t => { const a = typeof t.di === "string" ? pusat(K.wilayah[t.di]) : xy(t.di), x = a[0] + (t.dx || 0), y = a[1] + (t.dy || 0);
    const garis = t.dx || t.dy ? A.garis(a[0], a[1], x, y, { warna: "tinta", tebal: 1 }) + A.bulatan(a[0], a[1], 2, { isi: "tinta", garis: "tinta" }) : "";
    isi += jw(s.tekan !== false ? t.label : null, garis + cap(x, y, t.label)); });
  (s.nama || []).forEach(t => { const a = xy(t.di); if (t.ke) { const k = xy(t.ke); isi += A.garis(a[0] + 20, a[1] - 3, k[0], k[1], { warna: "tinta3", tebal: 1 }); } isi += A.teks(a[0], a[1], t.l, { saiz: 11, tengah: true, warna: "tinta3" }); });
  return { isi, lebar, tinggi: A.bulat(tinggi) };
}
const ARAH = [["U",0],["TL",45],["T",90],["TG",135],["S",180],["BD",225],["B",270],["BL",315]];
function kompas(s){
  const c = 120, r = 74; let isi = A.bulatan(c, c, r + 6, { isi: "kertas2", garis: "garis" });
  ARAH.forEach(([l, d], i) => { const t = d * Math.PI / 180, p = (q, a) => [c + q * Math.sin(a), c - q * Math.cos(a)], utama = i % 2 === 0;
    const h = p(utama ? r : r * 0.7, t), k1 = p(14, t - 0.7), k2 = p(14, t + 0.7);
    isi += A.laluan(`M${A.bulat(h[0])} ${A.bulat(h[1])}L${A.bulat(k1[0])} ${A.bulat(k1[1])}L${c} ${c}L${A.bulat(k2[0])} ${A.bulat(k2[1])}z`, { isi: utama ? "ungu" : "lembayungLembut", warna: "tinta", tebal: 1 });
    const q = p(r + 26, t), so = (s.sorok || []).indexOf(l);
    isi += so >= 0 ? jw(String(so + 1), cap(q[0], q[1], String(so + 1))) : A.teks(q[0], q[1] + 5, l, { saiz: 14, tengah: true, tebal: true, warna: "tinta" }); });
  return { isi, lebar: 240, tinggi: 240 };
}
/* Grid latitud-longitud: setiap petak 10 darjah. */
function grid(s){
  const x0 = 44, y0 = 24, p = 30, n = 7, m = 7; let isi = ""; const lon = i => s.lon0 + i * 10, lat = j => s.lat0 - j * 10;
  const nl = v => v === 0 ? "0°" : Math.abs(v) + "°" + (v > 0 ? "T" : "B"), nt = v => v === 0 ? "0°" : Math.abs(v) + "°" + (v > 0 ? "U" : "S");
  for(let i = 0; i < n; i++){ isi += A.garis(x0 + i * p, y0, x0 + i * p, y0 + (m - 1) * p, { warna: lon(i) === 0 ? "merah" : "garis2", tebal: lon(i) === 0 ? 2.4 : 1 }); isi += A.teks(x0 + i * p, y0 + (m - 1) * p + 18, nl(lon(i)), { saiz: 11, tengah: true, warna: "tinta2" }); }
  for(let j = 0; j < m; j++){ isi += A.garis(x0, y0 + j * p, x0 + (n - 1) * p, y0 + j * p, { warna: lat(j) === 0 ? "merah" : "garis2", tebal: lat(j) === 0 ? 2.4 : 1 }); isi += A.teks(x0 - 7, y0 + j * p + 4, nt(lat(j)), { saiz: 11, kanan: true, warna: "tinta2" }); }
  s.titik.forEach(t => { isi += jw(t.l, cap(x0 + (t.lon - s.lon0) / 10 * p, y0 + (s.lat0 - t.lat) / 10 * p, t.l)); });
  return { isi, lebar: 250, tinggi: 230 };
}
function utara(x, y){ return A.garis(x, y + 26, x, y, { warna: "tinta", tebal: 2, panah: true }) + A.teks(x, y - 5, "U", { saiz: 13, tengah: true, tebal: true, warna: "tinta" }); }
function denah(s){
  const p = 48, x0 = 6, y0 = 34; let isi = "";
  for(let i = 0; i <= s.lajur; i++) isi += A.garis(x0 + i * p, y0, x0 + i * p, y0 + s.baris * p, { warna: "garis", tebal: 1 });
  for(let j = 0; j <= s.baris; j++) isi += A.garis(x0, y0 + j * p, x0 + s.lajur * p, y0 + j * p, { warna: "garis", tebal: 1 });
  s.item.forEach(t => { const cx = x0 + (t.x + .5) * p, cy = y0 + (t.y + .5) * p;
    isi += A.kotak(cx - 21, cy - 16, 42, 32, { isi: t.utama ? "kuningLembut" : "lembayungLembut", garis: t.utama ? "kuning" : "ungu", bulat: 6 }) + A.teks(cx, cy + 4, t.l, { saiz: 11, tengah: true, tebal: true, warna: "tinta" }); });
  const l = x0 * 2 + s.lajur * p; return { isi: isi + utara(l - 16, 16).replace(/y(1|2)?="NaN"/g, ""), lebar: l, tinggi: y0 + s.baris * p + 6 };
}
/* Peta lakar lengkap: tajuk, pemidang, arah, simbol, petunjuk. huruf:true menggantikan nama bahagian dengan nombor. */
function lakar(s){
  const no = {}; (s.nombor || []).forEach((n, i) => no[n] = String(i + 1)); const tag = (n, x, y) => no[n] ? jw(no[n], cap(x, y, no[n])) : ""; const buang = s.tiada || [];
  let isi = ""; const ada = n => !buang.includes(n);
  if(ada("tajuk")) isi += A.teks(150, 18, s.tajuk || "Kampung Seri Damai", { saiz: 12.5, tengah: true, tebal: true, warna: "tinta" });
  if(ada("pemidang")) isi += A.kotak(6, 28, 288, 176, { garis: "tinta", bulat: 0, tebal: 2 });
  isi += A.laluan("M8 170C60 150 70 120 120 118S210 100 292 60", { warna: "air", tebal: 7 });
  isi += A.laluan("M100 30L118 118L112 202", { warna: "tinta", tebal: 5 }) + A.laluan("M100 30L118 118L112 202", { warna: "kuning", tebal: 2.6 });
  isi += A.kotak(180, 130, 84, 58, { isi: "hijauLembut", garis: "hijau", bulat: 4, putus: "4 3" });
  [[60,60],[60,84],[140,160]].forEach(q => { isi += A.kotak(q[0], q[1], 12, 12, { isi: "merah", garis: "tinta", bulat: 1, tebal: 1 }); });
  isi += A.teks(152, 76, "SK", { saiz: 13, tebal: true, warna: "tinta" });
  if(ada("arah")) isi += utara(270, 52);
  if(ada("petunjuk")){ isi += A.kotak(6, 212, 288, 74, { garis: "tinta", bulat: 0, tebal: 1.4 }) + A.teks(14, 227, "Petunjuk", { saiz: 11.5, tebal: true, warna: "tinta" });
    isi += A.garis(14, 243, 34, 243, { warna: "air", tebal: 6 }) + A.teks(42, 247, "Sungai", { saiz: 11.5 }) + A.garis(14, 262, 34, 262, { warna: "tinta", tebal: 5 }) + A.garis(14, 262, 34, 262, { warna: "kuning", tebal: 2.6 }) + A.teks(42, 266, "Jalan raya", { saiz: 11.5 });
    isi += A.kotak(150, 236, 20, 13, { isi: "hijauLembut", garis: "hijau", bulat: 2, putus: "4 3" }) + A.teks(178, 247, "Sawah padi", { saiz: 11.5 }) + A.kotak(154, 256, 12, 12, { isi: "merah", garis: "tinta", bulat: 1, tebal: 1 }) + A.teks(178, 266, "Rumah", { saiz: 11.5 }) + A.teks(14, 281, "SK Sekolah Kebangsaan", { saiz: 11.5 }); }
  isi += tag("tajuk", 56, 14) + tag("pemidang", 284, 192) + tag("arah", 246, 62) + tag("simbol", 222, 159) + tag("petunjuk", 278, 228);
  return { isi, lebar: 300, tinggi: ada("petunjuk") ? 292 : 212 };
}
function bumi(s){
  const c = [118, 122], L = [["1", 108, "hijauLembut", "Kerak"], ["2", 98, "kuningLembut", "Mantel"], ["3", 54, "merahLembut", "Teras"]]; let isi = "";
  L.forEach(([n, r, w]) => { isi += jw(s.nama ? null : n, A.bulatan(c[0], c[1], r, { isi: w, garis: "tinta", tebal: 1.4 })); });
  const t = [[c[0] + 73, c[1] - 73, 36], [c[0] + 64, c[1] - 6, 116], [c[0] + 22, c[1] + 24, 190]];
  L.forEach(([n,, , nama], i) => { const [x, y, ly] = t[i]; isi += A.garis(x, y, 236, ly, { warna: "tinta", tebal: 1.2 }) + A.bulatan(x, y, 2.4, { isi: "tinta", garis: "tinta" });
    isi += s.nama ? A.teks(240, ly + 4, nama, { saiz: 12, tebal: true, warna: "tinta" }) : jw(n, cap(247, ly, n)); });
  return { isi, lebar: 300, tinggi: 238 };
}
function plat(s){
  const h = 92; let isi = "";
  const j = { temu: [[20, 118, 1], [280, 182, -1]], capah: [[118, 40, 0], [182, 260, 0]] };
  s.jenis3.forEach((k, i) => { const y = i * h + 26; isi += jw(String(i + 1), cap(14, y - 8, String(i + 1)));
    if(k === "sesar"){ isi += A.laluan(`M40 ${y}L270 ${y}L250 ${y + 22}L20 ${y + 22}z`, { isi: "hijauLembut", warna: "tinta", tebal: 1.3 }) + A.laluan(`M20 ${y + 26}L250 ${y + 26}L230 ${y + 48}L0 ${y + 48}z`.replace("L0 ", "L4 "), { isi: "kuningLembut", warna: "tinta", tebal: 1.3 });
      isi += A.garis(110, y + 11, 180, y + 11, { warna: "merah", tebal: 3, panah: true }) + A.garis(170, y + 37, 100, y + 37, { warna: "merah", tebal: 3, panah: true }); }
    else { const jauh = k === "capah" ? 14 : 0;
      isi += k === "temu" ? A.laluan(`M30 ${y + 18}L128 ${y + 18}L150 ${y - 4}L150 ${y + 46}L30 ${y + 46}z`, { isi: "hijauLembut", warna: "tinta", tebal: 1.3 }) + A.laluan(`M270 ${y + 18}L172 ${y + 18}L150 ${y - 4}L150 ${y + 46}L270 ${y + 46}z`, { isi: "kuningLembut", warna: "tinta", tebal: 1.3 })
        : A.kotak(30, y + 14, 120 - jauh, 32, { isi: "hijauLembut", garis: "tinta", bulat: 0, tebal: 1.3 }) + A.kotak(150 + jauh, y + 14, 120 - jauh, 32, { isi: "kuningLembut", garis: "tinta", bulat: 0, tebal: 1.3 }) + A.laluan(`M${150 - jauh + 2} ${y + 46}L150 ${y + 14}L${150 + jauh - 2} ${y + 46}z`, { isi: "merah", warna: "merah", tebal: 1 });
      isi += k === "temu" ? A.garis(50, y + 32, 112, y + 32, { warna: "merah", tebal: 3, panah: true }) + A.garis(250, y + 32, 188, y + 32, { warna: "merah", tebal: 3, panah: true }) : A.garis(112, y + 30, 50, y + 30, { warna: "merah", tebal: 3, panah: true }) + A.garis(188, y + 30, 250, y + 30, { warna: "merah", tebal: 3, panah: true }); } });
  return { isi, lebar: 280, tinggi: s.jenis3.length * h - 8 };
}
function pola(s){
  const w = 142, h = 112; let isi = ""; const r = (x, y) => A.kotak(x - 5, y - 5, 10, 10, { isi: "merah", garis: "tinta", bulat: 1, tebal: 1 });
  s.susun.forEach((k, i) => { const x = 4 + (i % 2) * (w + 8), y = 4 + Math.floor(i / 2) * (h + 8), n = String(i + 1); let g = A.kotak(x, y, w, h, { isi: "kertas2", garis: "garis2", bulat: 8 }); const cx = x + w / 2 + 6, cy = y + h / 2 + 4;
    if(k === "berpusat"){ g += A.garis(x + 26, cy, x + w - 4, cy, { warna: "kuning", tebal: 4 }) + A.garis(cx, y + 8, cx, y + h - 6, { warna: "kuning", tebal: 4 }); for(let a = 0; a < 8; a++) g += r(cx + 20 * Math.cos(a * Math.PI / 4 + .39), cy + 20 * Math.sin(a * Math.PI / 4 + .39)); for(let a = 0; a < 8; a++) g += r(cx + 37 * Math.cos(a * Math.PI / 4 + .39), cy + 37 * Math.sin(a * Math.PI / 4 + .39)); }
    if(k === "berkelompok") [[-30, -14], [30, 20], [28, -28]].forEach(q => [[0, 0], [13, 3], [3, 14], [-11, 8], [15, 16]].forEach(o => g += r(cx + q[0] + o[0] - 2, cy + q[1] + o[1] - 4)));
    if(k === "berjajar"){ g += A.laluan(`M${x + 8} ${y + h - 12}C${x + 50} ${y + h - 30} ${x + 80} ${y + 62} ${x + w - 8} ${y + 26}`, { warna: "air", tebal: 6 }); [[30, 75], [48, 66], [66, 56], [84, 45], [102, 33], [44, 95], [64, 86], [84, 75], [103, 62], [121, 49]].forEach(q => g += r(x + q[0], y + q[1])); }
    if(k === "berselerak") [[38, 22], [80, 30], [124, 18], [22, 60], [66, 68], [112, 58], [40, 98], [88, 100], [128, 92]].forEach(q => g += r(x + q[0], y + q[1]));
    isi += jw(n, g + cap(x + 14, y + 14, n)); });
  return { isi, lebar: 300, tinggi: h * 2 + 16 };
}
function keratan(){
  let isi = A.laluan("M4 150L4 96L34 60L58 26L84 66L104 92L140 104L206 108L236 122L296 150z", { isi: "darat", warna: "pantai", tebal: 1.6 }) + A.laluan("M224 117L296 117L296 150L290 148L236 122z", { isi: "laut", warna: "air", tebal: 1.4 }) + A.laluan("M66 40C90 74 110 88 146 104S200 110 226 118", { warna: "air", tebal: 3.4 });
  isi += jw("1", cap(40, 86, "1")) + jw("2", cap(176, 128, "2")) + jw("3", A.garis(128, 96, 128, 66, { warna: "tinta", tebal: 1 }) + cap(128, 58, "3")) + jw("4", A.garis(232, 118, 232, 86, { warna: "tinta", tebal: 1 }) + cap(232, 78, "4"));
  return { isi, lebar: 300, tinggi: 156 };
}
/* Peta berskala: 1 cm pada peta = 40 unit. ruas dilukis dan dilabel dengan panjang yang DIKIRA, jadi rajah tidak boleh bercanggah dengan jawapan. */
function jarak(s){
  const cm = 40, T = {}; s.titik.forEach(t => T[t.l] = t); let isi = A.kotak(4, 4, 262, 180, { isi: "darat", garis: "tinta", bulat: 4, tebal: 1.4 });
  s.ruas.forEach(([a, b]) => { const p = T[a], q = T[b], d = Math.hypot(p.x - q.x, p.y - q.y) / cm;
    isi += A.garis(p.x, p.y, q.x, q.y, { warna: "tinta", tebal: 5 }) + A.garis(p.x, p.y, q.x, q.y, { warna: "kuning", tebal: 2.6 });
    const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, tegak = p.x === q.x, datar = p.y === q.y;
    isi += A.teks(mx + (tegak ? 10 : datar ? 0 : -12), my + (tegak ? 4 : datar ? 18 : 16), A.bulat(d) + " cm", { saiz: 12, tebal: true, warna: "tinta", tengah: datar, kanan: !tegak && !datar }); });
  s.titik.forEach(t => { isi += jw(t.l, cap(t.x, t.y, t.l)); });
  const x = 40, y = 206; for(let i = 0; i < s.bar.n; i++) isi += A.kotak(x + i * cm, y, cm, 7, { isi: i % 2 ? "kertas" : "tinta", garis: "tinta", bulat: 0, tebal: 1.2 });
  for(let i = 0; i <= s.bar.n; i++) isi += A.teks(x + i * cm, y + 22, String(i * s.bar.langkah), { saiz: 12, tengah: true, warna: "tinta" });
  isi += A.teks(x + s.bar.n * cm + 14, y + 22, "km", { saiz: 12, warna: "tinta" });
  return { isi, lebar: 270, tinggi: 234 };
}
/* Peta topografi: garisan timuran 20-25, utaraan 40-44. Tanda diletak pada koordinat sebenar (timuran, utaraan). */
function topo(s){
  const p = 50, x0 = 30, y0 = 10, X = e => x0 + (e - 20) * p, Y = n => y0 + (44 - n) * p; let isi = A.kotak(x0, y0, 5 * p, 4 * p, { isi: "darat", garis: "tinta", bulat: 0, tebal: 1.6 });
  isi += A.kotak(X(22.15), Y(41.85), p * .8, p * .7, { isi: "hijauLembut", garis: "hijau", bulat: 2, putus: "4 3" });
  [[.42, .36], [.29, .24], [.15, .12]].forEach(r => { isi += elips(X(21.5), Y(42.5), r[0] * p, r[1] * p, { warna: "merah", tebal: 1.5 }); });
  const L = t => "M" + t.map(q => A.bulat(X(q[0])) + " " + A.bulat(Y(q[1]))).join("L");
  isi += A.laluan(L([[23.4, 44], [23.2, 43], [23.4, 42], [23.7, 41], [23.5, 40]]), { warna: "air", tebal: 6 });
  const jalan = L([[20, 40.3], [22, 40.4], [25, 40.7]]); isi += A.laluan(jalan, { warna: "tinta", tebal: 5 }) + A.laluan(jalan, { warna: "kuning", tebal: 2.6 });
  for(let i = 0; i <= 5; i++) isi += A.garis(X(20 + i), Y(44), X(20 + i), Y(40), { warna: "tinta3", tebal: .8 }) + A.teks(X(20 + i), Y(40) + 17, String(20 + i), { saiz: 12, tengah: true, warna: "tinta" });
  for(let j = 0; j <= 4; j++) isi += A.garis(X(20), Y(40 + j), X(25), Y(40 + j), { warna: "tinta3", tebal: .8 }) + A.teks(x0 - 5, Y(40 + j) + 4, String(40 + j), { saiz: 12, kanan: true, warna: "tinta" });
  s.titik.forEach(t => { isi += jw(t.l, cap(X(t.e), Y(t.n), t.l)); });
  const y = 250; isi += A.garis(8, y, 26, y, { warna: "air", tebal: 5 }) + A.teks(31, y + 4, "Sungai", { saiz: 11.5 }) + A.garis(88, y, 106, y, { warna: "tinta", tebal: 5 }) + A.garis(88, y, 106, y, { warna: "kuning", tebal: 2.6 }) + A.teks(111, y + 4, "Jalan", { saiz: 11.5 }) + A.kotak(158, y - 6, 18, 12, { isi: "hijauLembut", garis: "hijau", bulat: 2, putus: "4 3" }) + A.teks(181, y + 4, "Sawah padi", { saiz: 11.5 });
  isi += elips(17, y + 20, 9, 6, { warna: "merah", tebal: 1.5 }) + A.teks(31, y + 24, "Kontur (tanah tinggi)", { saiz: 11.5 });
  return { isi, lebar: 292, tinggi: 280 };
}
/* Peredaran bumi dilihat dari atas hemisfera utara. Paksi condong ke kanan di semua kedudukan, jadi hemisfera utara condong ke arah matahari di sebelah kiri (Jun). */
function edar(s){
  const c = [150, 118]; let isi = elips(c[0], c[1], 112, 78, { warna: "tinta3", tebal: 1.4 });
  isi += A.bulatan(c[0], c[1], 24, { isi: "cap", garis: "tinta", tebal: 1.4 }) + A.teks(c[0], c[1] + 42, "Matahari", { saiz: 12, tengah: true, tebal: true, warna: "tinta" });
  [["21 Mac", 150, 40], ["21 Jun", 38, 118], ["23 September", 150, 196], ["22 Disember", 262, 118]].forEach(([nama, x, y], i) => { const l = String(i + 1);
    isi += jw(l, A.garis(x - 10, y + 25, x + 10, y - 25, { warna: "tinta", tebal: 1.8 }) + A.bulatan(x, y, 17, { isi: "laut", garis: "tinta", tebal: 1.4 }) + A.garis(x - 15.5, y - 6.5, x + 15.5, y + 6.5, { warna: "merah", tebal: 1.8 }) + A.teks(x + 15, y - 22, "U", { saiz: 11.5, tebal: true, warna: "tinta" }));
    const ly = i === 0 ? 15 : i === 2 ? 236 : 160; isi += s.nama === false ? jw(l, cap(x + (i === 0 || i === 2 ? -36 : 0), i === 0 || i === 2 ? y : 160, l)) : (i % 2 ? A.kotak(x - nama.length * 3.4, ly - 12, nama.length * 6.8, 17, { isi: "kertas", garis: "kertas", bulat: 3 }) : "") + A.teks(i === 0 ? x - 26 : x, ly, nama, { saiz: 11.5, tengah: i !== 0, kanan: i === 0, tebal: true, warna: "tinta" }); });
  isi += A.garis(238, 69, 214, 54, { warna: "merah", tebal: 2.6, panah: true });
  return { isi, lebar: 300, tinggi: 244 };
}
/* Carta pai: bahagian [{ l, nama, nilai }]; petunjuk di sebelah kanan. sudut:true memaparkan darjah pada sektor. */
function pai(s){
  const w = ["cap", "darat", "lembayungLembut", "merahLembut", "laut", "hijauLembut"], c = 78, r = 68, jum = s.bahagian.reduce((a, b) => a + b.nilai, 0); let t = 0, isi = "";
  s.bahagian.forEach((b, i) => { const a = b.nilai / jum * 2 * Math.PI, P = (q, u) => A.bulat(c + q * Math.sin(u)) + " " + A.bulat(c + 4 - q * Math.cos(u)), m = t + a / 2;
    isi += jw(b.l, A.laluan(`M${c} ${c + 4}L${P(r, t)}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${P(r, t + a)}z`, { isi: w[i], warna: "tinta", tebal: 1.2 }) + cap(c + r * .66 * Math.sin(m), c + 4 - r * .66 * Math.cos(m), b.l));
    const y = 26 + i * 27; isi += A.kotak(160, y - 10, 13, 13, { isi: w[i], garis: "tinta", bulat: 2 }) + A.teks(179, y + 1, b.l + " " + b.nama + (s.papar ? " " + b.nilai + s.papar : ""), { saiz: 11.5, warna: "tinta" }); t += a; });
  return { isi, lebar: 300, tinggi: Math.max(160, 20 + s.bahagian.length * 27) };
}
/* Graf gabungan (graf iklim): bar hujan (paksi kiri, mm) dan garisan suhu (paksi kanan, darjah C). */
function iklim(s){
  const x0 = 40, x1 = 252, a = 26, b = 160, n = s.hujan.length, W = (x1 - x0) / n, H = v => b - v / s.hMaks * (b - a), T = v => b - v / 40 * (b - a); let isi = A.teks(4, 13, "Hujan (mm)", { saiz: 11.5, warna: "tinta" }) + A.teks(296, 13, "Suhu (°C)", { saiz: 11.5, kanan: true, warna: "merah" });
  for(let g = 0; g <= 4; g++){ const y = b - g * (b - a) / 4; isi += A.garis(x0, y, x1, y, { warna: "garis", tebal: 1 }) + A.teks(x0 - 5, y + 4, String(s.hMaks / 4 * g), { saiz: 11, kanan: true, warna: "tinta2" }) + A.teks(x1 + 6, y + 4, String(g * 10), { saiz: 11, warna: "merah" }); }
  s.hujan.forEach((v, i) => { isi += A.kotak(x0 + W * i + W * .17, H(v), W * .66, b - H(v), { isi: "air", garis: "air", bulat: 1 }) + A.teks(x0 + W * (i + .5), b + 16, ["J","F","M","A","M","J","J","O","S","O","N","D"][i], { saiz: 11.5, tengah: true, warna: "tinta" }); });
  isi += A.laluan("M" + s.suhu.map((v, i) => A.bulat(x0 + W * (i + .5)) + " " + A.bulat(T(v))).join("L"), { warna: "merah", tebal: 2.4 }) + s.suhu.map((v, i) => A.bulatan(x0 + W * (i + .5), T(v), 2.6, { isi: "merah", garis: "merah" })).join("");
  return { isi, lebar: 300, tinggi: 184 };
}
/* Keratan rentas: titik [[jarak 0-10, tinggi m]], tanda [{l, x}] diletak pada permukaan. */
function rentas(s){
  const x0 = 40, x1 = 286, a = 26, b = 150, X = v => x0 + v / 10 * (x1 - x0), Y = h => b - h / s.maks * (b - a), T = s.titik; let isi = A.teks(4, 13, "Ketinggian (m)", { saiz: 11.5, warna: "tinta" });
  for(let g = 0; g <= 4; g++) isi += A.garis(x0, Y(s.maks / 4 * g), x1, Y(s.maks / 4 * g), { warna: "garis", tebal: 1 }) + A.teks(x0 - 5, Y(s.maks / 4 * g) + 4, String(s.maks / 4 * g), { saiz: 11, kanan: true, warna: "tinta2" });
  isi += A.laluan("M" + X(T[0][0]) + " " + b + "L" + T.map(t => A.bulat(X(t[0])) + " " + A.bulat(Y(t[1]))).join("L") + "L" + X(T[T.length - 1][0]) + " " + b + "z", { isi: "darat", warna: "tinta", tebal: 1.8 });
  const di = x => { for(let i = 1; i < T.length; i++) if(x <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[T.length - 1][1]; };
  (s.tanda || []).forEach(t => { isi += jw(t.l, cap(X(t.x), Y(di(t.x)) - 12, t.l)); });
  isi += (s.hujung ? A.teks(x0, b + 18, s.hujung[0], { saiz: 12, tebal: true, warna: "tinta" }) + A.teks(x1, b + 18, s.hujung[1], { saiz: 12, kanan: true, tebal: true, warna: "tinta" }) : A.teks(x0, b + 18, "A", { saiz: 12, tengah: true, tebal: true, warna: "tinta" }) + A.teks(x1, b + 18, "B", { saiz: 12, tengah: true, tebal: true, warna: "tinta" }));
  return { isi, lebar: 300, tinggi: 176 };
}
/* Piramid penduduk: baris [[kumpulan umur, % lelaki, % perempuan]] daripada tua ke muda. dua: [nama1, nama2] tidak diperlukan; satu piramid bagi satu rajah. */
function piramid(s){
  const c = 150, g = 24, m = 100 / s.maks; let y = 24, isi = A.teks(c - g - 50, 14, "Lelaki (%)", { saiz: 11.5, tengah: true, tebal: true, warna: "tinta" }) + A.teks(c + g + 50, 14, "Perempuan (%)", { saiz: 11.5, tengah: true, tebal: true, warna: "tinta" });
  s.baris.forEach(([u, l, p]) => { isi += A.kotak(c - g - l * m, y, l * m, 20, { isi: "laut", garis: "tinta", bulat: 1 }) + A.kotak(c + g, y, p * m, 20, { isi: "merahLembut", garis: "tinta", bulat: 1 }) + A.teks(c, y + 14, u, { saiz: 11.5, tengah: true, warna: "tinta" });
    isi += A.teks(c - g - l * m - 4, y + 14, String(l), { saiz: 11, kanan: true, warna: "tinta2" }) + A.teks(c + g + p * m + 4, y + 14, String(p), { saiz: 11, warna: "tinta2" }); y += 23; });
  return { isi, lebar: 300, tinggi: y + 4 };
}
/* Graf berganda: { jenis:"bar"|"garis", x:["2022",...], siri:[{nama,data},{nama,data}], maks, y:"unit" }. Garis kedua putus-putus supaya tidak bergantung pada warna. */
function ganda(s){
  const x0 = 40, x1 = 292, a = 48, b = 168, n = s.x.length, W = (x1 - x0) / n, Y = v => b - v / s.maks * (b - a), wn = ["air", s.gaya === "bar" ? "cap" : "merah"]; let isi = A.teks(4, 38, s.y, { saiz: 11.5, warna: "tinta" });
  s.siri.forEach((r, i) => { const x = 40 + i * 128; isi += (s.gaya === "bar" ? A.kotak(x, 6, 13, 13, { isi: wn[i], garis: "tinta", bulat: 2 }) : A.garis(x - 4, 12, x + 16, 12, { warna: wn[i], tebal: 2.6, putus: i ? "5 4" : null })) + A.teks(x + 20, 16, r.nama, { saiz: 11.5, warna: "tinta" }); });
  for(let g = 0; g <= 4; g++) isi += A.garis(x0, Y(s.maks / 4 * g), x1, Y(s.maks / 4 * g), { warna: "garis", tebal: 1 }) + A.teks(x0 - 5, Y(s.maks / 4 * g) + 4, String(s.maks / 4 * g), { saiz: 11, kanan: true, warna: "tinta2" });
  s.x.forEach((t, i) => { isi += A.teks(x0 + W * (i + .5), b + 17, t, { saiz: 11.5, tengah: true, warna: "tinta" }); });
  s.siri.forEach((r, k) => { if(r.data.length !== n) throw new Error("ganda: bilangan data tidak sama dengan x");
    if(s.gaya === "bar") r.data.forEach((v, i) => { isi += A.kotak(x0 + W * i + W * (k ? .51 : .15), Y(v), W * .34, b - Y(v), { isi: wn[k], garis: "tinta", bulat: 1 }); });
    else { isi += A.laluan("M" + r.data.map((v, i) => A.bulat(x0 + W * (i + .5)) + " " + A.bulat(Y(v))).join("L"), { warna: wn[k], tebal: 2.6, putus: k ? "5 4" : null }); r.data.forEach((v, i) => { const x = x0 + W * (i + .5); isi += k ? A.kotak(x - 3.5, Y(v) - 3.5, 7, 7, { isi: "merah", garis: "merah", bulat: 0 }) : A.bulatan(x, Y(v), 3.8, { isi: "air", garis: "air" }); }); } });
  isi += A.garis(x0, b, x1, b, { warna: "tinta", tebal: 1.4 });
  return { isi, lebar: 300, tinggi: 194 };
}
/* Lakaran foto. panel: tiga jenis foto bersebelahan (1 aras bumi, 2 udara condong, 3 satelit). adegan: satu pandangan tegak dengan tanda. */
function foto(s){
  const g = (x, y, w, h, i) => A.kotak(x, y, w, h, { isi: i, garis: i, bulat: 0 });
  if(s.gaya === "panel"){
    const w = 92, h = 88, y = 8; let isi = ""; const X = i => 4 + i * 100;
    let x = X(0); isi += jw("1", g(x, y, w, h, "laut") + A.laluan(`M${x} ${y + 58}L${x + 26} ${y + 26}L${x + 50} ${y + 50}L${x + 68} ${y + 34}L${x + w} ${y + 58}z`, { isi: "hijau", warna: "hijau", tebal: 1 }) + g(x, y + 57, w, h - 57, "darat") + A.kotak(x + 30, y + 46, 34, 26, { isi: "kertas", garis: "tinta", bulat: 1 }) + A.laluan(`M${x + 25} ${y + 47}L${x + 47} ${y + 30}L${x + 69} ${y + 47}z`, { isi: "merahLembut", warna: "tinta", tebal: 1.4 }) + A.kotak(x + 43, y + 58, 8, 14, { isi: "kuningLembut", garis: "tinta", bulat: 0 }));
    x = X(1); isi += jw("2", g(x, y, w, h, "laut") + g(x, y + 16, w, h - 16, "darat") + A.laluan(`M${x + 52} ${y + 16}C${x + 40} ${y + 36} ${x + 78} ${y + 48} ${x + 56} ${y + h}L${x + 78} ${y + h}C${x + 92} ${y + 50} ${x + 50} ${y + 36} ${x + 56} ${y + 16}z`, { isi: "air", warna: "air", tebal: 1 }) + [[8, 28, 9], [24, 32, 10], [10, 48, 14], [31, 55, 15], [10, 68, 16]].map(([a, b, k]) => A.laluan(`M${x + a} ${y + b}l${k * .3} ${-k * .4}h${k}l${-k * .3} ${k * .4}z`, { isi: "merahLembut", warna: "tinta", tebal: 1 }) + A.kotak(x + a, y + b, k, k * .5, { isi: "kertas", garis: "tinta", bulat: 0 })).join(""));
    x = X(2); isi += jw("3", g(x, y, w, h, "darat") + g(x, y, 34, 30, "hijau") + A.laluan(`M${x + 36} ${y}C${x + 60} ${y + 24} ${x + 16} ${y + 46} ${x + 44} ${y + h}`, { warna: "air", tebal: 5 }) + [0, 1, 2].map(i => [0, 1, 2].map(j => A.kotak(x + 58 + i * 10, y + 8 + j * 10, 6, 6, { isi: "tinta2", garis: "tinta2", bulat: 0 })).join("")).join("") + [0, 1].map(i => [0, 1].map(j => A.kotak(x + 56 + i * 16, y + 50 + j * 16, 15, 15, { isi: "kuningLembut", garis: "tinta2", bulat: 0 })).join("")).join(""));
    [0, 1, 2].forEach(i => { isi += A.kotak(X(i), y, w, h, { garis: "tinta", bulat: 0 }) + cap(X(i) + w / 2, y + h + 14, String(i + 1)); });
    return { isi, lebar: 300, tinggi: 124 };
  }
  let isi = g(0, 0, 300, 190, "darat") + A.laluan("M0 0H112C104 30 84 44 60 52C36 60 20 78 0 82z", { isi: "hijau", warna: "hijau", tebal: 1 }) + A.laluan("M232 0C246 40 226 80 240 118C248 146 236 170 244 190H300V0z", { isi: "laut", warna: "air", tebal: 1.5 }) + A.laluan("M0 126C40 100 70 142 116 120C158 100 184 134 238 116", { warna: "air", tebal: 7 }) + A.garis(150, 0, 150, 190, { warna: "tinta", tebal: 2.4 });
  for(let i = 0; i < 5; i++) for(let j = 0; j < 4; j++) if(!(i === 2 && j > 0 && j < 3)) isi += A.kotak(162 + i * 13, 26 + j * 15, 8, 9, { isi: "tinta2", garis: "tinta2", bulat: 0 });
  for(let i = 0; i < 4; i++) for(let j = 0; j < 2; j++) isi += A.kotak(18 + i * 28, 142 + j * 21, 27, 20, { isi: "kuningLembut", garis: "tinta2", bulat: 0 });
  [["1", 42, 28], ["2", 78, 129], ["3", 192, 53], ["4", 74, 163], ["5", 272, 96]].forEach(([l, x, y]) => { isi += jw(l, cap(x, y, l)); });
  return { isi, lebar: 300, tinggi: 190 };
}
const MOD = { ganda, foto, rentas, piramid, pai, iklim, topo, edar, jarak, peta, kompas, grid, denah, lakar, bumi, plat, pola, keratan };
function lukis(s){ if(!MOD[s.mod]) throw new Error("mod geo tidak dikenali: " + s.mod); const h = MOD[s.mod](s); return A.figura({ lebar: h.lebar, tinggi: h.tinggi, isi: h.isi, alt: s.alt, kapsyen: s.kapsyen }).replace("<figure class=\"figure\"", s.mod === "peta" ? '<figure class="figure peta"' : '<figure class="figure"'); }
module.exports = { lukis, pusat, PETA };
