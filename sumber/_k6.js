/* Pembantu bab KSSM (Tingkatan 2 hingga 5, enam Tahap Penguasaan). Jawapan betul ditulis pada indeks 0; bina.js mengagihkannya.
   SPI disalin daripada DSKP KSSM Geografi (BPK): t2, t3 dan t4-5. */
const { P, B, S, N, X, H, T } = require("./_kp");
const G = (mod, o, kapsyen, alt) => Object.assign({ jenis:"geo", mod, kapsyen:String(kapsyen).replace(/(\d) (?=\d{3})/g, "$1\u00a0"), alt }, o);
const U = (tajuk, a, b, c, d, e, f) => ({
  1:`{n} dapat ${a}. Langkah seterusnya ialah menerangkannya dengan ayat sendiri.`,
  2:`{n} dapat ${b}. Perlu lebih latihan menggunakan pengetahuan ini dalam situasi sebenar.`,
  3:`{n} dapat ${c}. Galakkan membandingkan dan mencari hubung kait maklumat.`,
  4:`{n} dapat ${d}. Seterusnya latih membuat penilaian dengan alasan yang kukuh.`,
  5:`{n} dapat ${e}. Sudah bersedia mencadangkan idea sendiri.`,
  6:`{n} dapat ${f}. Pencapaian cemerlang bagi tajuk ini.`,
  tiada:`{n} belum menunjukkan bukti penguasaan yang mencukupi bagi tajuk ${tajuk}. Cadangan: ulang hentian pertama dengan bimbingan guru atau rakan.` });
module.exports = { P, B, S, N, X, H, T, G, U };
