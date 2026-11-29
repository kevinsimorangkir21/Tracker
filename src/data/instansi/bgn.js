
// src/data/instansi/bgn.js

const portal = "https://www.bgn.go.id/";
const sscasn = "https://sscasn.bkn.go.id/";

/* ========================================
   KUALIFIKASI PENDIDIKAN
======================================== */

const pendidikanManggala = [
  "S-1 Informatika",
  "S-1 Ilmu Komputer",
  "S-1 Sistem Informasi",
  "S-1 Teknik Informatika",
  "S-1 Teknologi Informasi",
];

const pendidikanKPPG2 = [
  "S-1 Administrasi Publik",
  "S-1 Ekonomi",
  "S-1 Ilmu Ekonomi",
  "S-1 Ekonomi Pembangunan",
  "S-1 Akuntansi",
  "D-IV Akuntansi",
  "S-1 Manajemen",
  "S-1 Ilmu Hukum",
  "S-1 Hukum",
  "S-1 Ilmu Pemerintahan",
  "S-1 Teknik Informatika",
  "S-1 Teknologi Informasi",
  "S-1 Sistem Informasi",
];

const pendidikanKPPG1 = [
  "S-1 Ilmu Hukum",
  "S-1 Hukum",
  "S-1 Teknik Informatika",
  "D-IV Teknik Informatika",
  "S-1 Manajemen",
  "D-IV Analis Keuangan",
  "S-1 Ilmu Ekonomi",
  "S-1 Akuntansi",
  "D-IV Akuntansi",
  "S-1 Ilmu Komunikasi",
  "S-1 Sistem Informasi",
  "S-1 Ekonomi dan Studi Pembangunan",
  "S-1 Desain Komunikasi Visual",
  "S-1 Administrasi Bisnis",
  "S-1 Administrasi Publik",
  "S-1 Administrasi Negara",
  "S-1 Ilmu Pemerintahan",
  "S-1 Ekonomi Pembangunan",
  "S-1 Ilmu Perpustakaan",
  "S-1 Statistika",
  "D-IV Manajemen Rekod dan Arsip",
  "D-IV Pengelolaan Arsip dan Rekaman Informasi",
];

const pendidikanInspektorat = [
  "S-1 Administrasi Publik",
  "S-1 Administrasi Negara",
  "S-1 Akuntansi",
  "S-1 Manajemen",
  "S-1 Ilmu Ekonomi",
  "S-1 Hukum",
  "S-1 Statistika",
  "S-1 Sistem Informasi",
  "S-1 Teknik Informatika",
];

/* ========================================
   LOCATION GENERATOR
======================================== */

function createLocation({
  noLampiran,
  halamanPDF,
  nama,
  wilayah,
  pendidikan,
  jumlah,
  disabilitas = 0,
  papuaBelumDirinci = false,
}) {
  return {
    id: `bgn-${noLampiran}`,

    noLampiran,
    halamanPDF,

    halamanLampiran: halamanPDF - 20,

    nama: `Badan Gizi Nasional | ${nama}`,

    wilayah,
    pendidikan,

    jumlah,

    umum: papuaBelumDirinci
      ? null
      : jumlah - disabilitas,

    disabilitas,

    cumLaude: 0,

    papua: papuaBelumDirinci ? null : 0,

    rincianTersedia: true,

    catatan: papuaBelumDirinci
      ? "Pembagian kuota umum dan Papua per subunit belum dirinci."
      : null,
  };
}

/* ========================================
   LOKASI KPPG KELAS I
   38 LOKASI
   114 KEBUTUHAN

   Format:
   [Nomor Lampiran, Halaman PDF, Wilayah]
======================================== */

const kppg1 = [
  [35, 28, "Aceh"],
  [49, 33, "Papua Barat Daya"],
  [53, 34, "Banten"],
  [64, 37, "Nusa Tenggara Timur"],
  [69, 39, "Daerah Khusus Jakarta"],
  [76, 41, "Lampung"],
  [77, 42, "Jawa Barat"],
  [86, 44, "Jawa Timur"],
  [91, 46, "Papua Pegunungan"],
  [96, 48, "Jambi"],
  [98, 49, "Sulawesi Tengah"],
  [102, 50, "Maluku Utara"],
  [107, 52, "Bangka Belitung"],
  [124, 57, "Sumatera Selatan"],
  [135, 60, "Sulawesi Barat"],
  [156, 67, "Sulawesi Tenggara"],
  [179, 73, "Kalimantan Utara"],
  [188, 76, "Kepulauan Riau"],
  [190, 77, "Sumatera Utara"],
  [192, 78, "Bali"],
  [215, 85, "Jawa Tengah"],
  [217, 86, "Kalimantan Tengah"],
  [218, 86, "Papua Selatan"],
  [222, 88, "Riau"],
  [223, 88, "Nusa Tenggara Barat"],
  [245, 95, "Sulawesi Selatan"],
  [248, 96, "Kalimantan Barat"],
  [256, 99, "D.I. Yogyakarta"],
  [265, 102, "Bengkulu"],
  [359, 128, "Maluku"],
  [361, 129, "Kalimantan Timur"],
  [362, 129, "Papua Barat"],
  [365, 130, "Sumatera Barat"],
  [366, 131, "Papua Tengah"],
  [370, 132, "Sulawesi Utara"],
  [452, 153, "Kalimantan Selatan"],
  [466, 157, "Papua"],
  [491, 163, "Gorontalo"],
];

const lokasiKPPG1 = kppg1.map(
  ([noLampiran, halamanPDF, wilayah]) =>
    createLocation({
      noLampiran,
      halamanPDF,

      nama:
        `KPPG Kelas I ${wilayah} | ` +
        "Bagian Umum dan Ketatausahaan",

      wilayah,

      pendidikan: pendidikanKPPG1,

      jumlah: 3,

      papuaBelumDirinci: /^Papua(?:\s|$)/i.test(wilayah),
    })
);

/* ========================================
   LOKASI KPPG KELAS II
   323 LOKASI
   969 KEBUTUHAN

   Format:
   [Nomor Lampiran, Halaman PDF, Wilayah]
======================================== */

const kppg2 = [
  [29, 27, "Pegunungan Arfak"],
  [30, 27, "Muara Enim"],
  [31, 27, "Muna"],
  [32, 27, "Bungo"],
  [36, 28, "Garut 2"],
  [38, 29, "Kabupaten Tasikmalaya"],
  [39, 29, "Kepulauan Selayar"],
  [42, 30, "Batang"],
  [44, 31, "Kota Probolinggo"],
  [46, 32, "Brebes"],
  [50, 33, "Sleman"],
  [54, 34, "Kabupaten Tangerang"],
  [55, 35, "Bengkayang"],
  [56, 35, "Wonosobo"],
  [57, 35, "Kolaka"],
  [60, 36, "Jombang"],
  [66, 38, "Parepare"],
  [67, 38, "Kepulauan Aru"],
  [68, 38, "Bireuen"],
  [70, 39, "Puncak"],
  [71, 39, "Balangan"],
  [72, 40, "Kota Depok"],
  [73, 40, "Cianjur 2"],
  [75, 41, "Tulungagung"],
  [78, 42, "Pacitan"],
  [80, 43, "Kota Tangerang"],
  [81, 43, "Sukoharjo"],
  [82, 43, "Mappi"],
  [83, 43, "Banjarnegara"],
  [85, 44, "Jakarta Barat"],
  [87, 45, "Cilegon"],
  [89, 45, "Halmahera Tengah"],
  [90, 46, "Bogor 1"],
  [93, 47, "Lampung Timur"],
  [94, 47, "Teluk Bintuni"],
  [95, 47, "Bekasi 2"],
  [101, 50, "Buru"],
  [103, 50, "Subulussalam"],
  [104, 51, "Supiori"],
  [105, 51, "Flores Timur"],
  [106, 51, "Solok"],
  [108, 52, "Binjai"],
  [112, 53, "Sragen"],
  [114, 54, "Indragiri Hilir"],
  [115, 54, "Tambrauw"],
  [117, 55, "Yalimo"],
  [118, 55, "Luwu Timur"],
  [120, 55, "Dogiyai"],
  [122, 56, "Mamberamo Tengah"],
  [123, 56, "Siak"],
  [125, 57, "Trenggalek"],
  [126, 57, "Kotawaringin Barat"],
  [127, 58, "Ketapang"],
  [130, 59, "Ogan Komering Ilir"],
  [131, 59, "Sukabumi 2"],
  [134, 60, "Tanah Bumbu"],
  [136, 60, "Sukabumi 3"],
  [137, 61, "Bogor 2"],
  [138, 61, "Kabupaten Sorong"],
  [139, 61, "Padang Lawas"],
  [142, 62, "Kuningan"],
  [143, 63, "Kebumen"],
  [147, 64, "Baubau"],
  [148, 64, "Intan Jaya"],
  [150, 65, "Toba"],
  [151, 65, "Balikpapan"],
  [153, 66, "Kaimana"],
  [154, 66, "Bengkulu Selatan"],
  [155, 66, "Karanganyar"],
  [157, 67, "Tual"],
  [158, 67, "Batam"],
  [159, 68, "Situbondo"],
  [160, 68, "Belu"],
  [162, 68, "Takalar"],
  [163, 69, "Lombok Tengah"],
  [164, 69, "Kampar"],
  [165, 69, "Jakarta Timur"],
  [166, 69, "Klaten"],
  [167, 70, "Deli Serdang"],
  [168, 70, "Kota Magelang"],
  [169, 70, "Manokwari Selatan"],
  [170, 70, "Tapanuli Utara"],
  [171, 71, "Seram Bagian Timur"],
  [172, 71, "Parigi Moutong"],
  [173, 71, "Ngada"],
  [175, 72, "Kepulauan Sangihe"],
  [177, 73, "Pati"],
  [180, 74, "Tanjung Jabung Barat"],
  [184, 75, "Padang Sidempuan"],
  [185, 75, "Gianyar"],
  [186, 76, "Indramayu"],
  [187, 76, "Seram Bagian Barat"],
  [189, 77, "Keerom"],
  [191, 77, "Sungai Penuh"],
  [193, 78, "Bontang"],
  [194, 78, "Kutai Kartanegara"],
  [195, 79, "Purworejo"],
  [197, 79, "Gorontalo"],
  [201, 81, "Subang"],
  [202, 81, "Pegunungan Bintang"],
  [203, 81, "Sidoarjo"],
  [204, 81, "Pringsewu"],
  [208, 83, "Singkawang"],
  [209, 83, "Mamberamo Raya"],
  [211, 84, "Pariaman"],
  [212, 84, "Pasaman Barat"],
  [214, 85, "Blora"],
  [216, 85, "Banggai Laut"],
  [219, 87, "Kudus"],
  [220, 87, "Bondowoso"],
  [226, 89, "Lingga"],
  [227, 90, "Ponorogo"],
  [230, 90, "Lubuk Linggau"],
  [231, 91, "Bitung"],
  [232, 91, "Kepulauan Mentawai"],
  [233, 91, "Lampung Barat"],
  [236, 92, "Kepulauan Sula"],
  [237, 93, "Bogor 5"],
  [238, 93, "Sintang"],
  [240, 94, "Jepara"],
  [241, 94, "Landak"],
  [249, 97, "Bogor 3"],
  [250, 97, "Ende"],
  [251, 97, "Banyumas"],
  [252, 97, "Mamasa"],
  [254, 98, "Kota Pasuruan"],
  [258, 99, "Dharmasraya"],
  [261, 100, "Kota Madiun"],
  [263, 101, "Bangkalan"],
  [267, 102, "Pematang Siantar"],
  [270, 103, "Berau"],
  [271, 104, "Metro"],
  [273, 104, "Fakfak"],
  [276, 105, "Tuban"],
  [277, 106, "Kota Blitar"],
  [278, 106, "Teluk Wondama"],
  [280, 107, "Kapuas Hulu"],
  [281, 107, "Yahukimo"],
  [282, 107, "Minahasa"],
  [283, 107, "Tanah Laut"],
  [284, 108, "Kota Mojokerto"],
  [286, 108, "Pohuwato"],
  [287, 109, "Kotamobagu"],
  [288, 109, "Jakarta Utara"],
  [290, 110, "Temanggung"],
  [291, 110, "Jember"],
  [292, 110, "Biak Numfor"],
  [293, 110, "Bima"],
  [294, 111, "Muaro Jambi"],
  [296, 111, "Konawe Selatan"],
  [297, 111, "Banggai"],
  [298, 112, "Bulukumba"],
  [299, 112, "Majalengka"],
  [300, 112, "Nias Selatan"],
  [301, 112, "Jakarta Selatan"],
  [302, 113, "Pamekasan"],
  [304, 113, "Kota Langsa"],
  [305, 114, "Rokan Hilir"],
  [306, 114, "Kapuas"],
  [307, 114, "Manggarai Barat"],
  [308, 114, "Asmat"],
  [309, 115, "Bandung Barat"],
  [310, 115, "Pasangkayu"],
  [311, 115, "Tebing Tinggi"],
  [312, 115, "Sukabumi 1"],
  [313, 116, "Bojonegoro"],
  [315, 116, "Kota Tasikmalaya"],
  [317, 117, "Karawang"],
  [318, 117, "Sanggau"],
  [319, 117, "Kota Sukabumi"],
  [320, 117, "Pemalang"],
  [322, 118, "Bangka Barat"],
  [323, 118, "Demak"],
  [324, 119, "Kepulauan Tanimbar"],
  [325, 119, "Kota Cirebon"],
  [326, 119, "Cianjur 1"],
  [327, 119, "Pagar Alam"],
  [329, 120, "Aceh Tengah"],
  [330, 120, "Wajo"],
  [331, 121, "Tarakan"],
  [333, 121, "Kendal"],
  [334, 121, "Kota Tegal"],
  [335, 122, "Buton"],
  [336, 122, "Bantul"],
  [337, 122, "Aceh Besar"],
  [338, 122, "Morowali Utara"],
  [339, 123, "Asahan"],
  [340, 123, "Barito Utara"],
  [341, 123, "Maluku Tengah"],
  [342, 123, "Bekasi 1"],
  [343, 124, "Poso"],
  [344, 124, "Kepulauan Siau Tagulandang Biaro"],
  [345, 124, "Kepulauan Talaud"],
  [346, 124, "Gresik"],
  [347, 125, "Purbalingga"],
  [349, 125, "Lebak"],
  [350, 125, "Bukittingi"],
  [351, 126, "Tolitoli"],
  [352, 126, "Mimika"],
  [353, 126, "Tojo Una Una"],
  [354, 126, "Mahakam Ulu"],
  [355, 127, "Karo"],
  [356, 127, "Kota Kediri"],
  [357, 127, "Halmahera Utara"],
  [358, 127, "Pandeglang"],
  [360, 128, "Deiyai"],
  [364, 130, "Kepulauan Yapen"],
  [367, 131, "Paniai"],
  [368, 131, "Gunungkidul"],
  [369, 132, "Sabang"],
  [371, 132, "Waropen"],
  [372, 133, "Sorong Selatan"],
  [373, 133, "Lanny Jaya"],
  [374, 133, "Karimun"],
  [375, 133, "Merangin"],
  [376, 134, "Sumedang"],
  [377, 134, "Tulang Bawang Barat"],
  [378, 134, "Gunungsitoli"],
  [379, 134, "Banggai Kepulauan"],
  [381, 135, "Boven Digoel"],
  [382, 135, "Maluku Tenggara"],
  [383, 135, "Aceh Timur"],
  [384, 136, "Indragiri Hulu"],
  [385, 136, "Lombok Barat"],
  [386, 136, "Wonogiri"],
  [388, 137, "Prabumulih"],
  [389, 137, "Ciamis"],
  [390, 137, "Kota Surakarta"],
  [391, 137, "Nganjuk"],
  [392, 138, "Tanggamus"],
  [393, 138, "Garut 1"],
  [394, 138, "Muko Muko"],
  [395, 138, "Ternate"],
  [396, 139, "Kabupaten Serang"],
  [397, 139, "Wakatobi"],
  [398, 139, "Kota Bogor"],
  [399, 139, "Jayapura"],
  [400, 140, "Banjarbaru"],
  [401, 140, "Labuhanbatu"],
  [402, 140, "Sumenep"],
  [403, 140, "Dumai"],
  [404, 141, "Banyuasin"],
  [405, 141, "Sampang"],
  [406, 141, "Ogan Komering Ulu"],
  [407, 141, "Malinau"],
  [408, 142, "Bandung 2"],
  [409, 142, "Natuna"],
  [410, 142, "Seluma"],
  [411, 142, "Pangkajene dan Kepulauan"],
  [412, 143, "Magetan"],
  [413, 143, "Sibolga"],
  [414, 143, "Belitung"],
  [415, 143, "Buol"],
  [416, 144, "Aceh Barat Daya"],
  [417, 144, "Lampung Utara"],
  [418, 144, "Pesisir Selatan"],
  [419, 144, "Aceh Selatan"],
  [420, 145, "Toraja Utara"],
  [421, 145, "Hulu Sungai Selatan"],
  [422, 145, "Kabupaten Kediri"],
  [423, 145, "Bengkulu Utara"],
  [424, 146, "Musi Banyuasin"],
  [425, 146, "Maros"],
  [426, 146, "Bone"],
  [427, 146, "Purwakarta"],
  [428, 147, "Tanjungbalai"],
  [429, 147, "Rembang"],
  [430, 147, "Barito Selatan"],
  [431, 147, "Puncak Jaya"],
  [433, 148, "Halmahera Selatan"],
  [434, 148, "Nduga"],
  [435, 148, "Sidenreng Rappang"],
  [436, 149, "Lombok Timur"],
  [437, 149, "Kepulauan Anambas"],
  [438, 149, "Gowa"],
  [439, 149, "Lumajang"],
  [440, 150, "Kupang"],
  [441, 150, "Boyolali"],
  [442, 150, "Polewali Mandar"],
  [443, 150, "Aceh Tenggara"],
  [444, 151, "Majene"],
  [445, 151, "Maluku Barat Daya"],
  [446, 151, "Badung"],
  [447, 151, "Kota Pekalongan"],
  [448, 152, "Pidie"],
  [450, 152, "Ogan Ilir"],
  [451, 153, "Tangerang Selatan"],
  [454, 154, "Cimahi"],
  [455, 154, "Rejang Lebong"],
  [456, 154, "Ngawi"],
  [457, 154, "Kotawaringin Timur"],
  [458, 155, "Cilacap"],
  [459, 155, "Sigi"],
  [460, 155, "Sarmi"],
  [461, 155, "Lhokseumawe"],
  [462, 156, "Bandung 1"],
  [463, 156, "Raja Ampat"],
  [464, 156, "Kota Malang"],
  [465, 156, "Kota Banjar"],
  [467, 157, "Lamongan"],
  [468, 157, "Lahat"],
  [469, 158, "Sumba Barat Daya"],
  [470, 158, "Grobogan"],
  [471, 158, "Kepulauan Meranti"],
  [472, 158, "Payakumbuh"],
  [474, 159, "Klungkung"],
  [476, 159, "Bengkulu Tengah"],
  [477, 160, "Buleleng"],
  [478, 160, "Kutai Barat"],
  [479, 160, "Lampung Selatan"],
  [480, 160, "Morowali"],
  [481, 161, "Penajam Paser Utara"],
  [482, 161, "Banyuwangi"],
  [483, 161, "Kota Batu"],
  [484, 161, "Tolikara"],
  [485, 162, "Sumbawa"],
  [486, 162, "Bogor 4"],
  [487, 162, "Bangka Tengah"],
  [488, 162, "Maybrat"],
  [489, 163, "Nunukan"],
  [490, 163, "Donggala"],
  [492, 164, "Kota Bekasi"],
  [494, 164, "Palopo"],
];

const lokasiKPPG2 = kppg2.map(
  ([noLampiran, halamanPDF, wilayah]) =>
    createLocation({
      noLampiran,
      halamanPDF,

      nama:
        `KPPG Kelas II ${wilayah} | ` +
        `Subbagian Tata Usaha KPPG Kelas II ${wilayah}`,

      wilayah,

      pendidikan: pendidikanKPPG2,

      jumlah: 3,
    })
);

/* ========================================
   LOKASI INSPEKTORAT
======================================== */

const lokasiInspektorat = createLocation({
  noLampiran: 453,

  halamanPDF: 153,

  nama:
    "Inspektorat Utama | Sekretariat Inspektorat Utama",

  wilayah: "Kantor Pusat",

  pendidikan: pendidikanInspektorat,

  jumlah: 5,

  disabilitas: 1,
});

/* ========================================
   LOKASI MANGGALA INFORMATIKA
======================================== */

const lokasiManggala = [
  createLocation({
    noLampiran: 28,

    halamanPDF: 26,

    nama: "Pusat Data dan Sistem Informasi",

    wilayah: "Kantor Pusat",

    pendidikan: pendidikanManggala,

    jumlah: 3,
  }),
];

/* ========================================
   LOKASI PENELAAH TEKNIS KEBIJAKAN
======================================== */

const lokasiPenelaah = [
  ...lokasiKPPG1,
  ...lokasiKPPG2,
  lokasiInspektorat,
].sort(
  (a, b) => a.noLampiran - b.noLampiran
);

/* ========================================
   QUOTA HELPER

   Null = belum diketahui, bukan nol.
======================================== */

function sumQuota(items, field) {
  if (items.some((item) => item[field] == null)) {
    return null;
  }

  return items.reduce(
    (sum, item) => sum + item[field],
    0
  );
}

/* ========================================
   POSITION GENERATOR
======================================== */

function createPosition(
  id,
  nama,
  lokasi,
  jumlahKeseluruhan
) {
  return {
    id,
    nama,

    kode: null,

    eligible: true,

    pendidikan: [
      ...new Set(
        lokasi.flatMap((item) => item.pendidikan)
      ),
    ],

    jumlah: sumQuota(lokasi, "jumlah"),

    jumlahKeseluruhan,

    umum: sumQuota(lokasi, "umum"),

    disabilitas: sumQuota(lokasi, "disabilitas"),

    papua: sumQuota(lokasi, "papua"),

    cumLaude: 0,

    ipkMin: 3.0,

    usiaMin: 18,
    usiaMax: 35,

    ipkPerFormasi:
      id === "penelaah-teknis-kebijakan"
        ? {
            umum: 3.0,
            disabilitas: 2.75,
            papua: 2.75,
          }
        : {
            umum: 3.0,
          },

    penghasilanMin: null,
    penghasilanMax: null,

    lokasi,

    catatanPendidikan:
      "Daftar pendidikan merupakan gabungan seluruh lokasi yang sesuai. Periksa kualifikasi pendidikan pada masing-masing unit penempatan.",
  };
}

/* ========================================
   JABATAN
======================================== */

const posisi = [
  {
    ...createPosition(
      "manggala-informatika-ahli-pertama",

      "Manggala Informatika Ahli Pertama",

      lokasiManggala,

      3
    ),

    deskripsi:
      "Melaksanakan fungsi tata kelola dan pengelolaan keamanan informasi sesuai kompetensi jabatan.",
  },

  {
    ...createPosition(
      "penelaah-teknis-kebijakan",

      "Penelaah Teknis Kebijakan",

      lokasiPenelaah,

      1329
    ),
  },
];

/* ========================================
   DOCUMENT HELPER
======================================== */

const doc = (
  nama,
  keterangan,
  status = "confirmed",
  wajib = true,
  url
) => ({
  nama,
  keterangan,
  status,
  wajib,
  ...(url ? { url } : {}),
});

const pending = (nama) =>
  doc(
    nama,
    "Rincian persyaratan dan format menunggu pengumuman lanjutan.",
    "pending",
    null
  );

/* ========================================
   MAIN DATA
======================================== */

const bgn = {
  id: "bgn",
  slug: "bgn",

  nama: "Badan Gizi Nasional",

  singkatan: "BGN",

  jenis: "Lembaga Pemerintah",

  tahun: 2026,

  seleksi: "CPNS",

  pendidikan: "S-1 Teknik Informatika",

  eligible: true,

  status: "eligible",

  website: portal,

  rekrutmen: portal,

  logoUrl: null,

  sumber: {
    nomor: "001/PANSELNAS.BGN/XI/2026",

    tanggal: "27 November 2026",

    url: portal,

    catatan:
      "Pengumuman Seleksi Pengadaan CPNS Badan Gizi Nasional Tahun Anggaran 2026 sebanyak 167 halaman. URL langsung PDF belum diverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: sumQuota(posisi, "jumlah"),

  totalUmum: sumQuota(posisi, "umum"),

  totalDisabilitas: sumQuota(posisi, "disabilitas"),

  totalCumLaude: 0,

  totalPapua: sumQuota(posisi, "papua"),

  totalInstansiKeseluruhan: 1618,

  totalJabatanKeseluruhan: 15,

  statistikKeseluruhan: {
    umum: 1563,

    disabilitas: 33,

    cumLaude: 16,

    papua: 6,

    jumlah: 1618,
  },

  catatanKuota:
    "1.091 kebutuhan pada 363 baris alokasi yang secara eksplisit menerima S-1 Teknik Informatika. Kuota berlaku bersama untuk seluruh program studi yang diterima. Pembagian jenis kebutuhan umum dan Papua pada beberapa subunit belum dapat ditentukan secara pasti.",

  posisi,

  /* ========================================
     JABATAN REFERENSI
     TIDAK DIHITUNG
  ======================================== */

  jabatanTerkait: [
    {
      id: "pranata-komputer-ahli-pertama",

      nama: "Pranata Komputer Ahli Pertama",

      eligible: false,

      jumlah: 26,

      pendidikan: [
        "S-1 Ilmu Komputer",
        "S-1 Informatika",
        "S-1 Sistem Informasi",
        "S-1 Teknik Komputer",
        "S-1 Teknologi Informasi",
        "D-IV Informatika",
        "D-IV Teknik Komputer",
        "D-IV Teknologi Informasi",
        "D-IV Teknologi Rekayasa Perangkat Lunak",
      ],

      lokasi: [],

      catatan:
        "Tidak mencantumkan S-1 Teknik Informatika secara eksplisit.",
    },

    {
      id: "sandiman-ahli-pertama",

      nama: "Sandiman Ahli Pertama",

      eligible: false,

      jumlah: 1,

      pendidikan: [
        "S-1 Ilmu Komputer",
        "S-1 Informatika",
        "S-1 Rekayasa Keamanan Siber",
        "S-1 Teknik Elektro",
        "S-1 Teknik Komputer",
        "S-1 Teknologi Informasi",
        "D-IV Informatika",
        "D-IV Keamanan Sistem Informasi",
        "D-IV Teknik Komputer",
        "D-IV Teknologi Informasi",
      ],

      lokasi: [],

      catatan:
        "Tidak mencantumkan S-1 Teknik Informatika secara eksplisit.",
    },
  ],

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia yang bertakwa kepada Tuhan Yang Maha Esa serta setia kepada Pancasila, UUD 1945, dan NKRI.",

    "Berusia minimal 18 tahun dan maksimal 35 tahun 0 bulan 0 hari ketika menyelesaikan pendaftaran SSCASN.",

    "Tidak pernah dijatuhi pidana penjara dua tahun atau lebih berdasarkan putusan pengadilan yang berkekuatan hukum tetap.",

    "Tidak memiliki riwayat pemberhentian sebagaimana dilarang dalam Bab II.A.d pengumuman.",

    "Tidak berkedudukan sebagai CPNS, PNS, prajurit TNI, atau anggota Polri.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Memiliki ijazah S-1 atau D-IV sesuai kualifikasi pendidikan pada unit penempatan yang dilamar.",

    "Ijazah wajib sudah dimiliki pada saat pendaftaran. Surat Keterangan Lulus dan ijazah sementara tidak berlaku.",

    "Perguruan tinggi dan program studi terakreditasi minimal B/Baik Sekali oleh BAN-PT atau LAM pada saat kelulusan.",

    "Lulusan perguruan tinggi luar negeri memiliki dokumen kesetaraan pendidikan dari kementerian berwenang.",

    "Memiliki IPK minimal 3,00 dari skala 4,00 untuk kebutuhan umum.",

    "Memiliki IPK minimal 2,75 bagi pelamar kebutuhan khusus penyandang disabilitas dan Putra/Putri Papua.",

    "Sehat jasmani dan rohani sesuai persyaratan jabatan yang dilamar.",

    "Tidak sedang mengikuti seleksi pengadaan ASN lainnya.",

    "Tidak sedang dalam proses pengusulan penetapan nomor induk pegawai ASN.",

    "Bersedia ditempatkan pada seluruh satuan kerja atau unit di lingkungan Badan Gizi Nasional sesuai ketentuan instansi.",

    "Seluruh data dan dokumen yang diberikan harus benar.",

    "Tidak terlibat dalam organisasi kemasyarakatan yang dinyatakan terlarang oleh pemerintah.",

    "Tidak mengajukan pindah antarsatuan kerja BGN maupun pindah instansi karena alasan pribadi selama minimal lima tahun sejak diangkat sebagai CPNS.",

    "Pelamar kebutuhan khusus disabilitas mampu mengoperasikan komputer dan sarana kerja sesuai tugas jabatan.",
  ],

  /* ========================================
     PERSYARATAN AKADEMIK
  ======================================== */

  akademik: {
    umum: {
      ipkMin: 3.0,

      skalaIPK: 4.0,

      akreditasi:
        "Perguruan tinggi dan program studi minimal B/Baik Sekali.",
    },

    disabilitas: {
      ipkMin: 2.75,

      skalaIPK: 4.0,
    },

    papua: {
      ipkMin: 2.75,

      skalaIPK: 4.0,
    },

    cumLaude: {
      ipkMin: 3.0,

      akreditasi: "A/Unggul",

      catatan:
        "Tidak terdapat kebutuhan khusus cum laude pada kedua jabatan yang sesuai S-1 Teknik Informatika.",
    },
  },

  /* ========================================
     DOKUMEN PRA-SKD
     BAB III
  ======================================== */

  praSKD: [
    doc(
      "NIK dan Nomor Kartu Keluarga",

      "Digunakan untuk registrasi akun SSCASN. Pelamar menggunakan NIK dan nomor KK atau NIK kepala keluarga."
    ),

    doc(
      "Swafoto dan Verifikasi Wajah",

      "Menggunakan pakaian formal dan sopan dengan pencahayaan yang cukup. Verifikasi wajah mengikuti ketentuan SSCASN."
    ),

    doc(
      "Autentikasi Multifaktor (MFA)",

      "Aktifkan autentikasi multifaktor melalui aplikasi authenticator dan kode OTP sesuai petunjuk SSCASN."
    ),

    doc(
      "Kartu Informasi Akun",

      "Cetak setelah seluruh proses pembuatan akun selesai."
    ),

    doc(
      "Surat Pernyataan Diri SSCASN",

      "Dokumen yang dihasilkan SSCASN dan telah memuat surat lamaran. Ditandatangani menggunakan pena hitam serta dibubuhi meterai elektronik atau meterai tempel Rp10.000.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Surat Pernyataan Kesediaan Penempatan",

      "Menggunakan format resmi BGN, diketik menggunakan komputer, ditandatangani dan dibubuhi meterai elektronik atau meterai tempel Rp10.000.",

      "confirmed",
      true,
      portal
    ),

    doc(
      "Transkrip Nilai Asli",

      "Scan seluruh halaman transkrip asli. Tidak menggunakan draf, transkrip sementara, atau hasil legalisasi."
    ),

    doc(
      "KTP atau Surat Perekaman Kependudukan",

      "Diunggah apabila diperlukan untuk verifikasi alternatif oleh SSCASN.",

      "conditional",
      null
    ),

    doc(
      "Bukti Akreditasi Perguruan Tinggi dan Program Studi",

      "Bukti akreditasi BAN-PT atau LAM pada saat kelulusan. Diunggah apabila tidak dapat diverifikasi otomatis oleh SSCASN.",

      "conditional",
      null
    ),

    doc(
      "Ijazah Asli",

      "Wajib sudah dimiliki pada saat mendaftar. Bab III.B.7 menetapkan unggahan ijazah pada tahap pengisian DRH.",

      "prepare",
      null
    ),

    doc(
      "Riwayat Pekerjaan",

      "Diisi apabila pelamar memiliki pengalaman kerja.",

      "conditional",
      null
    ),

    doc(
      "Kartu Pendaftaran SSCASN",

      "Unduh setelah mengakhiri proses pendaftaran."
    ),

    doc(
      "Kartu Peserta SKD",

      "Disiapkan setelah dinyatakan lulus seleksi administrasi sesuai pengumuman pemanggilan."
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Surat Keterangan Dokter",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Surat dari dokter rumah sakit pemerintah yang menjelaskan jenis dan derajat disabilitas pelamar.",
    },

    {
      nama: "Video Aktivitas Sehari-hari",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video singkat aktivitas sesuai jabatan yang dilamar. Tautan video dicantumkan melalui SSCASN.",
    },

    {
      nama: "Akta Kelahiran atau Surat Keterangan Lahir",

      kategori: "Putra/Putri Papua",

      keterangan:
        "Dokumen kelahiran sesuai ketentuan kebutuhan khusus Papua.",
    },

    {
      nama: "Surat Keterangan Kepala Desa atau Kepala Suku",

      kategori: "Putra/Putri Papua",

      keterangan:
        "Dokumen pendukung sesuai persyaratan Bab II.C pengumuman.",
    },

    {
      nama: "Surat Penyetaraan Ijazah",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Dokumen penyetaraan pendidikan dari kementerian yang berwenang.",
    },

    {
      nama: "Dokumen Konversi IPK",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Dokumen konversi IPK sesuai ketentuan pendaftaran.",
    },
  ],

  /* ========================================
     KETENTUAN UNGGAH DOKUMEN
  ======================================== */

  ketentuanUnggah: [
    "Dokumen persyaratan diunggah dalam format PDF.",

    "Dokumen merupakan hasil pindai berkas asli berwarna.",

    "Dokumen bukan hasil fotokopi.",

    "Seluruh halaman dokumen harus lengkap.",

    "Dokumen harus terbaca jelas dan tidak rusak.",

    "Surat pernyataan menggunakan meterai Rp10.000 sesuai ketentuan.",

    "Kesalahan data atau dokumen dapat menyebabkan tidak lulus administrasi.",
  ],

  catatanDokumen:
    "BGN mewajibkan dua surat berbeda, yaitu Surat Pernyataan Diri SSCASN dan Surat Pernyataan Kesediaan Penempatan. Ijazah wajib dimiliki ketika mendaftar, sedangkan unggahan ijazah disebutkan pada tahap DRH.",

  /* ========================================
     TOEFL / IELTS
  ======================================== */

  bahasaInggris: {
    wajib: false,

    status: "notSpecified",

    tahap: null,

    jenisSertifikat: null,

    masaPenerbitan: null,

    scores: [],

    catatan:
      "Sertifikat TOEFL, IELTS, TOEIC, atau sertifikat kemampuan bahasa Inggris lainnya tidak tercantum sebagai persyaratan pada pengumuman awal CPNS BGN 2026.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    doc(
      "Pemilihan Titik Lokasi SKB CAT",

      "Pemilihan lokasi SKB CAT oleh peserta dijadwalkan pada 18–20 Maret 2027.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Kartu Peserta SKB",

      "Siapkan berdasarkan pengumuman daftar peserta, waktu dan tempat SKB pada 24–29 Maret 2027.",

      "prepare",
      null
    ),

    doc(
      "Identitas Diri",

      "Siapkan identitas asli sesuai tata tertib pelaksanaan SKB.",

      "prepare",
      null
    ),

    pending("Dokumen Tambahan SKB"),
  ],

  /* ========================================
     DOKUMEN PASCA-SKB
     BAB III.B.7
  ======================================== */

  pascaSKB: [
    doc(
      "Daftar Riwayat Hidup (DRH)",

      "Pengisian DRH untuk penetapan NIP dijadwalkan pada 3–17 Mei 2027 setelah dinyatakan lulus akhir.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Ijazah Asli",

      "Wajib diunggah pada tahap pengisian DRH."
    ),

    doc(
      "Pasfoto",

      "Wajib diunggah pada tahap pengisian DRH. Format mengikuti pengumuman lanjutan."
    ),

    doc(
      "Surat Keterangan Sehat Jasmani",

      "Wajib diunggah saat pengisian DRH melalui SSCASN."
    ),

    doc(
      "Surat Keterangan Sehat Rohani",

      "Wajib diunggah saat pengisian DRH melalui SSCASN."
    ),

    doc(
      "Surat Keterangan Bebas NAPZA",

      "Wajib diunggah saat pengisian DRH melalui SSCASN."
    ),

    doc(
      "Surat Keterangan Catatan Kepolisian (SKCK)",

      "Wajib dipenuhi setelah dinyatakan lulus akhir dan diunggah saat pengisian DRH."
    ),

    pending(
      "Surat Pernyataan Pemberkasan"
    ),

    pending(
      "Transkrip Nilai Asli (apabila diminta kembali)"
    ),
  ],

  catatanPemberkasan:
    "Bab III.B.7 secara eksplisit mencantumkan ijazah, pasfoto, surat sehat jasmani, surat sehat rohani, surat bebas NAPZA, dan SKCK sebagai dokumen pemberkasan DRH. Ketentuan penerbit, format dan masa berlaku mengikuti pengumuman lanjutan.",

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: null,

    metode: "Computer Assisted Test (CAT BKN)",

    durasiMenit: 100,

    durasiDisabilitasNetra: 130,

    jumlahSoal: 110,

    nilaiMaksimal: 550,

    jadwal: "2–21 Februari 2027",

    pengumuman: "1–7 Maret 2027",

    dasarHukum:
      "Keputusan Menteri PANRB Nomor 674 Tahun 2026",

    /* ======================================
       PASSING GRADE
    ====================================== */

    passingGrade: {
      umum: {
        TWK: 65,

        TIU: 80,

        TKP: 166,
      },

      disabilitas: {
        kumulatif: 286,

        TIU: 60,
      },

      papua: {
        kumulatif: 286,

        TIU: 60,
      },
    },

    passingGradeInstansi: {
      cumLaude: {
        kumulatif: 311,

        TIU: 85,
      },
    },

    maksimalPesertaSKB:
      "Peserta SKB paling banyak tiga kali jumlah kebutuhan jabatan setelah memenuhi nilai ambang batas sesuai jenis kebutuhan dan memperoleh peringkat terbaik.",

    /* ======================================
       MATERI SKD
    ====================================== */

    materi: [
      "TWK: 30 soal, nilai maksimal 150",

      "TIU: 35 soal, nilai maksimal 175",

      "TKP: 45 soal, nilai maksimal 225",
    ],

    pembobotan: {
      TWK: {
        benar: 5,
        salah: 0,
        kosong: 0,
      },

      TIU: {
        benar: 5,
        salah: 0,
        kosong: 0,
      },

      TKP: {
        minimum: 1,
        maksimum: 5,
        kosong: 0,
      },
    },

    /* ======================================
       NILAI SKD 2024
    ====================================== */

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Menggunakan NIK yang sama dengan pendaftaran CPNS tahun 2024.",

        "Menggunakan jenjang pendidikan yang sama dengan seleksi tahun 2024.",

        "Dapat melamar pada jabatan atau instansi yang sama maupun berbeda.",

        "Memenuhi nilai ambang batas SKD 2026 sesuai jenis kebutuhan yang dilamar.",

        "Dinyatakan lulus seleksi administrasi CPNS 2026.",

        "Pelamar yang menggunakan nilai SKD 2024 tidak mengikuti SKD 2026.",

        "Pelamar yang mengikuti SKD 2026 menggunakan nilai hasil SKD tahun 2026.",

        "Nilai SKD 2026 dapat digunakan pada pengadaan PNS berikutnya sesuai ketentuan.",
      ],
    },
  },

  /* ========================================
     SELEKSI KOMPETENSI BIDANG
  ======================================== */

  skb: {
    bobot: null,

    metode: "Computer Assisted Test (CAT BKN)",

    durasiMenit: 90,

    durasiDisabilitasNetra: 120,

    jumlahSoal: null,

    nilaiMaksimal: null,

    komponen: [
      {
        nama: "SKB CAT BKN",

        bobot: null,

        bobotAkhir: null,

        jadwal: "30 Maret – 6 April 2027",
      },
    ],

    tipeSoal: [
      {
        nama: "Materi Dominan Perhitungan",

        jumlahSoal: 80,

        nilaiMaksimal: 400,
      },

      {
        nama: "Materi Tidak Dominan Perhitungan",

        jumlahSoal: 100,

        nilaiMaksimal: 500,
      },
    ],

    pembobotan: {
      benar: 5,

      salah: 0,

      kosong: 0,
    },

    jadwalNonCAT:
      "3–12 April 2027 (tercantum pada timeline, penerapan untuk kedua jabatan belum dirinci)",

    passingGradePsikotes: null,

    materiTeknis: [],

    materiAkademik: [],

    materiPsikotes: [],

    materiWawancara: [],

    catatan:
      "SKB menggunakan CAT BKN selama 90 menit atau 120 menit bagi peserta disabilitas sensorik netra pada kebutuhan khusus. Jumlah soal terdiri dari 80 soal untuk materi dominan perhitungan atau 100 soal untuk materi lainnya. Jumlah soal spesifik masing-masing jabatan dan bobot integrasi SKD/SKB belum disebutkan secara eksplisit. Jadwal Non-CAT terdapat dalam timeline, tetapi penerapannya pada kedua jabatan belum dirinci.",
  },

  /* ========================================
     TIMELINE BGN
     27 TAHAPAN
  ======================================== */

  timeline: [
    [
      "Pengumuman Seleksi",
      "2026-11-25",
      "2026-12-09",
    ],

    [
      "Pendaftaran Seleksi",
      "2026-11-27",
      "2026-12-21",
    ],

    [
      "Seleksi Administrasi",
      "2026-11-27",
      "2027-01-04",
    ],

    [
      "Pengumuman Hasil Seleksi Administrasi",
      "2027-01-05",
      "2027-01-08",
    ],

    [
      "Masa Sanggah Administrasi",
      "2027-01-09",
      "2027-01-11",
    ],

    [
      "Jawab Sanggah Administrasi",
      "2027-01-09",
      "2027-01-13",
    ],

    [
      "Pengumuman Pasca Masa Sanggah",
      "2027-01-14",
      "2027-01-16",
    ],

    [
      "Pemetaan Lokasi SKD CPNS",
      "2027-01-17",
      "2027-01-22",
    ],

    [
      "Penjadwalan SKD CPNS",
      "2027-01-23",
      "2027-01-26",
    ],

    [
      "Pengumuman Daftar Peserta, Waktu dan Tempat SKD",
      "2027-01-27",
      "2027-02-01",
    ],

    [
      "Pelaksanaan SKD CPNS",
      "2027-02-02",
      "2027-02-21",
    ],

    [
      "Pengolahan Nilai SKD CPNS",
      "2027-02-17",
      "2027-02-28",
    ],

    [
      "Pengumuman Hasil SKD CPNS",
      "2027-03-01",
      "2027-03-07",
    ],

    [
      "Pemetaan Titik Lokasi SKB CAT",
      "2027-03-16",
      "2027-03-17",
    ],

    [
      "Pemilihan Titik Lokasi SKB CAT oleh Peserta",
      "2027-03-18",
      "2027-03-20",
    ],

    [
      "Penjadwalan SKB CAT",
      "2027-03-21",
      "2027-03-23",
    ],

    [
      "Pengumuman Daftar Peserta, Waktu dan Tempat SKB",
      "2027-03-24",
      "2027-03-29",
    ],

    [
      "Pelaksanaan SKB CAT",
      "2027-03-30",
      "2027-04-06",
    ],

    [
      "Pelaksanaan SKB Non-CAT",
      "2027-04-03",
      "2027-04-12",
    ],

    [
      "Integrasi Nilai SKD dan SKB",
      "2027-04-13",
      "2027-04-17",
    ],

    [
      "Pengumuman Hasil CPNS",
      "2027-04-15",
      "2027-04-20",
    ],

    [
      "Masa Sanggah Hasil Akhir",
      "2027-04-21",
      "2027-04-23",
    ],

    [
      "Jawab Sanggah Hasil Akhir",
      "2027-04-21",
      "2027-04-24",
    ],

    [
      "Pengolahan Seleksi Hasil Sanggah",
      "2027-04-25",
      "2027-04-28",
    ],

    [
      "Pengumuman Pasca Masa Sanggah",
      "2027-04-29",
      "2027-05-02",
    ],

    [
      "Pengisian DRH NIP CPNS",
      "2027-05-03",
      "2027-05-17",
    ],

    [
      "Usul Penetapan NIP CPNS",
      "2027-05-08",
      "2027-05-22",
    ],
  ].map(([title, start, end]) => ({
    title,
    start,
    end,
  })),

  /* ========================================
     DOKUMEN EKSTERNAL
  ======================================== */

  dokumen: [
    {
      title:
        "Pengumuman Seleksi CPNS Badan Gizi Nasional 2026",

      type: "Portal Pengumuman",

      url: portal,
    },

    {
      title:
        "Lampiran Rincian Jabatan, Kualifikasi Pendidikan dan Lokasi Penempatan",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title:
        "Format Surat Pernyataan Kesediaan Penempatan",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title: "Surat Pernyataan Diri SSCASN",

      type: "Portal",

      url: sscasn,
    },

    {
      title: "Portal Pendaftaran SSCASN",

      type: "Portal",

      url: sscasn,
    },

    {
      title: "Website Resmi Badan Gizi Nasional",

      type: "Portal",

      url: portal,
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: "cpns@bgn.go.id",

    telepon: "+62 888-0894-6045",

    whatsapp: null,

    telegram: null,

    jamLayanan: null,

    instagram: null,

    twitter: null,

    pengaduan: null,

    catatan:
      "Nomor helpdesk tercantum pada halaman 20 pengumuman. Kanal komunikasi spesifik tidak dirinci.",
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pendaftaran dan seluruh tahapan seleksi CPNS Badan Gizi Nasional tidak dipungut biaya.",

    "Pelamar hanya dapat memilih satu instansi dan satu jenis formasi jabatan.",

    "Pelamar wajib memastikan kesesuaian kualifikasi pendidikan dengan unit penempatan yang dipilih.",

    "Kesalahan dalam pengisian data dan pengunggahan dokumen dapat menyebabkan gugur pada seleksi administrasi.",

    "Masa sanggah bukan kesempatan untuk mengganti atau melengkapi dokumen persyaratan.",

    "Peserta yang tidak mengikuti tahapan seleksi sesuai ketentuan dinyatakan gugur.",

    "Data atau dokumen yang tidak benar dapat menyebabkan pembatalan kelulusan maupun pengangkatan sebagai CPNS.",

    "Biaya transportasi dan akomodasi selama mengikuti seleksi ditanggung peserta.",

    "Kelulusan akhir mengikuti integrasi nilai SKD dan SKB berdasarkan jabatan, jenis kebutuhan dan unit penempatan.",

    "Pengunduran diri setelah kelulusan akhir atau persetujuan NIP dikenai sanksi sesuai peraturan yang berlaku.",

    "Pelamar wajib bersedia mengabdi dan tidak mengajukan pindah karena alasan pribadi selama minimal lima tahun sejak diangkat sebagai CPNS.",

    "Jadwal seleksi dapat berubah sewaktu-waktu. Pantau SSCASN dan website resmi BGN.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "Terdapat 363 entri alokasi penempatan, terdiri dari 323 KPPG Kelas II, 38 KPPG Kelas I, satu Sekretariat Inspektorat Utama, dan satu Pusat Data dan Sistem Informasi. Enam entri Bagian Umum dan Ketatausahaan KPPG Kelas I wilayah Papua memiliki total 18 kebutuhan gabungan yang belum dirinci pembagian umum dan Papua.",

  catatanKelayakan:
    "S-1 Teknik Informatika diterima secara eksplisit pada Manggala Informatika Ahli Pertama dan Penelaah Teknis Kebijakan. Pranata Komputer Ahli Pertama dan Sandiman Ahli Pertama tidak dihitung karena tidak mencantumkan kualifikasi persis S-1 Teknik Informatika.",
};

/* ========================================
   EXPORT
======================================== */

export default bgn;
