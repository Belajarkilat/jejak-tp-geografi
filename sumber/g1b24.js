const { P, B, S, X, H, U } = require("./_kp"), SP = require("./_sp").peta;
const G = (mod, o, kapsyen, alt) => Object.assign({ jenis:"geo", mod, kapsyen, alt }, o);
const t = (di, label, dx, dy) => Object.assign({ di, label }, dx ? { dx, dy } : {});
module.exports = { id:"g1b24", tingkatan:1, kurikulum:"KP2027", kod:"1.4 Lakaran Peta Malaysia", tajuk:"Jelajah Malaysia", subtajuk:"Geografi Ting. 1 DK 2027 · 1.4 Lakaran Peta Malaysia", ...SP,
ulasan:U("menyatakan negeri dan Wilayah Persekutuan di Malaysia","menjelaskan kedudukan negeri dan ibu negeri di Malaysia","menentukan kedudukan negeri pada peta Malaysia dengan tepat","mengaitkan peta Malaysia dengan tempat sendiri dan kehidupan harian"),
lampiran:{ utara:G("peta",{kawasan:"semenanjung",tanda:[t("Perlis","1",-22,10),t("Kedah","2"),t("Perak","3"),t("Kelantan","4"),t("Terengganu","5"),t("Pahang","6"),t("Johor","7"),t("Melaka","8",-20,26)]},"Rajah 1 · Peta Semenanjung Malaysia","Peta Semenanjung Malaysia dengan lapan negeri bernombor 1 hingga 8"),
 timur:G("peta",{kawasan:"timur",tanda:[t("Sabah","1"),t("Sarawak","2"),t("Labuan","3",-26,-20)],nama:[{di:[111.6,5.2],l:"Brunei",ke:[114.6,4.6]}]},"Rajah 1 · Peta Sabah, Sarawak dan Labuan","Peta Malaysia Timur dengan tiga kawasan bernombor 1 hingga 3 dan Brunei"),
 rancang:G("peta",{kawasan:"semenanjung",tanda:[t([102.24,6.12],"A"),t([101.08,4.6],"B"),t([101.69,3.14],"C"),t([103.33,3.81],"D"),t([103.74,1.49],"E")],tekan:true},"Rajah 1 · Lima bandar di Semenanjung Malaysia","Peta Semenanjung dengan bandar A di Kelantan, B di Perak, C di Kuala Lumpur, D di pantai timur Pahang dan E di selatan Johor") },
aras:[
H(1,"Pintu Negeri","1.4 Negeri dan Wilayah Persekutuan","utara",["🇲🇾","13 Negeri","Malaysia mempunyai 13 negeri dan tiga Wilayah Persekutuan."],["🏙️","Putrajaya","Putrajaya ialah Pusat Pentadbiran Kerajaan Persekutuan."],[
 P("Berapakah jumlah negeri di Malaysia?","13",["11","14","16"],"Sebelas negeri di Semenanjung serta Sabah dan Sarawak."),
 P("Kumpulan manakah ialah Wilayah Persekutuan?","Kuala Lumpur, Putrajaya, Labuan",["Kuala Lumpur, Shah Alam, Labuan","Putrajaya, Langkawi, Kuala Lumpur","Labuan, George Town, Putrajaya"],"Malaysia mempunyai tiga Wilayah Persekutuan."),
 P("Berdasarkan Rajah 1, nombor manakah ialah Kedah?","2",["1","3","4"],"Kedah terletak di selatan Perlis."),
 P("Berdasarkan Rajah 1, nombor manakah ialah Kelantan?","4",["3","5","6"],"Kelantan terletak di timur laut Semenanjung dan bersempadan dengan Thailand."),
 P("Berdasarkan Rajah 1, nombor manakah ialah Johor?","7",["5","6","8"],"Johor ialah negeri paling selatan di Semenanjung."),
 P("Berdasarkan Rajah 1, nombor manakah ialah Pahang?","6",["3","4","5"],"Pahang ialah negeri terbesar di Semenanjung."),
 P("Ibu negara Malaysia ialah:","Kuala Lumpur",["Putrajaya","Shah Alam","Johor Bahru"],"Kuala Lumpur ibu negara, Putrajaya pula pusat pentadbiran."),
 P("Ibu negeri Perak ialah:","Ipoh",["Kangar","Seremban","Kuantan"],"Ipoh terletak di Lembah Kinta, Perak."),
 B("Pilih SEMUA padanan negeri dan ibu negeri yang BETUL.",["Pahang: Kuantan","Kedah: Alor Setar","Sarawak: Kuching"],["Perlis: Kuala Kangsar","Selangor: Kuala Lumpur"],"Ibu negeri Perlis ialah Kangar dan ibu negeri Selangor ialah Shah Alam.")]),
H(2,"Sempadan Negara","1.4 Kedudukan negeri dan ibu negeri",null,["🌊","Laut China Selatan","Laut China Selatan memisahkan Semenanjung Malaysia dengan Sabah dan Sarawak."],["🌉","Tambak Johor","Tambak Johor menghubungkan Johor Bahru dengan Singapura."],[
 P("Laut yang memisahkan Semenanjung Malaysia dengan Sabah dan Sarawak ialah:","Laut China Selatan",["Laut Sulu","Laut Sulawesi","Selat Melaka"],"Jarak terdekat merentas laut ini lebih kurang 600 kilometer."),
 P("Kuala Lumpur dan Putrajaya dikelilingi oleh negeri:","Selangor",["Pahang","Negeri Sembilan","Perak"],"Kedua-duanya dahulu sebahagian daripada Selangor."),
 P("Negeri manakah bersempadan dengan Thailand?","Kelantan",["Terengganu","Selangor","Pahang"],"Perlis, Kedah, Perak dan Kelantan bersempadan dengan Thailand."),
 P("Kedudukan Negeri Sembilan yang betul ialah di antara:","Selangor dengan Melaka",["Perak dengan Kedah","Johor dengan Terengganu","Kelantan dengan Pahang"],"Negeri Sembilan berada di selatan Selangor dan utara Melaka."),
 P("Negeri manakah terletak di pantai timur Semenanjung?","Terengganu",["Selangor","Melaka","Perlis"],"Kelantan, Terengganu dan Pahang menghadap Laut China Selatan."),
 P("Negeri terbesar dan terkecil di Malaysia mengikut keluasan ialah:","Sarawak dan Perlis",["Pahang dan Melaka","Sabah dan Pulau Pinang","Johor dan Perlis"],"Sarawak paling luas, manakala Perlis paling kecil."),
 P("Pulau Labuan terletak berhampiran pantai:","Sabah",["Johor","Kedah","Terengganu"],"Labuan berada di barat daya pantai Sabah."),
 P("Dari Kuala Lumpur, Kuantan terletak di sebelah:","Timur",["Barat","Selatan","Barat laut"],"Kuantan berada di pantai timur, di timur Kuala Lumpur."),
 B("Pilih SEMUA negeri yang bersempadan dengan Pahang.",["Johor","Kelantan","Terengganu"],["Perlis","Melaka"],"Pahang bersempadan dengan Kelantan, Terengganu, Perak, Selangor, Negeri Sembilan dan Johor.")]),
H(3,"Bengkel Lakaran","1.4 Melakar peta Malaysia berpandukan peta sebenar","timur",["🖊️","Garis Panduan","Garisan grid membantu mengekalkan bentuk peta semasa melakar."],["🏝️","Labuan","Labuan ialah Wilayah Persekutuan di luar pantai Sabah."],[
 P("Berdasarkan Rajah 1, nombor manakah ialah Sarawak?","2",["1","3","Tiada"],"Sarawak terletak di barat daya Sabah."),
 P("Berdasarkan Rajah 1, nombor manakah ialah Wilayah Persekutuan?","3",["1","2","Tiada"],"Labuan ialah pulau kecil di luar pantai Sabah."),
 P("Berdasarkan Rajah 1, ibu negeri bagi kawasan bernombor 1 ialah:","Kota Kinabalu",["Kuching","Sandakan","Bandar Labuan"],"Nombor 1 ialah Sabah."),
 P("Berdasarkan Rajah 1, negara yang bersempadan dengan Sarawak di utara ialah:","Brunei",["Filipina","Singapura","Thailand"],"Brunei dikelilingi oleh Sarawak dan Laut China Selatan."),
 P("Dalam lakaran peta Malaysia, Kuala Terengganu patut ditanda di:","Pantai timur Semenanjung",["Pantai barat Semenanjung","Bahagian selatan Johor","Pedalaman negeri Perak"],"Kuala Terengganu terletak di muara Sungai Terengganu."),
 P("Seorang murid melakar Putrajaya di utara Kuala Lumpur. Apakah pembetulannya?","Alihkan ke selatan Kuala Lumpur",["Alihkan ke pantai timur Pahang","Alihkan ke utara negeri Perak","Alihkan ke luar pantai Sabah"],"Putrajaya terletak di antara Kuala Lumpur dengan sempadan selatan Selangor."),
 P("Murid melakar Semenanjung tetapi terlupa Sabah dan Sarawak. Lakaran itu tidak lengkap kerana:","Kedua-duanya sebahagian daripada Malaysia",["Kedua-duanya bersempadan dengan Thailand","Kedua-duanya lebih kecil daripada Perlis","Kedua-duanya ialah Wilayah Persekutuan"],"Peta Malaysia mesti menunjukkan semua 13 negeri."),
 P("Cara terbaik memastikan bentuk lakaran menyerupai peta sebenar ialah:","Menggunakan garisan grid",["Melukis dengan cepat dari ingatan","Mewarnakan peta sebelum melakarnya","Menulis nama negeri sebelum melukis"],"Grid membantu menyalin bentuk petak demi petak."),
 S("Susun negeri di pantai barat Semenanjung dari utara ke selatan.",["Perlis","Kedah","Perak","Selangor","Melaka"],"Urutan ini membantu melabel lakaran peta dengan betul.")]),
H(4,"Perancang Perjalanan","1.4 Peta Malaysia dan lokasi setempat","rancang",["🚗","Rancang Laluan","Peta membantu kita menganggar arah dan urutan perjalanan."],["❤️","Cinta Negara","Mengenali setiap negeri membantu kita menghargai Malaysia."],[
 P("Berdasarkan Rajah 1, keluarga awak di Kuala Lumpur mahu ke Johor Bahru. Bandar manakah destinasinya?","E",["A","B","D"],"Johor Bahru berada di hujung selatan Semenanjung."),
 P("Berdasarkan Rajah 1, bandar manakah ialah Kota Bharu?","A",["B","C","D"],"Kota Bharu terletak di Kelantan, di timur laut Semenanjung."),
 P("Berdasarkan Rajah 1, bas bergerak dari B ke C. Ke arah manakah secara umum bas itu bergerak?","Tenggara",["Timur laut","Barat laut","Utara"],"Dari Ipoh ke Kuala Lumpur, bas menuju ke selatan dan sedikit ke timur."),
 P("Berdasarkan Rajah 1, monsun timur laut membawa hujan lebat ke pantai timur. Dua bandar manakah paling terjejas?","A dan D",["B dan C","C dan E","B dan E"],"Kota Bharu dan Kuantan menghadap Laut China Selatan."),
 P("Rakan di Sabah mahu melawat awak di Semenanjung. Pengangkutan yang paling sesuai ialah:","Kapal terbang",["Kereta api","Bas ekspres","Motosikal"],"Laut China Selatan memisahkan kedua-dua kawasan."),
 P("Ibu awak perlu berurusan di kementerian yang beribu pejabat di Pusat Pentadbiran Kerajaan Persekutuan. Ke manakah dia patut pergi?","Putrajaya",["Shah Alam","Cyberjaya","Labuan"],"Kebanyakan kementerian persekutuan berpusat di Putrajaya."),
 P("Rakan awak mendakwa Singapura ialah negeri di Malaysia kerana dekat dengan Johor. Pembetulan yang tepat ialah:","Singapura ialah negara jiran di selatan Johor",["Singapura ialah Wilayah Persekutuan keempat","Singapura ialah daerah di negeri Johor","Singapura ialah pulau di negeri Melaka"],"Singapura berpisah daripada Malaysia pada 1965."),
 P("Kelas awak mahu memaparkan peta Malaysia supaya murid Tahun 4 mudah faham. Lakaran manakah paling sesuai?","Nama dan warna negeri jelas",["Semua jalan kampung dengan tulisan kecil","Garisan pantai sahaja tanpa sebarang nama","Nama daerah semua negeri dalam satu warna"],"Peta mesti ringkas dan sesuai dengan pembacanya."),
 X("Lakar peta Malaysia dan kaitkannya dengan keluarga atau sekolah awak.","Lakar peta berpandukan peta sebenar dan tandakan 13 negeri, ibu negeri awak, Kuala Lumpur dan Putrajaya. Kemudian terangkan di sini: kedudukan negeri awak, negeri yang bersempadan dengannya, dan satu negeri lain yang mahu dilawati berserta arah perjalanannya.","Jawapan TP4 yang kukuh meletakkan negeri dengan betul dan mengaitkan peta dengan tempat tinggal serta perjalanan sebenar.")])
]};
