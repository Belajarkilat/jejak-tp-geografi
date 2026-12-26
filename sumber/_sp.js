/* Standard Prestasi disalin kata demi kata daripada Dokumen Kurikulum KP2027 Geografi Tingkatan 1 (BPK).
   KPM menetapkan satu set bagi beberapa tajuk serentak; `kongsi` memberitahu guru tajuk yang berkongsi. */
const k = (kongsi, spi) => ({ kongsi, spi });
module.exports = {
  peta: k("1.1 hingga 1.4", ["Murid boleh menyatakan ciri-ciri peta lakar.","Murid boleh menjelaskan cara menentukan kedudukan relatif dengan tepat dengan berpandukan peta lakar dan lakaran peta Malaysia.","Murid boleh menghasilkan peta lakar dan lakaran peta Malaysia yang lengkap.","Murid boleh menghubung kait pengetahuan berkaitan peta lakar dan lakaran peta Malaysia dengan lokasi setempat."]),
  graf: { spi:["Murid boleh menyatakan ciri-ciri jadual dan graf.","Murid boleh menerangkan kegunaan jadual dan graf.","Murid boleh membina graf bar mudah dan graf garisan mudah berdasarkan jadual yang lengkap.","Murid boleh mentafsir graf dengan tepat berdasarkan data yang dikumpul di kawasan setempat."] },
  fizikal: k("2.1 hingga 2.4", ["Murid boleh menamakan kepelbagaian bentuk muka bumi.","Murid boleh menerangkan kepelbagaian bentuk muka bumi.","Murid boleh menghuraikan contoh kepelbagaian bentuk muka bumi Malaysia dengan negara lain.","Murid boleh mengemukakan langkah-langkah yang sesuai bagi mengatasi kesan perubahan kepelbagaian bentuk muka bumi."]),
  manusia: k("3.1 hingga 3.3", ["Murid boleh menyatakan jenis taburan penduduk di Malaysia.","Murid boleh menjelaskan kesan pertumbuhan penduduk di Malaysia.","Murid boleh menghubungkaitkan kesan taburan penduduk dan pertumbuhan penduduk dengan fungsi petempatan bandar dan luar bandar.","Murid boleh mencadangkan langkah-langkah menangani kesan taburan penduduk dan pertumbuhan penduduk terhadap fungsi petempatan setempat."]),
};
