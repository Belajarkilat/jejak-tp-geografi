"""Tampalan (26 Dis 2026): tukar salinan app Jejak TP Sejarah kepada Jejak TP Geografi (Tingkatan 1 DK 2027).
Id bab g1b21..g1b32; jadual/fungsi DB berawalan jg_ (projek Supabase noaeag). Jalankan sekali dari akar repo."""
import re, glob, os
baca=lambda p: open(p,encoding='utf-8').read()
def tulis(p,s): open(p,'w',encoding='utf-8',newline='\n').write(s)
F=['index.html','semak.html','landing.html','terma.html','privasi.html','manifest.webmanifest','sw.js','sumber.js','konfig.js','kel-masuk.js',
   'skema.sql','CNAME','robots.txt','package.json','tools/uji-app.js','tools/uji-db.js','tools/uji-e2e.js','tools/uji-luar-talian.js','tools/uji-penuh.js','tools/uji-pintu-bayar.js','tools/audit-app.js','tools/audit-landing.js']+glob.glob('migrasi-*.sql')+glob.glob('supabase/**/*.*',recursive=True)
if os.path.isdir('supabase/functions/bayar-sejarah'): os.rename('supabase/functions/bayar-sejarah','supabase/functions/bayar-geografi')
F=[p.replace('bayar-sejarah','bayar-geografi') for p in F]
LIN=[('["js","Sejarah","https://jejaktpsejarah.naikgred.com/?keluarga=1"]','@@J@@'),('Sains, Matematik, Sejarah, English, Kimia, Fizik dan Biologi','@@7@@'),('Matematik/Sejarah','@@MS@@')]
UM=[('jejaktpsejarah','jejaktpgeografi'),('jejak-tp-sejarah','jejak-tp-geografi'),('jejak-sejarah','jejak-geografi'),('bayar-sejarah','bayar-geografi'),('TOYYIB_KATEGORI_SEJARAH','TOYYIB_KATEGORI_GEOGRAFI'),
    ('SEJARAH','GEOGRAFI'),('Sejarah','Geografi'),('ikon-sejarah','ikon-geografi'),('-sejarah.','-geografi.'),('"js-','"jg-'),("'js-","'jg-"),('const P = "js"','const P = "jg"'),('APP_KEL="js"','APP_KEL="jg"'),
    ('^s[1-5]b','^g[1-5]b'),('/^s(\\d)b','/^g(\\d)b'),('/^s\\d','/^g\\d'),('"s"+','"g"+')]
for p in F:
    if not os.path.isfile(p): print('tiada',p); continue
    s=baca(p)
    for a,b in LIN: s=s.replace(a,b)
    s=re.sub(r'\bjs_','jg_',s)
    for a,b in UM: s=s.replace(a,b)
    s=re.sub(r'\bs1b2(\d)\b',r'g1b2\1',s); s=re.sub(r'\bs([1-5])b(\d+)\b',r'g\1b\2',s)
    s=s.replace('@@J@@',LIN[0][0]).replace('@@7@@','Sains, Matematik, Sejarah, English, Kimia, Fizik, Biologi dan Geografi').replace('@@MS@@',LIN[2][0])
    tulis(p,s)
def tukar(p,L):
    s=baca(p)
    for a,b in L:
        n=s.count(a)
        if not n: print('TIADA',p,':',a[:90])
        s=s.replace(a,b)
    tulis(p,s)
GEO_L='--geo-darat:#9FDCC8;--geo-pantai:#3E9C82;--geo-laut:#DCEBFF;--geo-air:#2F7FE0;--geo-cap-isi:#FFC81E;--geo-cap:#1B1640;'
GEO_D='--geo-darat:#1F6B57;--geo-pantai:#5FC7A8;--geo-laut:#16213F;--geo-air:#6FB1FF;--geo-cap-isi:#FFC81E;--geo-cap:#1B1640;'
D=[(21,'#1971C2','#DCEBFA','#0F4A80','🧭',['🧭','🔎','🗺️','🏫'],'Jadi navigator yang tidak pernah tersesat.'),
(22,'#5F3DC4','#E8E2FB','#40288C','📍',['📌','🌐','🚩','🏠'],'Cari mana-mana tempat dengan arah dan koordinat.'),
(23,'#2B8A3E','#DDF5E1','#1B5E2A','✏️',['📝','🖍️','🗺️','🏡'],'Hasilkan peta lakar yang boleh diikuti oleh sesiapa sahaja.'),
(24,'#C2255C','#FBE1EA','#82173C','🇲🇾',['🗺️','⭐','🏙️','🚗'],'Kenal setiap negeri Malaysia pada peta.'),
(25,'#A65F00','#FBEBD3','#6E3F00','📊',['📋','🕊️','🌧️','🗞️'],'Kumpul data dan tukarkan kepada graf yang bercerita.'),
(26,'#A0522D','#F8E4D8','#6E381F','🌍',['🛗','🔥','🌋','🌱'],'Selami bumi dari kerak hingga ke teras.'),
(27,'#B3261E','#FBE2E0','#7D1A15','🌋',['🧩','🏔️','🌊','🎒'],'Siasat kuasa yang menggerakkan benua.'),
(28,'#0B7285','#D3F0F4','#085261','🌊',['🌏','🚢','⚓','🐢'],'Belayar merentas tujuh benua dan lima lautan.'),
(29,'#0F7B5F','#D8F2EA','#0A5442','⛰️',['🥾','🏞️','🏔️','🚧'],'Jejaki muka bumi dari gunung hingga ke pantai.'),
(30,'#1F5FBF','#DFE8FA','#154285','👨‍👩‍👧',['🧮','🗺️','🏙️','🚆'],'Kenal penduduk Malaysia dan tempat tinggal mereka.'),
(31,'#6B4BB0','#EBE5F8','#4A337A','📈',['👶','📈','👵','🤝'],'Kaji mengapa bilangan penduduk berubah.'),
(32,'#8A5A2B','#F6EADC','#5E3C1A','🏘️',['🔭','🏛️','🌆','♻️'],'Bandingkan kampung dengan bandar dan urus sisanya.')]
import json
s=baca('index.html'); a=s.index('var DUNIA={'); b=s.index('\n};',a)+3
s=s[:a]+'var DUNIA={\n'+',\n'.join('  g1b%d:{warna:"%s",lembut:"%s",gelap:"%s",ikon:"%s",hentian:%s,misi:"%s"}'%(n,w,l,g,i,json.dumps(h,ensure_ascii=False),m) for n,w,l,g,i,h,m in D)+'\n};'+s[b:]
a=s.index('/* Geografi Tingkatan 1 (8 bab)'); b=s.index('var JUMLAH_BAB=',a)
s=s[:a]+'/* Geografi Tingkatan 1 DK 2027 (12 bab, 1.1 hingga 3.3). KSSM Tingkatan 2 ke atas belum ada: tambah dalam JUMLAH_BAB apabila banknya siap. */\n'+s[b:]
s=s.replace('  --r:15px;\n  color-scheme:light;','  --r:15px;\n  '+GEO_L+'\n  color-scheme:light;',1)
assert s.count('  color-scheme:dark;\n}')==1; s=s.replace('  color-scheme:dark;\n}','  '+GEO_D+'\n  color-scheme:dark;\n}'); s=s.replace('    color-scheme:dark;\n  }','    '+GEO_D+'\n    color-scheme:dark;\n  }',1)
tulis('index.html',s)
tukar('index.html',[
('pentaksiran bilik darjah untuk Geografi KSSM Tingkatan 1 hingga 5. Setiap bab menjadi satu perjalanan enam hentian yang dipetakan kepada Tahap Penguasaan 1 hingga 6.','pentaksiran bilik darjah untuk Geografi Tingkatan 1 DK 2027. Setiap bab menjadi satu perjalanan empat hentian yang dipetakan kepada Tahap Penguasaan 1 hingga 4.'),
('"g1b1"','"g1b21"'),('Geografi Menengah Rendah','Geografi Tingkatan 1'),
('var JUMLAH_BAB={1:8,2:10,3:8,4:12,5:11};','var JUMLAH_BAB={};'),('KP_BAB=[21,22,23,24,25,26];','KP_BAB=[21,22,23,24,25,26,27,28,29,30,31,32];'),
('/^g1b(2[1-9]|30)$/','/^g1b(2[1-9]|3[0-9])$/'),
('function babAwal(t){','function adaTing(t){ return !!JUMLAH_BAB[t]||(t===1&&KP_BUKA&&KP_BAB.length>0); }\nfunction babAwal(t){'),
('5 anak, 7 subjek, semua bab','5 anak, 8 subjek, semua bab'),("Geografi Tingkatan '+(atas?\"4–5\":\"1–3\")+', 5 kelas","Semua bab Geografi Tingkatan 1, 5 kelas"),
('return t&&BAB_TERSEDIA.indexOf("g"+t+"b1")>=0?t:null;','return t&&adaTing(t)?t:null;'),
('[1,2,3,4,5].filter(function(x){ return BAB_TERSEDIA.indexOf("g"+x+"b1")>=0; })','[1,2,3,4,5].filter(adaTing)'),
('  var l3=el("div","medan-bebas");','  if(tingAda.length===1) tkPilih=tingAda[0];\n  var l3=el("div","medan-bebas"); l3.hidden=tingAda.length===1;'),
('Pentaksiran bilik darjah · Geografi KSSM','Pentaksiran bilik darjah · Geografi DK 2027'),
('49 bab Geografi Tingkatan 1 hingga 5 (Bab 1-2 setiap tingkatan percuma; Premium menengah rendah atau menengah atas pada harga Early Bird RM23/tahun hingga 31 Dis 2026)','12 bab Geografi Tingkatan 1 DK 2027 (Bab 1 dan 2 percuma; Premium pada harga Early Bird RM23/tahun hingga 31 Dis 2026)'),
('Semua bab Geografi Tingkatan 1 hingga 5 dibuka','Semua bab Geografi Tingkatan 1 dibuka'),
('"Premium Geografi "+(n.p==="rendah"?"Tingkatan 1–3":"Tingkatan 4–5")','"Premium Geografi Tingkatan 1"'),
('Premium Menengah Rendah (Tingkatan 1–3) RM23','Premium Geografi Tingkatan 1 RM23'),
(' Menengah rendah (T1-3) dan menengah atas (T4-5) dibeli berasingan.',''),
('barisPremium("Menengah rendah · Tingkatan 1–3"','barisPremium("Geografi · Tingkatan 1"'),
('  bd.appendChild(barisPremium("Menengah atas · Tingkatan 4–5","Menengah Atas",PROFIL.premiumAtas,PROFIL.premiumAtasTamat));\n',''),
('w.appendChild(p); w.appendChild(kadPanitia());','w.appendChild(p); /* Pakej Panitia (T1-T5) dibuka apabila tingkatan lain siap. */ if(PANITIA.length) w.appendChild(kadPanitia());'),
('naikgred.com/?keluarga=1"]];','naikgred.com/?keluarga=1"],["jg","Geografi","https://jejaktpgeografi.naikgred.com/?keluarga=1"]];'),
('ketujuh-tujuh subjek','kelapan-lapan subjek'),('Object.keys(JUMLAH_BAB).forEach(function(t){ var o=el','[1,2,3,4,5].filter(adaTing).forEach(function(t){ var o=el'),
('semua bab Geografi menengah rendah','semua bab Geografi Tingkatan 1'),
('disalin kata demi kata daripada DSKP KSSM Geografi Tingkatan "+BAB.tingkatan+".','disalin kata demi kata daripada Dokumen Kurikulum KP2027 Geografi Tingkatan "+BAB.tingkatan+"."+(BAB.kongsi?" KPM menetapkan satu Standard Prestasi yang sama bagi tajuk "+BAB.kongsi+", jadi tajuk ini berkongsi set yang sama.":"")+"'),
])
s=baca('index.html'); s=s.replace('BAB.kongsi+", jadi tajuk ini berkongsi set yang sama.":"")+" Setiap','BAB.kongsi+", jadi tajuk ini berkongsi set yang sama.":"")+" Setiap')
s=s.replace('bab-indeks.js?v=2"','bab-indeks.js?v=1"')
# Rajah boleh disentuh: ketik nombor/negeri pada rajah = pilih jawapan yang teksnya sama.
s=s.replace('var BAB_ID=null;\ntry{','''document.addEventListener("click",function(e){
  var z=e.target.closest&&e.target.closest("[data-jawab]"); if(!z) return;
  var v=z.getAttribute("data-jawab"), b=[].filter.call(document.querySelectorAll("#stage .opt:not([disabled])"),function(o){ var t=o.lastElementChild; return t&&t.textContent.trim()===v; })[0];
  if(b) b.click();
});
var BAB_ID=null;
try{''',1)
tulis('index.html',s)
s=baca('sw.js'); s=re.sub(r'VERSI = "[^"]*"','VERSI = "jg-2026-12-26a"',s); s=s.replace('k.startsWith("js-")','k.startsWith("jg-")').replace('bab-indeks.js?v=2','bab-indeks.js?v=1').replace('bank-g1b1.js','bank-g1b21.js'); tulis('sw.js',s)
m=json.loads(baca('manifest.webmanifest')); m.update(name='Jejak TP Geografi',short_name='Jejak Geo',description='Pentaksiran bilik darjah Geografi Tingkatan 1 DK 2027.'); tulis('manifest.webmanifest',json.dumps(m,ensure_ascii=False,indent=2)+'\n')
i=baca('tools/bina-indeks.js').replace('/^s\\db\\d+\\.js$/','/^g\\db\\d+\\.js$/').replace('/^s','/^g'); tulis('tools/bina-indeks.js',i)
o=re.search(r'<svg[^>]*>(.*)</svg>',baca('../naikgred/site/aset/ikon-geografi.svg'),re.S).group(1)
tulis('ikon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#6C35FF"/><rect x="18" y="18" width="92" height="92" rx="22" fill="#fff"/><g transform="translate(24 24) scale(.8333)">'+o+'</g></svg>\n')
tulis('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://jejaktpgeografi.naikgred.com/landing.html</loc><lastmod>2026-12-26</lastmod></url>\n</urlset>\n')
