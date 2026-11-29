
const portal = "https://casn.kehutanan.go.id/";
const pengumuman = `${portal}pengumuman.html`;
const sscasn = "https://sscasn.bkn.go.id/";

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

/* ========================================
   UNIT PENEMPATAN
======================================== */

const unit = [
  "BADAN PENYULUHAN DAN PENGEMBANGAN SUMBER DAYA MANUSIA",
  "BALAI PENYULUHAN DAN PENGEMBANGAN SUMBER DAYA MANUSIA WILAYAH I",
  "SUBBAGIAN TATA USAHA",
  "BALAI PENYULUHAN DAN PENGEMBANGAN SUMBER DAYA MANUSIA WILAYAH V",
  "PUSAT PENGEMBANGAN GENERASI PELESTARI HUTAN",
  "PUSAT PENYULUHAN KEHUTANAN",
  "SEKOLAH MENENGAH KEJURUAN KEHUTANAN NEGERI KADIPATEN",
  "SEKOLAH MENENGAH KEJURUAN KEHUTANAN NEGERI MAKASSAR",
  "SEKOLAH MENENGAH KEJURUAN KEHUTANAN NEGERI PEKANBARU",
  "SEKOLAH MENENGAH KEJURUAN KEHUTANAN NEGERI SAMARINDA",
  "SEKRETARIAT BADAN PENYULUHAN DAN PENGEMBANGAN SUMBER DAYA MANUSIA",
  "BAGIAN KEUANGAN, SUMBER DAYA MANUSIA, ORGANISASI DAN TATA LAKSANA",
  "DIREKTORAT JENDERAL KONSERVASI SUMBER DAYA ALAM DAN EKOSISTEM",
  "BALAI BESAR KONSERVASI SUMBER DAYA ALAM JAWA BARAT",
  "BAGIAN TATA USAHA",
  "BALAI BESAR KONSERVASI SUMBER DAYA ALAM JAWA TIMUR",
  "BALAI BESAR KONSERVASI SUMBER DAYA ALAM PAPUA",
  "BALAI BESAR KONSERVASI SUMBER DAYA ALAM PAPUA BARAT DAYA",
  "BALAI BESAR KONSERVASI SUMBER DAYA ALAM RIAU",
  "BALAI BESAR KONSERVASI SUMBER DAYA ALAM SUMATERA UTARA",
  "BALAI BESAR TAMAN NASIONAL BETUNG KERIHUN DAN DANAU SENTARUM",
  "BALAI BESAR TAMAN NASIONAL BROMO TENGGER SEMERU",
  "BALAI BESAR TAMAN NASIONAL GUNUNG GEDE PANGRANGO",
  "BALAI BESAR TAMAN NASIONAL GUNUNG LEUSER",
  "BALAI BESAR TAMAN NASIONAL KERINCI SEBLAT",
  "BALAI BESAR TAMAN NASIONAL LORE LINDU",
  "BALAI BESAR TAMAN NASIONAL TELUK CENDRAWASIH",
  "BALAI KONSERVASI SUMBER DAYA ALAM JAMBI",
  "BALAI KONSERVASI SUMBER DAYA ALAM JAWA TENGAH",
  "BALAI KONSERVASI SUMBER DAYA ALAM KALIMANTAN BARAT",
  "BALAI KONSERVASI SUMBER DAYA ALAM KALIMANTAN SELATAN",
  "BALAI KONSERVASI SUMBER DAYA ALAM KALIMANTAN TENGAH",
  "BALAI KONSERVASI SUMBER DAYA ALAM KALIMANTAN TIMUR",
  "BALAI KONSERVASI SUMBER DAYA ALAM NUSA TENGGARA BARAT",
  "BALAI KONSERVASI SUMBER DAYA ALAM SULAWESI TENGAH",
  "BALAI KONSERVASI SUMBER DAYA ALAM SUMATERA BARAT",
  "BALAI KONSERVASI SUMBER DAYA ALAM SUMATERA SELATAN",
  "BALAI KONSERVASI SUMBER DAYA ALAM YOGYAKARTA",
  "BALAI TAMAN NASIONAL ALAS PURWO",
  "BALAI TAMAN NASIONAL BALI BARAT",
  "BALAI TAMAN NASIONAL BALURAN",
  "BALAI TAMAN NASIONAL BANTIMURUNG BULUSARAUNG",
  "BALAI TAMAN NASIONAL BATANG GADIS",
  "BALAI TAMAN NASIONAL BERBAK DAN SEMBILANG",
  "BALAI TAMAN NASIONAL BOGANI NANI WARTABONE",
  "BALAI TAMAN NASIONAL BUKIT DUA BELAS",
  "BALAI TAMAN NASIONAL GUNUNG CIREMAI",
  "BALAI TAMAN NASIONAL GUNUNG HALIMUN SALAK",
  "BALAI TAMAN NASIONAL GUNUNG MERBABU",
  "BALAI TAMAN NASIONAL GUNUNG PALUNG",
  "BALAI TAMAN NASIONAL GUNUNG RINJANI",
  "BALAI TAMAN NASIONAL KARIMUNJAWA",
  "BALAI TAMAN NASIONAL KELIMUTU",
  "BALAI TAMAN NASIONAL KEPULAUAN SERIBU",
  "BALAI TAMAN NASIONAL KEPULAUAN TOGEAN",
  "BALAI TAMAN NASIONAL KOMODO",
  "BALAI TAMAN NASIONAL KUTAI",
  "BALAI TAMAN NASIONAL LORENTZ",
  "BALAI TAMAN NASIONAL MANUPEU TANAH DARU DAN LAIWANGI WANGGAMETI",
  "BALAI TAMAN NASIONAL MANUSELA",
  "BALAI TAMAN NASIONAL RAWA AOPA WATUMOHAI",
  "BALAI TAMAN NASIONAL SIBERUT",
  "BALAI TAMAN NASIONAL TAKA BONE RATE",
  "BALAI TAMAN NASIONAL TAMBORA",
  "BALAI TAMAN NASIONAL TESSO NILO",
  "BALAI TAMAN NASIONAL WAKATOBI",
  "BALAI TAMAN NASIONAL WASUR",
  "DIREKTORAT PEMULIHAN EKOSISTEM DAN BINA AREAL PRESERVASI",
  "DIREKTORAT PERENCANAAN KONSERVASI",
  "SEKRETARIAT DIREKTORAT JENDERAL KONSERVASI SUMBER DAYA ALAM DAN EKOSISTEM",
  "BAGIAN KEUANGAN, SUMBER DAYA MANUSIA, ORGANISASI, DAN TATA LAKSANA",
  "DIREKTORAT JENDERAL PENEGAKAN HUKUM KEHUTANAN",
  "BALAI PENEGAKAN HUKUM KEHUTANAN WILAYAH JAWA, BALI, DAN NUSA TENGGARA",
  "BALAI PENEGAKAN HUKUM KEHUTANAN WILAYAH KALIMANTAN",
  "BALAI PENEGAKAN HUKUM KEHUTANAN WILAYAH MALUKU DAN PAPUA",
  "BALAI PENEGAKAN HUKUM KEHUTANAN WILAYAH SUMATERA",
  "BALAI PENGENDALIAN KEBAKARAN HUTAN WILAYAH KALIMANTAN",
  "BALAI PENGENDALIAN KEBAKARAN HUTAN WILAYAH MALUKU DAN PAPUA",
  "DIREKTORAT PENDAYAGUNAAN SUMBER DAYA DAN PENGAMANAN HUTAN",
  "DIREKTORAT PENGENDALIAN KEBAKARAN HUTAN",
  "DIREKTORAT PENINDAKAN PIDANA KEHUTANAN",
  "SEKRETARIAT DIREKTORAT JENDERAL PENEGAKAN HUKUM KEHUTANAN",
  "DIREKTORAT JENDERAL PENGELOLAAN DAERAH ALIRAN SUNGAI DAN REHABILITASI HUTAN",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI ASAHAN BARUMUN",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI BATANGHARI",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI BENAIN NOELMINA",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI BONE LIMBOTO",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI CIMANUK CITANDUY",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI DODOKAN MOYOSARI",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI INDRAGIRI ROKAN",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI JENEBERANG SADDANG",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI KAHAYAN",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI KAPUAS",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI KARAMA",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI KETAHUN",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI MAHAKAM BERAU",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI MEMBERAMO",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI MUSI",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI PEMALI JRATUN",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI SEI JANG DURIANGKANG",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI UNDA ANYAR",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI WAEHAPU BATU MERAH",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI WAMPU SEI ULAR",
  "BALAI PENGELOLAAN DAERAH ALIRAN SUNGAI WAY SEPUTIH WAY SEKAMPUNG",
  "DIREKTORAT REHABILITASI MANGROVE",
  "SEKRETARIAT DIREKTORAT JENDERAL PENGELOLAAN DAERAH ALIRAN SUNGAI DAN REHABILITASI HUTAN",
  "DIREKTORAT JENDERAL PENGELOLAAN HUTAN LESTARI",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH II",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH IX",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH VII",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH VIII",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH XII",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH XIII",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH XVII",
  "BALAI PENGELOLAAN HUTAN LESTARI WILAYAH XVIII",
  "DIREKTORAT BINA PENGOLAHAN DAN PEMASARAN HASIL HUTAN",
  "DIREKTORAT BINA RENCANA PEMANFAATAN HUTAN",
  "DIREKTORAT IURAN DAN PENATAUSAHAAN HASIL HUTAN",
  "SEKRETARIAT DIREKTORAT JENDERAL PENGELOLAAN HUTAN LESTARI",
  "DIREKTORAT JENDERAL PERHUTANAN SOSIAL",
  "BALAI PERHUTANAN SOSIAL AMBON",
  "BALAI PERHUTANAN SOSIAL BANJARBARU",
  "BALAI PERHUTANAN SOSIAL DENPASAR",
  "BALAI PERHUTANAN SOSIAL GOWA",
  "BALAI PERHUTANAN SOSIAL MEDAN",
  "DIREKTORAT PENANGANAN KONFLIK TENURIAL DAN HUTAN ADAT",
  "DIREKTORAT PENGEMBANGAN USAHA PERHUTANAN SOSIAL",
  "DIREKTORAT PENGENDALIAN PERHUTANAN SOSIAL",
  "DIREKTORAT PENYIAPAN KAWASAN PERHUTANAN SOSIAL",
  "SEKRETARIAT DIREKTORAT JENDERAL PERHUTANAN SOSIAL",
  "DIREKTORAT JENDERAL PLANOLOGI KEHUTANAN",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH II",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH V",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH VI",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH VII",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH X",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH XII",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH XIV",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH XIX",
  "BALAI PEMANTAPAN KAWASAN HUTAN WILAYAH XVII",
  "SEKRETARIAT JENDERAL",
  "BIRO HUBUNGAN MASYARAKAT DAN KERJA SAMA LUAR NEGERI",
  "BIRO PERENCANAAN",
  "BIRO SUMBER DAYA MANUSIA DAN ORGANISASI",
  "BAGIAN PENGELOLAAN JABATAN FUNGSIONAL, ORGANISASI, DAN TATA LAKSANA",
  "BIRO UMUM",
  "BAGIAN TATA USAHA PIMPINAN",
  "INSPEKTORAT JENDERAL",
  "INSPEKTORAT I",
  "INSPEKTORAT II",
  "INSPEKTORAT III",
  "INSPEKTORAT INVESTIGASI",
  "SEKRETARIAT DIREKTORAT JENDERAL PLANOLOGI KEHUTANAN",
  "SEKRETARIAT INSPEKTORAT JENDERAL",
  "PUSAT DATA DAN INFORMASI",
  "BIDANG PENGELOLAAN TEKNOLOGI INFORMASI DAN KOMUNIKASI",
  "BAGIAN ADMINISTRASI SUMBER DAYA MANUSIA",
];

/* ========================================
   LOCATION GENERATOR

   Format:
   [
     Nomor Lampiran,
     Halaman,
     Umum,
     Disabilitas,
     Papua,
     Kode Unit
   ]
======================================== */

function createLocations(rows) {
  return rows.map(
    ([noLampiran, halamanLampiran, umum, disabilitas, papua, path]) => ({
      id: `kemenhut-${noLampiran}`,

      noLampiran,
      halamanLampiran,

      nama: [
        "KEMENTERIAN KEHUTANAN",
        ...path.split(".").map((index) => unit[Number(index)]),
      ].join(" | "),

      wilayah: "Alamat kota/provinsi tidak dirinci terpisah",

      umum,
      disabilitas,
      papua,
      cumLaude: 0,

      jumlah: umum + disabilitas + papua,

      rincianTersedia: true,
    })
  );
}

/* ========================================
   LOKASI ANALIS SDM APARATUR
   Halaman 8–23
======================================== */

const lokasiAnalisSDM = createLocations([
  [25, 8, 1, 0, 0, "0.1.2"],
  [26, 8, 1, 0, 0, "0.3.2"],
  [27, 8, 1, 0, 0, "0.4.2"],
  [28, 8, 1, 1, 0, "0.5.2"],
  [29, 8, 2, 0, 0, "0.6.2"],
  [30, 8, 1, 0, 1, "0.7.2"],
  [31, 8, 2, 0, 0, "0.8.2"],

  [32, 9, 1, 0, 0, "0.9.2"],
  [33, 9, 1, 0, 0, "0.10.11"],
  [34, 9, 2, 0, 0, "12.13.14"],
  [35, 9, 2, 0, 0, "12.15.14"],
  [36, 9, 1, 0, 1, "12.16.14"],
  [37, 9, 1, 0, 0, "12.17.14"],
  [38, 9, 1, 0, 0, "12.18.14"],
  [39, 9, 1, 0, 0, "12.19.14"],

  [40, 10, 2, 0, 0, "12.20.14"],
  [41, 10, 2, 0, 0, "12.21.14"],
  [42, 10, 2, 0, 0, "12.22.14"],
  [43, 10, 2, 0, 0, "12.23.14"],
  [44, 10, 2, 0, 0, "12.24.14"],
  [45, 10, 1, 0, 1, "12.25.14"],
  [46, 10, 1, 0, 1, "12.26.14"],
  [47, 10, 2, 0, 0, "12.27.2"],
  [48, 10, 2, 0, 0, "12.28.2"],

  [49, 11, 1, 0, 0, "12.29.2"],
  [50, 11, 1, 0, 0, "12.30.2"],
  [51, 11, 1, 0, 0, "12.31.2"],
  [52, 11, 1, 0, 0, "12.32.2"],
  [53, 11, 1, 0, 0, "12.33.2"],
  [54, 11, 1, 0, 1, "12.34.2"],
  [55, 11, 2, 0, 0, "12.35.2"],
  [56, 11, 2, 0, 0, "12.36.2"],

  [57, 12, 2, 0, 0, "12.37.2"],
  [58, 12, 2, 0, 0, "12.38.2"],
  [59, 12, 2, 0, 0, "12.39.2"],
  [60, 12, 1, 0, 0, "12.40.2"],
  [61, 12, 1, 0, 0, "12.41.2"],
  [62, 12, 2, 0, 0, "12.42.2"],
  [63, 12, 2, 0, 0, "12.43.2"],
  [64, 12, 1, 0, 0, "12.44.2"],
  [65, 12, 2, 0, 0, "12.45.2"],

  [66, 13, 2, 0, 0, "12.46.2"],
  [67, 13, 1, 0, 0, "12.47.2"],
  [68, 13, 1, 0, 0, "12.48.2"],
  [69, 13, 1, 0, 0, "12.49.2"],
  [70, 13, 1, 0, 0, "12.50.2"],
  [71, 13, 2, 0, 0, "12.51.2"],
  [72, 13, 1, 0, 0, "12.52.2"],
  [73, 13, 1, 0, 0, "12.53.2"],
  [74, 13, 1, 0, 1, "12.54.2"],

  [75, 14, 2, 0, 0, "12.55.2"],
  [76, 14, 1, 0, 0, "12.56.2"],
  [77, 14, 1, 0, 0, "12.57.2"],
  [78, 14, 2, 0, 0, "12.58.2"],
  [79, 14, 1, 0, 1, "12.59.2"],
  [80, 14, 1, 0, 0, "12.60.2"],
  [81, 14, 2, 0, 0, "12.61.2"],
  [82, 14, 1, 0, 1, "12.62.2"],
  [83, 14, 2, 0, 0, "12.63.2"],

  [84, 15, 2, 0, 0, "12.64.2"],
  [85, 15, 2, 0, 0, "12.65.2"],
  [86, 15, 1, 0, 0, "12.66.2"],
  [87, 15, 1, 1, 0, "12.67.2"],
  [88, 15, 1, 0, 0, "12.68.2"],
  [89, 15, 1, 0, 0, "12.69.70"],
  [90, 15, 1, 0, 0, "12.69.2"],
  [91, 15, 1, 0, 0, "71.72.2"],

  [92, 16, 2, 0, 0, "71.73.2"],
  [93, 16, 1, 0, 1, "71.74.2"],
  [94, 16, 2, 0, 0, "71.75.2"],
  [95, 16, 2, 0, 0, "71.76.2"],
  [96, 16, 1, 0, 1, "71.77.2"],
  [97, 16, 1, 1, 0, "71.78.2"],
  [98, 16, 1, 0, 0, "71.79.2"],
  [99, 16, 1, 1, 0, "71.80.2"],
  [100, 16, 1, 1, 0, "71.81.2"],

  [101, 17, 2, 0, 0, "82.83.2"],
  [102, 17, 2, 0, 0, "82.84.2"],
  [103, 17, 1, 0, 0, "82.85.2"],
  [104, 17, 2, 0, 0, "82.86.2"],
  [105, 17, 2, 0, 0, "82.87.2"],
  [106, 17, 1, 0, 1, "82.88.2"],
  [107, 17, 2, 0, 0, "82.89.2"],

  [108, 18, 1, 0, 1, "82.90.2"],
  [109, 18, 1, 0, 0, "82.91.2"],
  [110, 18, 2, 0, 0, "82.92.2"],
  [111, 18, 1, 0, 1, "82.93.2"],
  [112, 18, 2, 0, 0, "82.94.2"],
  [113, 18, 2, 0, 0, "82.95.2"],
  [114, 18, 1, 0, 1, "82.96.2"],
  [115, 18, 1, 0, 0, "82.97.2"],

  [116, 19, 2, 0, 0, "82.98.2"],
  [117, 19, 2, 0, 0, "82.99.2"],
  [118, 19, 2, 0, 0, "82.100.2"],
  [119, 19, 1, 0, 1, "82.101.2"],
  [120, 19, 2, 0, 0, "82.102.2"],
  [121, 19, 2, 0, 0, "82.103.2"],
  [122, 19, 1, 1, 0, "82.104.2"],

  [123, 20, 2, 0, 0, "82.105.11"],
  [124, 20, 2, 0, 0, "106.107.2"],
  [125, 20, 1, 0, 0, "106.108.2"],
  [126, 20, 2, 0, 0, "106.109.2"],
  [127, 20, 2, 0, 0, "106.110.2"],
  [128, 20, 2, 0, 0, "106.111.2"],
  [129, 20, 1, 0, 0, "106.112.2"],
  [130, 20, 1, 0, 1, "106.113.2"],
  [131, 20, 1, 0, 1, "106.114.2"],

  [132, 21, 1, 0, 0, "106.115.2"],
  [133, 21, 1, 1, 0, "106.116.2"],
  [134, 21, 1, 0, 0, "106.117.2"],
  [135, 21, 2, 0, 0, "106.118.11"],
  [136, 21, 1, 0, 1, "119.120.2"],
  [137, 21, 2, 0, 0, "119.121.2"],
  [138, 21, 2, 0, 0, "119.122.2"],
  [139, 21, 1, 0, 1, "119.123.2"],
  [140, 21, 2, 0, 0, "119.124.2"],
  [141, 21, 1, 0, 0, "119.125.2"],

  [142, 22, 1, 0, 0, "119.126.2"],
  [143, 22, 1, 0, 0, "119.127.2"],
  [144, 22, 1, 0, 0, "119.128.2"],
  [145, 22, 2, 0, 0, "119.129.11"],
  [146, 22, 2, 0, 0, "130.131.2"],
  [147, 22, 1, 0, 0, "130.132.2"],
  [148, 22, 1, 0, 1, "130.133.2"],
  [149, 22, 1, 0, 0, "130.134.2"],
  [150, 22, 1, 0, 1, "130.135.2"],

  [151, 23, 2, 0, 0, "130.136.2"],
  [152, 23, 2, 0, 0, "130.137.2"],
  [153, 23, 2, 0, 0, "130.138.2"],
  [154, 23, 1, 0, 1, "130.139.2"],
  [155, 23, 1, 1, 0, "140.141.2"],
  [156, 23, 1, 1, 0, "140.142.2"],
  [157, 23, 3, 0, 0, "140.143.144"],
  [158, 23, 1, 0, 0, "140.145.146"],
  [159, 23, 1, 0, 0, "140.145.2"],
]);

/* ========================================
   LOKASI AUDITOR
   Halaman 52
======================================== */

const lokasiAuditor = createLocations([
  [280, 52, 5, 0, 0, "147.148"],
  [281, 52, 5, 0, 0, "147.149"],
  [282, 52, 5, 0, 0, "147.150"],
  [283, 52, 4, 0, 0, "147.151"],
]);

/* ========================================
   LOKASI PRANATA KOMPUTER
   Halaman 622–623
======================================== */

const lokasiPranataKomputer = createLocations([
  [3217, 622, 1, 0, 0, "0.10.2"],
  [3218, 622, 1, 0, 0, "12.69.2"],
  [3219, 622, 1, 1, 0, "71.81.2"],
  [3220, 622, 1, 1, 0, "82.105.2"],
  [3221, 622, 1, 1, 0, "106.118.2"],
  [3222, 623, 1, 0, 0, "119.129.2"],
  [3223, 623, 1, 0, 0, "130.152.2"],
  [3224, 623, 1, 1, 0, "147.153.2"],
  [3225, 623, 2, 0, 0, "154.155"],
  [3226, 623, 1, 0, 0, "140.143.156"],
]);

/* ========================================
   POSITION GENERATOR
======================================== */

function createPosition(data, lokasi) {
  const umum = lokasi.reduce(
    (sum, item) => sum + item.umum,
    0
  );

  const disabilitas = lokasi.reduce(
    (sum, item) => sum + item.disabilitas,
    0
  );

  const papua = lokasi.reduce(
    (sum, item) => sum + item.papua,
    0
  );

  return {
    ...data,

    kode: null,
    eligible: true,
    golongan: "III/a",

    umum,
    disabilitas,
    papua,
    cumLaude: 0,

    jumlah: umum + disabilitas + papua,

    ipkMin: 3.0,
    usiaMin: 18,
    usiaMax: 35,

    penghasilanMin: 2785700,
    penghasilanMax: 8000000,

    lokasi,
  };
}

/* ========================================
   JABATAN
======================================== */

const posisi = [
  createPosition(
    {
      id: "analis-sdm",

      nama: "Analis Sumber Daya Manusia Aparatur Ahli Pertama",

      deskripsi:
        "Pengelolaan sistem SDM aparatur melalui perumusan, analisis, evaluasi, pengembangan, asistensi, konsultasi, dan penyusunan saran kebijakan.",

      pendidikan: [
        "S-1 Administrasi Publik",
        "S-1 Administrasi Negara",
        "S-1 Administrasi Pemerintahan Daerah",
        "S-1 Ilmu Informatika",
        "S-1 Ilmu Pemerintahan",
        "S-1 Informatika",
        "S-1 Kebijakan Pemerintahan",
        "S-1 Manajemen",
        "S-1 Manajemen dan Kebijakan Publik",
        "S-1 Manajemen Pemerintahan",
        "S-1 Sistem dan Teknologi Informasi",
        "S-1 Sistem Informasi",
        "S-1 Studi Pemerintahan",
        "S-1 Studi Kebijakan Publik",
        "S-1 Teknik Informatika",
        "S-1 Teknologi Informasi",
      ],
    },

    lokasiAnalisSDM
  ),

  createPosition(
    {
      id: "auditor",

      nama: "Auditor Ahli Pertama",

      deskripsi:
        "Perencanaan, pengorganisasian, pelaksanaan teknis, pengendalian, dan evaluasi pengawasan.",

      pendidikan: [
        "D-IV Administrasi Bisnis",
        "D-IV Administrasi Pajak",
        "D-IV Administrasi Publik",
        "D-IV Akuntansi",
        "D-IV Akuntansi Sektor Publik",
        "D-IV Kebijakan dan Manajemen Pajak",
        "D-IV Manajemen",
        "D-IV Manajemen Keuangan Sektor Publik",
        "S-1 Administrasi Bisnis",
        "S-1 Administrasi Negara",
        "S-1 Administrasi Pajak",
        "S-1 Administrasi Publik",
        "S-1 Akuntansi",
        "S-1 Ekonomi Pembangunan",
        "S-1 Hubungan Internasional",
        "S-1 Hukum",
        "S-1 Ilmu Hubungan Internasional",
        "S-1 Ilmu Hukum",
        "S-1 Ilmu Informatika",
        "S-1 Ilmu Pertanian",
        "S-1 Ilmu Politik",
        "S-1 Manajemen",
        "S-1 Pertanian",
        "S-1 Sistem Informasi",
        "S-1 Statistika",
        "S-1 Teknik Informatika",
        "S-1 Teknik Sipil",
      ],
    },

    lokasiAuditor
  ),

  createPosition(
    {
      id: "pranata-komputer-ahli-pertama",

      nama: "Pranata Komputer Ahli Pertama",

      deskripsi:
        "Pengelolaan teknologi informasi, infrastruktur, sistem informasi, dan multimedia.",

      pendidikan: [
        "D-IV Keamanan Sistem Informasi",
        "D-IV Keamanan Sistem Informasi Keimigrasian",
        "D-IV Kecerdasan Buatan dan Robotik",
        "D-IV Penginderaan Jauh dan Sistem Informasi Geografis",
        "D-IV Rekayasa Keamanan Siber",
        "D-IV Sistem Informasi Industri Otomotif",
        "D-IV Sistem Informasi Kota Cerdas",
        "D-IV Sistem Siber-Fisik",
        "D-IV Teknik Informatika",
        "D-IV Teknologi Permainan",
        "D-IV Teknologi Rekayasa Komputer Grafis",
        "D-IV Teknologi Rekayasa Multimedia",
        "D-IV Teknologi Rekayasa Multimedia Grafis",
        "D-IV Teknologi Rekayasa Perangkat Lunak",
        "S-1 Ilmu Informatika",
        "S-1 Ilmu Komputasi",
        "S-1 Ilmu Komputer",
        "S-1 Rekayasa Elektro",
        "S-1 Rekayasa Komputer",
        "S-1 Rekayasa Perangkat Lunak",
        "S-1 Rekayasa Sistem Komputer",
        "S-1 Sains Komputasi",
        "S-1 Sistem dan Teknologi Informasi",
        "S-1 Sistem Informasi",
        "S-1 Teknik Elektro",
        "S-1 Teknik Informatika",
        "S-1 Teknik Komputer",
        "S-1 Teknologi Informasi",
      ],
    },

    lokasiPranataKomputer
  ),
];

/* ========================================
   MAIN DATA
======================================== */

const kemenhut = {
  id: "kemenhut",
  slug: "kemenhut",

  nama: "Kementerian Kehutanan Republik Indonesia",
  singkatan: "Kemenhut",
  jenis: "Kementerian",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: true,
  status: "eligible",

  website: "https://www.kehutanan.go.id/",
  rekrutmen: portal,
  logoUrl: null,

  sumber: {
    nomor: "PG.2/MENHUT-SETJEN/ROSDM/PEG.02/11/2026",

    tanggal: "27 November 2026",

    url: pengumuman,

    catatan:
      "Pengumuman utama dan lampiran rincian kebutuhan 630 halaman bertanggal 27 November 2026. URL langsung PDF belum terverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: posisi.reduce(
    (sum, item) => sum + item.jumlah,
    0
  ),

  totalUmum: posisi.reduce(
    (sum, item) => sum + item.umum,
    0
  ),

  totalDisabilitas: posisi.reduce(
    (sum, item) => sum + item.disabilitas,
    0
  ),

  totalPapua: posisi.reduce(
    (sum, item) => sum + item.papua,
    0
  ),

  totalCumLaude: 0,

  totalInstansiKeseluruhan: 70000,
  totalJabatanKeseluruhan: 32,

  statistikKeseluruhan: {
    umum: 69274,
    disabilitas: 26,
    papua: 700,
    jumlah: 70000,
  },

  statistikPendidikan: {
    slta: 26671,
    d3: 20290,
    s1D4: 22526,
    s2: 513,
  },

  catatanKuota:
    "259 kebutuhan pada tiga jabatan yang secara eksplisit menerima S-1 Teknik Informatika. Kuota berlaku bersama untuk seluruh program studi yang diterima.",

  posisi,

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia, usia 18–35 tahun saat melamar.",

    "Tidak pernah dipidana penjara 2 tahun atau lebih berdasarkan putusan berkekuatan hukum tetap.",

    "Tidak berkedudukan sebagai CPNS, PNS, prajurit TNI, atau anggota Polri.",

    "Tidak memiliki riwayat pemberhentian sebagaimana dilarang pada Bab IV.A.4.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Kualifikasi pendidikan sesuai jabatan; IPK S-1 minimal 3,00 dari skala 4,00.",

    "Perguruan tinggi dan/atau program studi dalam negeri terakreditasi BAN-PT atau LAM saat kelulusan.",

    "Lulusan luar negeri memiliki dokumen kesetaraan pendidikan dari kementerian berwenang.",

    "Sertifikasi keahlian yang masih berlaku apabila dipersyaratkan jabatan.",

    "Sehat jasmani dan rohani sesuai persyaratan jabatan.",

    "Tidak melakukan atau terlibat pelanggaran seleksi dalam 3 tahun terakhir.",

    "Tidak sedang mengikuti seleksi pengadaan ASN lain atau proses pengusulan nomor induk ASN.",

    "Bersedia ditempatkan di seluruh wilayah Indonesia atau negara lain yang ditentukan instansi.",

    "Memiliki email dan nomor ponsel aktif.",
  ],

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    doc(
      "KTP dan Kartu Keluarga",
      "Siapkan data kependudukan untuk registrasi SSCASN.",
      "prepare",
      null
    ),

    doc(
      "Surat Lamaran dan Pernyataan",
      "Unduh dari SSCASN, tanda tangan basah atau elektronik, gunakan meterai Rp10.000, kemudian scan asli berwarna.",
      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Pasfoto Terbaru",
      "Berpakaian formal atau kemeja, sesuai ketentuan unggahan SSCASN."
    ),

    doc(
      "Transkrip Nilai Asli",
      "Scan asli berwarna dan terbaca; IPK S-1 minimal 3,00."
    ),

    doc(
      "Ijazah Asli",
      "Wajib memiliki ijazah yang sesuai. Tata cara unggah mengikuti kolom SSCASN; tidak dirinci dalam daftar unggahan Bab V.5.",
      "prepare",
      null
    ),

    doc(
      "Bukti Akreditasi",
      "Siapkan bukti akreditasi saat kelulusan; unggahan terpisah tidak dirinci di Bab V.5.",
      "prepare",
      null
    ),

    doc(
      "Swafoto",
      "Persiapan registrasi sesuai petunjuk SSCASN.",
      "prepare",
      null
    ),

    doc(
      "Kartu Pendaftaran SSCASN",
      "Cetak setelah mengakhiri pendaftaran. Data tidak dapat diubah kembali."
    ),

    doc(
      "Kartu Peserta SKD dan Identitas",
      "Ikuti pengumuman pemanggilan SKD setelah lulus administrasi.",
      "prepare",
      null
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Surat Keterangan Disabilitas",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Scan surat asli dari dokter Rumah Sakit Pemerintah atau Puskesmas yang menerangkan jenis dan derajat disabilitas.",
    },

    {
      nama: "Tautan Video Aktivitas",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video singkat aktivitas sehari-hari sesuai jabatan yang dilamar.",
    },

    {
      nama: "Akta Kelahiran atau Surat Keterangan Lahir",

      kategori: "Putra/Putri Papua",

      keterangan:
        "Scan dokumen asli untuk kebutuhan khusus Papua.",
    },

    {
      nama: "Surat Keterangan Keturunan Papua",

      kategori: "Putra/Putri Papua",

      keterangan:
        "Surat asli dari kepala desa atau kepala suku mengenai keturunan asli Papua.",
    },

    {
      nama: "Dokumen Kesetaraan Pendidikan",

      kategori: "Lulusan Luar Negeri",

      keterangan:
        "Dokumen kesetaraan kualifikasi dari kementerian berwenang sesuai Bab IV.A.6.c.",
    },
  ],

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
      "Sertifikat TOEFL atau IELTS tidak tercantum dalam pengumuman utama maupun daftar kualifikasi pada lampiran. Pantau ketentuan lanjutan.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    doc(
      "Pemilihan Titik Lokasi SKB CAT",
      "Dijadwalkan 18–20 Maret 2027.",
      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Kartu Peserta SKB",
      "Siapkan sesuai pengumuman pemanggilan tanggal 24–29 Maret 2027.",
      "prepare",
      null
    ),

    doc(
      "Identitas Diri",
      "Ikuti tata tertib ujian yang akan diumumkan.",
      "prepare",
      null
    ),

    doc(
      "Dokumen Tambahan SKB",
      "Belum ada rincian dokumen SKB khusus ketiga jabatan dalam pengumuman utama.",
      "pending",
      null
    ),
  ],

  /* ========================================
     DOKUMEN PASCA-SKB
  ======================================== */

  pascaSKB: [
    doc(
      "Daftar Riwayat Hidup (DRH)",
      "Pengisian DRH NIP CPNS 3–17 Mei 2027 setelah lulus akhir.",
      "confirmed",
      true,
      sscasn
    ),

    ...[
      "Ijazah Asli",
      "Transkrip Nilai Asli",
      "SKCK",
      "Surat Keterangan Sehat Jasmani",
      "Surat Keterangan Sehat Rohani",
      "Surat Keterangan Bebas Narkoba",
      "Surat Pernyataan Pemberkasan",
      "Pasfoto Terbaru",
    ].map((nama) =>
      doc(
        nama,
        "Referensi persiapan; rincian persyaratan, format, dan masa berlaku menunggu pengumuman pemberkasan resmi.",
        "pending",
        null
      )
    ),
  ],

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: 40,

    metode: "CAT BKN",

    jadwal: "2–21 Februari 2027",

    pengumuman: "1–7 Maret 2027",

    dasarHukum:
      "Keputusan Menteri PANRB Nomor 674 Tahun 2026",

    passingGrade: null,

    catatanPassingGrade:
      "Pengumuman merujuk keputusan PANRB tanpa mencantumkan angka ambang batas.",

    maksimalPesertaSKB:
      "Paling banyak 3 kali kebutuhan jabatan berdasarkan peringkat tertinggi yang memenuhi ambang batas. Jika seri di batas peringkat, penentuan berurutan dari TKP, TIU, lalu TWK.",

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Menggunakan NIK dan jenjang pendidikan yang sama seperti seleksi 2024.",

        "Dapat memilih jabatan atau instansi yang sama maupun berbeda.",

        "Memenuhi ambang batas SKD 2026 sesuai jenis kebutuhan dan lulus administrasi 2026.",

        "Jika memilih nilai SKD 2024, tidak mengikuti SKD 2026.",

        "Jika mengikuti SKD 2026, nilai yang digunakan adalah nilai tahun 2026.",
      ],
    },
  },

  /* ========================================
     SELEKSI KOMPETENSI BIDANG
  ======================================== */

  skb: {
    bobot: 60,

    komponen: [
      {
        nama: "SKB CAT BKN",

        bobot: 100,
        bobotAkhir: 60,

        jadwal: "30 Maret – 6 April 2027",
      },
    ],

    jadwalNonCAT: null,

    passingGradePsikotes: null,

    materiTeknis: [],
    materiAkademik: [],
    materiPsikotes: [],
    materiWawancara: [],

    catatan:
      "Untuk Analis SDM Aparatur, Auditor, dan Pranata Komputer Ahli Pertama, pengumuman tidak menetapkan SKB tambahan. Bobot CAT 100% dari SKB merupakan kesimpulan dari ketentuan CAT dan tabel SKB tambahan yang hanya mencakup jabatan bidang kehutanan. Kisi-kisi khusus belum tersedia. Jadwal non-CAT nasional tidak otomatis berlaku bagi ketiga jabatan.",
  },

  /* ========================================
     TIMELINE KEMENHUT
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
      "Pengumuman Peserta, Waktu dan Tempat SKD",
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
      "Pengumuman Peserta, Waktu dan Tempat SKB CAT",
      "2027-03-24",
      "2027-03-29",
    ],

    [
      "Pelaksanaan SKB CPNS",
      "2027-03-30",
      "2027-04-06",
    ],

    [
      "Pelaksanaan SKB Non-CAT (jabatan yang dipersyaratkan)",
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
      title: "Lampiran Rincian Kebutuhan CPNS Kemenhut 2026 (630 halaman)",

      type: "Portal Pengumuman",

      url: pengumuman,
    },

    {
      title: "Pengumuman CPNS Kementerian Kehutanan 2026",

      type: "Portal Pengumuman",

      url: pengumuman,
    },

    {
      title: "Portal Rekrutmen Kemenhut",

      type: "Portal",

      url: portal,
    },

    {
      title: "Portal SSCASN BKN",

      type: "Portal",

      url: sscasn,
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: "seleksi.casn@kehutanan.go.id",

    whatsapp: "0823-2194-5580",

    telepon: null,
    instagram: null,
    twitter: null,

    jamLayanan:
      "PDF: 08.30–15.00 WIB; portal: Senin–Jumat 08.00–16.00 WIB. Konfirmasi jam terbaru pada portal.",

    catatanWhatsapp: "Pesan teks saja.",

    pengaduan: null,
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pelamar memilih satu instansi dan satu formasi jabatan sesuai kualifikasi.",

    "Pendaftaran ganda atau penggunaan identitas berbeda dapat menyebabkan gugur dan/atau sanksi.",

    "Dokumen asli harus dipindai berwarna, lengkap dan terbaca. Kesalahan unggahan atau meterai dapat menyebabkan tidak lulus administrasi.",

    "Seleksi administrasi dan SKD menggunakan sistem gugur. Tidak hadir SKD atau SKB dianggap mengundurkan diri.",

    "Lokasi seleksi dipilih saat pendaftaran. Keputusan panitia mengikat. Ujian direncanakan di 36 provinsi.",

    "Masa sanggah administrasi dan hasil akhir maksimal 3 hari kalender sesuai jadwal.",

    "Seleksi gratis. Biaya pribadi selama mengikuti seleksi ditanggung peserta.",

    "Data tidak benar dapat menggugurkan kelulusan termasuk setelah diangkat.",

    "Pengunduran diri setelah lulus akhir dan/atau memperoleh NIP dikenai larangan melamar ASN selama dua tahun anggaran berikutnya.",

    "Jadwal tentatif dan dapat berubah. Pantau portal resmi.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "149 entri alokasi unit penempatan bersumber dari lampiran halaman 8–23, 52, dan 622–623. Nama unit lengkap dipertahankan. Kota atau provinsi tidak diinferensikan jika tidak disebutkan. Kuota berlaku bersama untuk seluruh program studi yang diterima. Lokasi ujian bukan lokasi penempatan kerja.",

  catatanPemberkasan:
    "Pengumuman baru menetapkan jadwal DRH dan usul NIP, belum merinci daftar dokumen pemberkasan. Item pending bukan persyaratan final.",

  catatanKelayakan:
    "S-1 Teknik Informatika tercantum secara eksplisit pada Analis SDM Aparatur Ahli Pertama, Auditor Ahli Pertama, dan Pranata Komputer Ahli Pertama.",
};

/* ========================================
   EXPORT
======================================== */

export default kemenhut;
