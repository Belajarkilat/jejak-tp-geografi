/* Bank soalan — Geografi Ting. 4 · 1.1 Arah dan Kedudukan.
   DIJANA. Jangan sunting fail ini terus; sunting sumber/g4b1.js
   kemudian jalankan: node bina.js g4b1

   Standard Prestasi disalin kata demi kata daripada DSKP KSSM Geografi
   Tingkatan 4, Bahagian Pembangunan Kurikulum.
*/
window.BANK = window.BANK || {};
window.BANK["g4b1"] =
{
 "id": "g4b1",
 "tingkatan": 4,
 "kod": "1.1 Arah dan Kedudukan dalam Peta Topografi",
 "tajuk": "Operasi Koordinat",
 "subtajuk": "Geografi Ting. 4 · 1.1 Arah dan Kedudukan",
 "spi": [
  "Menyatakan arah sesuatu lokasi berdasarkan peta topografi.",
  "Menerangkan rujukan grid 4 angka dan 6 angka berdasarkan peta topografi.",
  "Menggunakan rujukan grid 4 angka dan 6 angka bagi menentukan sesuatu lokasi dan objek dalam peta topografi.",
  "Menganalisis arah dan kedudukan sesuatu lokasi dan objek dalam peta topografi.",
  "Memilih arah dan kedudukan sesuatu lokasi untuk menentukan bearing grid dalam peta topografi.",
  "Menjana idea menggunakan arah dan kedudukan dalam menyelesaikan masalah kehidupan seharian."
 ],
 "kko": [
  "Mengingat",
  "Memahami",
  "Mengaplikasi",
  "Menganalisis",
  "Menilai",
  "Mereka cipta"
 ],
 "ulasan": {
  "1": "{n} dapat menyatakan arah lokasi dalam peta topografi. Langkah seterusnya ialah menerangkannya dengan ayat sendiri.",
  "2": "{n} dapat menerangkan rujukan grid 4 angka dan 6 angka. Perlu lebih latihan menggunakan pengetahuan ini dalam situasi sebenar.",
  "3": "{n} dapat menggunakan rujukan grid untuk menentukan lokasi. Galakkan membandingkan dan mencari hubung kait maklumat.",
  "4": "{n} dapat menganalisis arah dan kedudukan lokasi. Seterusnya latih membuat penilaian dengan alasan yang kukuh.",
  "5": "{n} dapat memilih arah dan kedudukan untuk menentukan bearing grid. Sudah bersedia mencadangkan idea sendiri.",
  "6": "{n} dapat menjana idea menggunakan arah dan kedudukan dalam kehidupan. Pencapaian cemerlang bagi tajuk ini.",
  "tiada": "{n} belum menunjukkan bukti penguasaan yang mencukupi bagi tajuk Arah dan Kedudukan dalam Peta Topografi. Cadangan: ulang hentian pertama dengan bimbingan guru atau rakan."
 },
 "lampiran": {
  "topo": "<figure class=\"figure\"><svg viewBox=\"0 0 292 280\" role=\"img\" aria-label=\"Peta topografi garisan timuran 20 hingga 25 dan utaraan 40 hingga 44. P di puncak bukit 215425, Q di 245425, R di 215408 dan S di 245405\"><rect x=\"30\" y=\"10\" width=\"250\" height=\"200\" rx=\"0\" fill=\"var(--geo-darat)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"></rect><rect x=\"137.5\" y=\"117.5\" width=\"40\" height=\"35\" rx=\"2\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"></rect><path d=\"M84 85A21 18 0 1 0 126 85A21 18 0 1 0 84 85z\" fill=\"none\" stroke=\"var(--arteri)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"></path><path d=\"M90.5 85A14.5 12 0 1 0 119.5 85A14.5 12 0 1 0 90.5 85z\" fill=\"none\" stroke=\"var(--arteri)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"></path><path d=\"M97.5 85A7.5 6 0 1 0 112.5 85A7.5 6 0 1 0 97.5 85z\" fill=\"none\" stroke=\"var(--arteri)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"></path><path d=\"M200 10L190 60L200 110L215 160L205 210\" fill=\"none\" stroke=\"var(--geo-air)\" stroke-width=\"6\" stroke-linejoin=\"round\"></path><path d=\"M30 195L130 190L280 175\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"5\" stroke-linejoin=\"round\"></path><path d=\"M30 195L130 190L280 175\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2.6\" stroke-linejoin=\"round\"></path><line x1=\"30\" y1=\"10\" x2=\"30\" y2=\"210\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"30\" y=\"227\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">20</text><line x1=\"80\" y1=\"10\" x2=\"80\" y2=\"210\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"80\" y=\"227\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">21</text><line x1=\"130\" y1=\"10\" x2=\"130\" y2=\"210\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"130\" y=\"227\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">22</text><line x1=\"180\" y1=\"10\" x2=\"180\" y2=\"210\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"180\" y=\"227\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">23</text><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"210\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"230\" y=\"227\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">24</text><line x1=\"280\" y1=\"10\" x2=\"280\" y2=\"210\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"280\" y=\"227\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">25</text><line x1=\"30\" y1=\"210\" x2=\"280\" y2=\"210\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"25\" y=\"214\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"end\">40</text><line x1=\"30\" y1=\"160\" x2=\"280\" y2=\"160\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"25\" y=\"164\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"end\">41</text><line x1=\"30\" y1=\"110\" x2=\"280\" y2=\"110\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"25\" y=\"114\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"end\">42</text><line x1=\"30\" y1=\"60\" x2=\"280\" y2=\"60\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"25\" y=\"64\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"end\">43</text><line x1=\"30\" y1=\"10\" x2=\"280\" y2=\"10\" stroke=\"var(--ink3)\" stroke-width=\"0.8\"></line><text x=\"25\" y=\"14\" font-family=\"DM Mono,monospace\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"end\">44</text><g data-jawab=\"P\"><circle cx=\"105\" cy=\"85\" r=\"9.5\" fill=\"var(--geo-cap-isi)\" stroke=\"var(--geo-cap)\" stroke-width=\"1.2\"></circle><text x=\"105\" y=\"89\" font-family=\"DM Mono,monospace\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--geo-cap)\">P</text></g><g data-jawab=\"Q\"><circle cx=\"255\" cy=\"85\" r=\"9.5\" fill=\"var(--geo-cap-isi)\" stroke=\"var(--geo-cap)\" stroke-width=\"1.2\"></circle><text x=\"255\" y=\"89\" font-family=\"DM Mono,monospace\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--geo-cap)\">Q</text></g><g data-jawab=\"R\"><circle cx=\"105\" cy=\"170\" r=\"9.5\" fill=\"var(--geo-cap-isi)\" stroke=\"var(--geo-cap)\" stroke-width=\"1.2\"></circle><text x=\"105\" y=\"174\" font-family=\"DM Mono,monospace\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--geo-cap)\">R</text></g><g data-jawab=\"S\"><circle cx=\"255\" cy=\"185\" r=\"9.5\" fill=\"var(--geo-cap-isi)\" stroke=\"var(--geo-cap)\" stroke-width=\"1.2\"></circle><text x=\"255\" y=\"189\" font-family=\"DM Mono,monospace\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\" fill=\"var(--geo-cap)\">S</text></g><line x1=\"8\" y1=\"250\" x2=\"26\" y2=\"250\" stroke=\"var(--geo-air)\" stroke-width=\"5\"></line><text x=\"31\" y=\"254\" font-family=\"DM Mono,monospace\" font-size=\"11.5\" fill=\"var(--ink2)\">Sungai</text><line x1=\"88\" y1=\"250\" x2=\"106\" y2=\"250\" stroke=\"var(--ink)\" stroke-width=\"5\"></line><line x1=\"88\" y1=\"250\" x2=\"106\" y2=\"250\" stroke=\"var(--amber)\" stroke-width=\"2.6\"></line><text x=\"111\" y=\"254\" font-family=\"DM Mono,monospace\" font-size=\"11.5\" fill=\"var(--ink2)\">Jalan</text><rect x=\"158\" y=\"244\" width=\"18\" height=\"12\" rx=\"2\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"></rect><text x=\"181\" y=\"254\" font-family=\"DM Mono,monospace\" font-size=\"11.5\" fill=\"var(--ink2)\">Sawah padi</text><path d=\"M8 270A9 6 0 1 0 26 270A9 6 0 1 0 8 270z\" fill=\"none\" stroke=\"var(--arteri)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"></path><text x=\"31\" y=\"274\" font-family=\"DM Mono,monospace\" font-size=\"11.5\" fill=\"var(--ink2)\">Kontur (tanah tinggi)</text></svg><figcaption>Rajah 1 · Sebahagian peta topografi (contoh latihan)</figcaption></figure>"
 },
 "aras": [
  {
   "n": 1,
   "tempat": "Markas Kompas",
   "sk": "1.1.1 dan 1.1.2 Arah mata angin",
   "lampiran": "topo",
   "kadNama": "Lapan Arah",
   "kadEm": "🧭",
   "kadFakta": "Setiap arah mata angin utama berbeza sebanyak 45°.",
   "bosKadNama": "Utara Grid",
   "bosKadEm": "⬆️",
   "bosKadFakta": "Utara peta topografi biasanya berada di bahagian atas.",
   "soalan": [
    {
     "j": "pilih",
     "t": "Arah yang bertentangan dengan Barat Laut ialah:",
     "p": [
      "Tenggara",
      "Timur Laut",
      "Barat Daya",
      "Selatan"
     ],
     "b": 0,
     "u": "Kedua-dua arah berbeza 180°."
    },
    {
     "j": "pilih",
     "t": "Arah pada bearing 90° ialah:",
     "p": [
      "Utara",
      "Timur",
      "Selatan",
      "Barat"
     ],
     "b": 1,
     "u": "Timur terletak 90° ikut arah jam dari utara."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, Q terletak di sebelah manakah dari P?",
     "p": [
      "Barat",
      "Utara",
      "Timur",
      "Selatan"
     ],
     "b": 2,
     "u": "Q berada pada utaraan yang sama dan lebih ke kanan."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, R terletak di sebelah manakah dari P?",
     "p": [
      "Utara",
      "Timur",
      "Barat",
      "Selatan"
     ],
     "b": 3,
     "u": "R berada pada timuran yang sama dan lebih ke bawah."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, S terletak di sebelah manakah dari P?",
     "p": [
      "Tenggara",
      "Timur Laut",
      "Barat Laut",
      "Barat Daya"
     ],
     "b": 0,
     "u": "S berada ke kanan dan ke bawah dari P."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, P terletak di sebelah manakah dari S?",
     "p": [
      "Tenggara",
      "Barat Laut",
      "Timur Laut",
      "Barat Daya"
     ],
     "b": 1,
     "u": "P berada ke kiri dan ke atas dari S."
    },
    {
     "j": "pilih",
     "t": "Bearing bagi arah Barat Daya ialah:",
     "p": [
      "135°",
      "270°",
      "225°",
      "315°"
     ],
     "b": 2,
     "u": "Selatan 180° ditambah 45° ialah 225°."
    },
    {
     "j": "banyak",
     "t": "Pilih DUA padanan arah dan bearing yang betul.",
     "p": [
      "Timur Laut: 45°",
      "Barat: 270°",
      "Tenggara: 225°",
      "Selatan: 90°"
     ],
     "b": [
      0,
      1
     ],
     "u": "Tenggara ialah 135° dan Selatan ialah 180°."
    }
   ],
   "bos": {
    "j": "banyak",
    "t": "Pilih SEMUA arah mata angin utama yang betul.",
    "p": [
     "Timur Laut",
     "Barat Daya",
     "Tenggara",
     "Utara Timur",
     "Selatan Barat"
    ],
    "b": [
     0,
     1,
     2
    ],
    "u": "Nama arah hendaklah ditulis mengikut istilah yang betul."
   }
  },
  {
   "n": 2,
   "tempat": "Bilik Grid",
   "sk": "1.1.3 Rujukan grid",
   "lampiran": "topo",
   "kadNama": "Timuran Dahulu",
   "kadEm": "🔢",
   "kadFakta": "Baca garisan timuran dahulu, kemudian garisan utaraan.",
   "bosKadNama": "Lebih Tepat",
   "bosKadEm": "📍",
   "bosKadFakta": "Rujukan 6 angka menunjukkan titik, manakala 4 angka menunjukkan satu petak.",
   "soalan": [
    {
     "j": "pilih",
     "t": "Garisan menegak dalam peta topografi yang nilainya bertambah ke timur ialah:",
     "p": [
      "utaraan",
      "kontur",
      "sempadan",
      "timuran"
     ],
     "b": 3,
     "u": "Nombor garisan timuran bertambah dari kiri ke kanan."
    },
    {
     "j": "pilih",
     "t": "Garisan mendatar yang nilainya bertambah ke utara ialah:",
     "p": [
      "utaraan",
      "timuran",
      "bearing",
      "skala"
     ],
     "b": 0,
     "u": "Nombor garisan utaraan bertambah dari bawah ke atas."
    },
    {
     "j": "pilih",
     "t": "Rujukan grid 4 angka menunjukkan:",
     "p": [
      "satu titik yang tepat",
      "satu petak grid",
      "ketinggian bukit",
      "jarak dua tempat"
     ],
     "b": 1,
     "u": "Rujukan ini merujuk seluruh petak grid."
    },
    {
     "j": "pilih",
     "t": "Dalam rujukan 215425, angka 5 yang pertama menunjukkan:",
     "p": [
      "ketinggian lima meter",
      "jarak lima kilometer",
      "persepuluhan timuran",
      "nombor petak kelima"
     ],
     "b": 2,
     "u": "215 bermaksud lima persepuluh selepas garisan timuran 21."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, petak 4 angka yang mengandungi P ialah:",
     "p": [
      "4221",
      "2242",
      "2143",
      "2142"
     ],
     "b": 3,
     "u": "P berada antara timuran 21–22 dan utaraan 42–43."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, petak 4 angka yang mengandungi Q ialah:",
     "p": [
      "2442",
      "4224",
      "2542",
      "2342"
     ],
     "b": 0,
     "u": "Q berada antara timuran 24–25 dan utaraan 42–43."
    },
    {
     "j": "pilih",
     "t": "Mengapakah penyelamat menggunakan rujukan 6 angka?",
     "p": [
      "Peta menjadi lebih ringan",
      "Lokasi lebih tepat",
      "Skala tidak lagi diperlukan",
      "Arah utara boleh diabaikan"
     ],
     "b": 1,
     "u": "Pada grid 1 km, setiap persepuluh petak mewakili 100 meter."
    },
    {
     "j": "banyak",
     "t": "Berdasarkan Rajah 1, pilih DUA titik yang berada di petak timuran 24.",
     "p": [
      "Q",
      "S",
      "P",
      "R"
     ],
     "b": [
      0,
      1
     ],
     "u": "Kedua-duanya terletak di antara garisan 24 dan 25."
    }
   ],
   "bos": {
    "j": "banyak",
    "t": "Pilih SEMUA langkah betul membaca rujukan 6 angka.",
    "p": [
     "Baca timuran dahulu",
     "Anggar persepuluhan",
     "Baca utaraan kemudian",
     "Baca kontur dahulu",
     "Tambah kedua-dua nombor"
    ],
    "b": [
     0,
     1,
     2
    ],
    "u": "Rujukan grid ditulis tanpa ditambah atau diterbalikkan."
   }
  },
  {
   "n": 3,
   "tempat": "Misi Cari Objek",
   "sk": "1.1.3 Menggunakan rujukan grid",
   "lampiran": "topo",
   "kadNama": "Bahagi Sepuluh",
   "kadEm": "🎯",
   "kadFakta": "Bayangkan setiap sisi petak dibahagikan kepada sepuluh bahagian.",
   "bosKadNama": "Bahasa Penyelamat",
   "bosKadEm": "🚁",
   "bosKadFakta": "Koordinat yang tepat memendekkan masa mencari.",
   "soalan": [
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, rujukan grid 6 angka bagi P ialah:",
     "p": [
      "425215",
      "210420",
      "215425",
      "225415"
     ],
     "b": 2,
     "u": "Timuran 21.5 dan utaraan 42.5."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, rujukan grid 6 angka bagi Q ialah:",
     "p": [
      "425245",
      "240420",
      "235425",
      "245425"
     ],
     "b": 3,
     "u": "Timuran 24.5 dan utaraan 42.5."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, rujukan grid 6 angka bagi S ialah:",
     "p": [
      "245405",
      "405245",
      "245450",
      "240400"
     ],
     "b": 0,
     "u": "Timuran 24.5 dan utaraan 40.5."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, rujukan grid 6 angka bagi R ialah:",
     "p": [
      "408215",
      "215408",
      "215480",
      "218405"
     ],
     "b": 1,
     "u": "Timuran 21.5 dan utaraan 40.8."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, kontur bukit terdapat di petak:",
     "p": [
      "2241",
      "2440",
      "2142",
      "2341"
     ],
     "b": 2,
     "u": "Bukit terletak di sekitar titik P."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, titik pada rujukan 215425 ialah:",
     "p": [
      "Q",
      "R",
      "S",
      "P"
     ],
     "b": 3,
     "u": "Rujukan itu tepat pada titik P."
    },
    {
     "j": "nombor",
     "t": "Pada grid 1 km, berapakah meter yang diwakili oleh satu persepuluh petak?",
     "b": 100,
     "tol": 0.001000000001,
     "suf": "m",
     "u": "1 000 m ÷ 10 = 100 m."
    },
    {
     "j": "banyak",
     "t": "Berdasarkan Rajah 1, pilih DUA titik yang mempunyai timuran 21.5.",
     "p": [
      "P",
      "R",
      "Q",
      "S"
     ],
     "b": [
      0,
      1
     ],
     "u": "Rujukan P dan R bermula dengan 215."
    }
   ],
   "bos": {
    "j": "banyak",
    "t": "Pilih SEMUA rujukan 6 angka yang berada dalam petak 2241.",
    "p": [
     "223415",
     "228412",
     "225418",
     "415223",
     "235415"
    ],
    "b": [
     0,
     1,
     2
    ],
    "u": "Tiga angka pertama mesti antara 220 dan 229, dan tiga angka terakhir antara 410 dan 419."
   }
  },
  {
   "n": 4,
   "tempat": "Pusat Analisis Lokasi",
   "sk": "1.1.2 hingga 1.1.4 Menganalisis kedudukan",
   "lampiran": "topo",
   "kadNama": "Ukur Ikut Jam",
   "kadEm": "📐",
   "kadFakta": "Bearing diukur ikut arah jam dari garisan utara grid.",
   "bosKadNama": "Bearing Balik",
   "bosKadEm": "↔️",
   "bosKadFakta": "Bearing balik berbeza 180° daripada bearing asal.",
   "soalan": [
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, bearing grid Q dari P ialah:",
     "p": [
      "90°",
      "0°",
      "180°",
      "270°"
     ],
     "b": 0,
     "u": "Q berada tepat di timur P."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, bearing grid R dari P ialah:",
     "p": [
      "0°",
      "180°",
      "90°",
      "270°"
     ],
     "b": 1,
     "u": "R berada tepat di selatan P."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, bearing grid P dari Q ialah:",
     "p": [
      "0°",
      "90°",
      "270°",
      "180°"
     ],
     "b": 2,
     "u": "P berada tepat di barat Q."
    },
    {
     "j": "nombor",
     "t": "Bearing Y dari X ialah 60°. Berapakah bearing X dari Y?",
     "b": 240,
     "tol": 0.001000000001,
     "suf": "°",
     "u": "60° + 180° = 240°."
    },
    {
     "j": "nombor",
     "t": "Bearing B dari A ialah 310°. Berapakah bearing A dari B?",
     "b": 130,
     "tol": 0.001000000001,
     "suf": "°",
     "u": "310° − 180° = 130°."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, bearing S dari P berada antara:",
     "p": [
      "0° dan 90°",
      "180° dan 270°",
      "270° dan 360°",
      "90° dan 180°"
     ],
     "b": 3,
     "u": "S terletak di tenggara P."
    },
    {
     "j": "nombor",
     "t": "Pada grid 1 km, berapakah jarak mendatar dari rujukan 215425 ke 245425?",
     "b": 3,
     "tol": 0.001000000001,
     "suf": "km",
     "u": "24.5 − 21.5 = 3 petak = 3 km."
    },
    {
     "j": "banyak",
     "t": "Berdasarkan Rajah 1, pilih DUA pernyataan yang betul.",
     "p": [
      "Q di utara S",
      "P di barat Q",
      "R di utara P",
      "S di barat R"
     ],
     "b": [
      0,
      1
     ],
     "u": "Q dan S mempunyai timuran yang sama. P dan Q mempunyai utaraan yang sama."
    }
   ],
   "bos": {
    "j": "banyak",
    "t": "Pilih SEMUA langkah betul mengukur bearing grid.",
    "p": [
     "Lukis garisan antara dua titik",
     "Lukis garisan utara di titik asal",
     "Ukur ikut arah jam",
     "Ukur dari garisan selatan",
     "Letak protraktor di titik sasaran"
    ],
    "b": [
     0,
     1,
     2
    ],
    "u": "Pusat protraktor diletak pada titik asal, iaitu tempat selepas perkataan \"dari\"."
   }
  },
  {
   "n": 5,
   "tempat": "Bilik Kawalan Laluan",
   "sk": "1.1.4 Memilih arah untuk bearing",
   "lampiran": "topo",
   "kadNama": "GPS Boleh Gagal",
   "kadEm": "🛰️",
   "kadFakta": "Peta dan kompas menjadi sandaran apabila bateri atau isyarat hilang.",
   "bosKadNama": "Titik Asal Penting",
   "bosKadEm": "⚠️",
   "bosKadFakta": "Bearing B dari A tidak sama dengan bearing A dari B.",
   "soalan": [
    {
     "j": "pilih",
     "t": "Murid mengukur bearing Q dari P dengan meletakkan protraktor di Q. Penilaian yang tepat ialah:",
     "p": [
      "titik asalnya salah",
      "skalanya terlalu besar",
      "rujukan grid tidak diperlukan",
      "bearing mesti melebihi 360°"
     ],
     "b": 0,
     "u": "Titik asal ialah P kerana soalan menyebut \"dari P\"."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, pasukan di P mahu ke S. Bearing manakah paling munasabah?",
     "p": [
      "34°",
      "124°",
      "214°",
      "304°"
     ],
     "b": 1,
     "u": "S di tenggara P: 3 km ke timur dan 2 km ke selatan, kira-kira 124°."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, bearing pulang dari S ke P ialah kira-kira:",
     "p": [
      "34°",
      "124°",
      "304°",
      "214°"
     ],
     "b": 2,
     "u": "124° + 180° = 304°."
    },
    {
     "j": "pilih",
     "t": "Rujukan 4 angka dihantar kepada helikopter untuk mencari seorang pendaki. Kelemahan terbesar ialah:",
     "p": [
      "pendaki pasti berada di laut",
      "helikopter tidak boleh membaca angka",
      "petak tidak mempunyai arah",
      "kawasan carian terlalu luas"
     ],
     "b": 3,
     "u": "Satu petak 1 km persegi masih luas untuk dicari."
    },
    {
     "j": "pilih",
     "t": "Berdasarkan Rajah 1, dua laluan dicadangkan dari P ke Q. Risiko utama laluan terus ke timur ialah:",
     "p": [
      "perlu menyeberangi sungai",
      "terpaksa melalui laut",
      "tiada garisan utaraan",
      "Q berada di belakang P"
     ],
     "b": 0,
     "u": "Sungai mengalir di antara P dan Q."
    },
    {
     "j": "pilih",
     "t": "Dua pasukan memberi rujukan 215425 dan 425215 untuk tempat yang sama. Keputusan paling wajar ialah:",
     "p": [
      "gunakan nombor yang lebih besar",
      "sahkan susunan timuran dan utaraan",
      "tambah kedua-dua rujukan",
      "hantar bantuan ke kedua-dua benua"
     ],
     "b": 1,
     "u": "Kemungkinan salah satu pasukan membaca utaraan dahulu."
    },
    {
     "j": "pilih",
     "t": "Kompas menunjukkan bacaan berbeza apabila didekatkan dengan kereta. Tindakan terbaik ialah:",
     "p": [
      "mengubah nombor pada peta",
      "menganggap kereta sebagai utara",
      "menjauhi logam dan ukur semula",
      "menghapuskan garisan grid"
     ],
     "b": 2,
     "u": "Logam boleh mengganggu jarum magnet."
    },
    {
     "j": "banyak",
     "t": "Pilih DUA maklumat paling penting ketika meminta bantuan kecemasan.",
     "p": [
      "Rujukan grid 6 angka",
      "Mercu tanda berhampiran",
      "Warna beg simpanan",
      "Jumlah gambar diambil"
     ],
     "b": [
      0,
      1
     ],
     "u": "Koordinat dan mercu tanda saling mengesahkan lokasi."
    }
   ],
   "bos": {
    "j": "banyak",
    "t": "Pilih SEMUA sebab bearing yang diukur mungkin salah.",
    "p": [
     "Protraktor di titik salah",
     "Diukur lawan arah jam",
     "Garisan utara senget",
     "Peta mempunyai tajuk",
     "Skala ditulis dengan jelas"
    ],
    "b": [
     0,
     1,
     2
    ],
    "u": "Kedudukan protraktor dan garisan utara mesti tepat."
   }
  },
  {
   "n": 6,
   "tempat": "Makmal Penyelesai Masalah",
   "sk": "1.1 Idea kehidupan seharian",
   "lampiran": null,
   "kadNama": "Jelajah Selamat",
   "kadEm": "🥾",
   "kadFakta": "Perancangan laluan sebelum bergerak mengurangkan risiko sesat.",
   "bosKadNama": "Pakar Navigasi",
   "bosKadEm": "🏅",
   "bosKadFakta": "Peta yang baik membantu orang lain sampai dengan selamat.",
   "soalan": [
    {
     "j": "pilih",
     "t": "Sekolah mahu semua ambulans menemui pintu makmal dengan cepat. Idea terbaik ialah:",
     "p": [
      "poster panjang tanpa sebarang peta",
      "nama bangunan ditulis dalam kod rahsia",
      "satu titik tanpa mercu tanda",
      "pelan dengan pintu, arah dan koordinat"
     ],
     "b": 3,
     "u": "Maklumat lokasi perlu tepat dan mudah dibaca."
    },
    {
     "j": "pilih",
     "t": "Kampung baharu tiada nama jalan. Sistem alamat yang paling praktikal ialah:",
     "p": [
      "kod petak dan nombor rumah",
      "warna langsir setiap rumah",
      "nama haiwan peliharaan",
      "susunan mengikut umur penduduk"
     ],
     "b": 0,
     "u": "Kod petak yang tetap memudahkan penghantaran dan kecemasan."
    },
    {
     "j": "pilih",
     "t": "Anda mereka aktiviti cari harta di sekolah. Petunjuk yang mengukur kemahiran geografi ialah:",
     "p": [
      "\"Cari di tempat yang paling cantik\"",
      "\"20 meter pada bearing 90° dari tiang bendera\"",
      "\"Ikut sesiapa yang berjalan paling laju\"",
      "\"Teka lokasi harta tanpa menggunakan peta\""
     ],
     "b": 1,
     "u": "Petunjuk ini memberi titik asal, arah dan jarak."
    },
    {
     "j": "pilih",
     "t": "Petani mahu mengenal pasti pokok sawit yang sakit. Penggunaan koordinat yang sesuai ialah:",
     "p": [
      "menebang semua pokok ladang",
      "mencatat hari tanpa lokasi",
      "menanda pokok pada peta ladang",
      "mengecat setiap pokok sihat"
     ],
     "b": 2,
     "u": "Pekerja boleh kembali ke pokok yang tepat."
    },
    {
     "j": "pilih",
     "t": "Pengguna kerusi roda memerlukan laluan mudah ke perpustakaan. Peta paling berguna patut memaparkan:",
     "p": [
      "ketinggian awan",
      "nama semua pelajar",
      "bilangan buku setiap rak",
      "tanjakan, lif dan arah"
     ],
     "b": 3,
     "u": "Laluan yang boleh diakses perlu ditunjukkan dengan jelas."
    },
    {
     "j": "pilih",
     "t": "Kumpulan pengakap akan memasuki hutan tanpa isyarat telefon. Langkah terbaik ialah:",
     "p": [
      "cetak peta dan kongsi pelan laluan",
      "bergantung pada telefon seorang ahli",
      "tukar destinasi tanpa memberitahu",
      "berpecah tanpa titik pertemuan"
     ],
     "b": 0,
     "u": "Orang di luar juga perlu mengetahui laluan dan masa pulang."
    },
    {
     "j": "pilih",
     "t": "Penduduk mahu melaporkan jalan berlubang. Ciri aplikasi yang paling membantu majlis ialah:",
     "p": [
      "ruang memilih muzik latar",
      "lokasi, foto dan arah lorong",
      "skor tanpa alamat",
      "gambar yang tidak boleh dibesarkan"
     ],
     "b": 1,
     "u": "Pasukan pembaikan perlu mengetahui tempat yang tepat."
    },
    {
     "j": "banyak",
     "t": "Pilih DUA pekerjaan yang sangat bergantung pada bearing dan koordinat.",
     "p": [
      "Juruterbang",
      "Juruukur",
      "Pengulas buku",
      "Pencuci pinggan"
     ],
     "b": [
      0,
      1
     ],
     "u": "Mereka menggunakan arah dan kedudukan yang tepat dalam kerja harian."
    }
   ],
   "bos": {
    "j": "buka",
    "t": "Selesaikan SATU masalah harian menggunakan arah, rujukan kedudukan atau bearing.",
    "arahan": "Nyatakan masalah dan pengguna, terangkan peta atau sistem yang anda cadangkan, berikan sekurang-kurangnya SATU contoh arahan lokasi yang lengkap, dan nyatakan cara mengujinya.",
    "u": "Jawapan TP6 yang kukuh memberi arah yang mempunyai titik asal, menggunakan kedudukan dengan tepat dan menyelesaikan masalah sebenar pengguna."
   }
  }
 ]
};
