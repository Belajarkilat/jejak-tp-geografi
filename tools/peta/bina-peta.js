/* Menjana tools/lukis/peta-data.js daripada data Natural Earth (domain awam).
   Guna: node tools/peta/bina-peta.js <folder geojson>. Hanya perlu dijalankan semula jika skala bertukar. */
const fs = require("fs"), path = require("path");
const D = process.argv[2], baca = f => JSON.parse(fs.readFileSync(path.join(D, f), "utf8"));
const poli = g => g.type === "Polygon" ? [g.coordinates] : g.coordinates;
const R = n => Math.round(n * 10) / 10;
/* Potong poligon pada satah separuh (Sutherland-Hodgman): simpan titik dengan f(p) >= 0. */
function potong(cincin, f){
  const o = [];
  cincin.forEach((b, i) => { const a = cincin[(i + cincin.length - 1) % cincin.length], fa = f(a), fb = f(b);
    if((fa >= 0) !== (fb >= 0)){ const t = fa / (fa - fb); o.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
    if(fb >= 0) o.push(b); });
  return o;
}
const luas = c => { let s = 0; for(let i = 0; i < c.length; i++){ const a = c[i], b = c[(i + 1) % c.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
/* Douglas-Peucker */
function ringkas(c, e){
  if(c.length < 4) return c;
  const jarak = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy; const t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
  const dp = (i, j) => { let m = 0, k = -1; for(let q = i + 1; q < j; q++){ const d = jarak(c[q], c[i], c[j]); if(d > m){ m = d; k = q; } } return m > e ? dp(i, k).slice(0, -1).concat(dp(k, j)) : [c[i], c[j]]; };
  const jauh = c.reduce((m, p, i) => Math.hypot(p[0] - c[0][0], p[1] - c[0][1]) > Math.hypot(c[m][0] - c[0][0], c[m][1] - c[0][1]) ? i : m, 0);
  if(!jauh) return c;
  return dp(0, jauh).slice(0, -1).concat(dp(jauh, c.length - 1));
}
function unjur(k){ const s = k.lebar / (k.b[2] - k.b[0]); return { s, t: R((k.b[3] - k.b[1]) * s), f: p => [(p[0] - k.b[0]) * s, (k.b[3] - p[1]) * s] }; }
function laluan(geoms, k, u, e, min){
  let d = "";
  geoms.forEach(g => poli(g).forEach(pg => { let c = pg[0];
    [p => p[0] - k.b[0], p => k.b[2] - p[0], p => p[1] - k.b[1], p => k.b[3] - p[1]].concat(k.tambah || []).forEach(f => { if(c.length) c = potong(c, f); });
    if(c.length < 3) return; c = c.map(u.f); if(luas(c) < min) return; c = ringkas(c, e); if(c.length < 3) return;
    d += "M" + c.map(p => R(p[0]) + " " + R(p[1])).join("L") + "z"; }));
  return d;
}
const KEY = { "Pulau Pinang":"Pulau Pinang" };
const my = baca("my-ne.geojson").features, d50 = baca("dunia50.geojson").features, d110 = baca("dunia.geojson").features;
const out = {};
function negara(nama, b, lebar, pilih, latar, e){
  const k = { b, lebar }, u = unjur(k), w = {};
  my.filter(f => pilih(f.properties.name)).forEach(f => w[KEY[f.properties.name] || f.properties.name] = laluan([f.geometry], k, u, e, 0.6));
  const jiran = latar ? laluan(d50.filter(f => latar.includes(f.properties.ADM0_A3)).map(f => f.geometry), k, u, e, 2) : "";
  out[nama] = { b, lebar, tinggi: u.t, wilayah: w, jiran };
}
const TIMUR = ["Sabah", "Sarawak", "Labuan"];
negara("semenanjung", [99.45, 1.05, 104.75, 7.0], 290, n => !TIMUR.includes(n), ["THA", "IDN", "SGP"], 0.5);
negara("timur", [109.3, 0.6, 119.6, 7.6], 290, n => TIMUR.includes(n), ["IDN", "BRN", "PHL"], 0.45);
negara("perairan", [94.5, -3.5, 122.5, 13], 296, () => true, ["THA", "IDN", "SGP", "BRN", "PHL", "VNM", "KHM", "LAO", "MMR"], 0.4);
{ const k = { b:[-180, -90, 180, 84], lebar: 300 }, u = unjur(k), w = {};
  const C = { Asia:"Asia", Africa:"Afrika", "North America":"Amerika Utara", "South America":"Amerika Selatan", Europe:"Eropah", Oceania:"Australia", Antarctica:"Antartika" };
  Object.keys(C).forEach(c => { const gs = d110.filter(f => f.properties.CONTINENT === c && f.properties.ADM0_A3 !== "RUS").map(f => f.geometry); w[C[c]] = laluan(gs, k, u, 0.35, 0.5); });
  /* Rusia merentas dua benua: dibahagi di Banjaran Ural (lebih kurang 60 T). */
  const rus = d110.filter(f => f.properties.ADM0_A3 === "RUS").map(f => f.geometry);
  w.Eropah += laluan(rus, Object.assign({}, k, { tambah:[p => 60 - p[0], p => p[0] + 0.01] }), u, 0.35, 0.5);
  w.Asia += laluan(rus, Object.assign({}, k, { tambah:[p => p[0] - 60] }), u, 0.35, 0.5) + laluan(rus, Object.assign({}, k, { tambah:[p => -p[0]] , b:k.b }), u, 0.35, 0.5).replace(/^(.*)$/, (m) => m);
  out.dunia = { b:k.b, lebar:300, tinggi:u.t, wilayah:w, jiran:"" }; }
/* Bahagian Eropah Rusia turut tertangkap oleh separuh barat (-180..0)? Kaliningrad dan seumpamanya kekal di Eropah. */
const f = path.join(__dirname, "..", "lukis", "peta-data.js");
fs.writeFileSync(f, "/* DIJANA oleh tools/peta/bina-peta.js. Sumber: Natural Earth (domain awam). Jangan sunting. */\nmodule.exports = " + JSON.stringify(out) + ";\n");
Object.keys(out).forEach(k => console.log(k, out[k].lebar, out[k].tinggi, Object.keys(out[k].wilayah).map(n => n + ":" + out[k].wilayah[n].length).join(" "), "jiran", out[k].jiran.length));
