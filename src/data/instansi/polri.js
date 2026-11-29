
// src/data/instansi/polri.js

const portal = "http://cpns.polri.go.id/";
const website = "https://polri.go.id/";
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

const pending = (nama) =>
  doc(
    nama,
    "Rincian mengikuti pengumuman lanjutan.",
    "pending",
    null
  );

/* ========================================
   MASTER KUALIFIKASI PENDIDIKAN

   Digunakan untuk mengurangi pengulangan
   data pendidikan pada setiap lokasi.
======================================== */

const pendidikanMaster = [
  "D-IV Sistem Informasi",
  "D-IV Komputer",
  "D-IV Rekayasa Perangkat Lunak",
  "D-IV Sistem Informasi",
  "D-IV Teknik Informatika",
  "D-IV Teknik Komputer",
  "D-IV Teknik Komputer dan Jaringan",
  "D-IV Teknologi Rekayasa Perangkat Lunak",
  "S-1 Jaringan",
  "S-1 Komputer",
  "S-1 Rekayasa Perangkat Lunak",
  "S-1 Sistem Informasi",
  "S-1 Teknik Informatika",
  "S-1 Teknik Komputer",
  "S-1 Teknik Komputer dan Jaringan",
  "S-1 Teknologi Komputer",
  "S-1 Teknologi Rekayasa Perangkat Lunak",
];

function decodePendidikan(code) {
  return [
    ...new Set(
      [...code].map(
        (char) =>
          pendidikanMaster[char.charCodeAt(0) - 97]
      )
    ),
  ];
}

/* ========================================
   DATA LOKASI PENEMPATAN

   Format:
   [
     Nomor Lampiran,
     Halaman PDF,
     Nama Unit,
     Wilayah Polda,
     Kode Pendidikan,
     Umum,
     Cum Laude
   ]

   Wilayah kosong = Satuan Kerja Mabes Polri
======================================== */

const rows = [
  [3, 11, "BID TIK POLDA ACEH", "ACEH", "qkphcfmejbldnog", 1, 0],

  [42, 18, "BAG SDM POLRES ROKAN HILIR POLDA RIAU", "RIAU", "ejbldqhkcm", 1, 0],

  [43, 18, "BAG SDM POLRES KEPULAUAN MERANTI POLDA RIAU", "RIAU", "ejbldqhkcm", 1, 0],

  [44, 19, "BAG SDM POLRES BENGKALIS POLDA RIAU", "RIAU", "ejbldqhkcm", 1, 0],

  [59, 21, "SUBBIDTEKKOM BID TIK POLDA KEPRI", "KEPRI", "qkphmejbldnf", 1, 0],

  [62, 22, "SUBBIDMULMED BIDHUMAS POLDA KEPRI", "KEPRI", "qkphcfogmejbldn", 1, 0],

  [71, 24, "SUBBIDTEKKOM BID TIK POLDA JAMBI", "JAMBI", "qhkogpmejbldnf", 1, 0],

  [72, 24, "SUBBIDMULMED BIDHUMAS POLDA JAMBI", "JAMBI", "qhkcnfogpmejbld", 1, 0],

  [81, 26, "SUBBIDTEKKOM BID TIK POLDA BENGKULU", "BENGKULU", "qkphcfogmejbldn", 1, 0],

  [82, 27, "SUBBIDMULMED BIDHUMAS POLDA BENGKULU", "BENGKULU", "qkphcfogmejbldn", 1, 0],

  [103, 31, "SUBBIDTEKKOM BID TIK POLDA KEP. BABEL", "KEP. BABEL", "embjdlhqckfnpog", 1, 0],

  [104, 31, "SUBBIDMULMED BIDHUMAS POLDA KEP. BABEL", "KEP. BABEL", "embjdlhqckfnpog", 1, 0],

  [121, 35, "BID TIK POLDA LAMPUNG", "LAMPUNG", "embjdlhqckfnpog", 1, 0],

  [122, 35, "SUBBAGRENMIN BIDHUMAS POLDA LAMPUNG", "LAMPUNG", "embjdlhqckfnpog", 1, 0],

  [134, 37, "BID TIK POLDA BANTEN", "BANTEN", "qkpogmejbldnf", 1, 0],

  [147, 40, "SI TIK POLRES METRO DEPOK POLDA METRO JAYA", "METRO JAYA", "qkpogmejbldnf", 1, 0],

  [168, 44, "BID TIK POLDA JATENG", "JATENG", "qkpogmejbldnf", 1, 0],

  [200, 49, "BID TIK POLDA BALI", "BALI", "hqckpogmejbnf", 1, 0],

  [203, 50, "BID TIK POLDA KALBAR", "KALBAR", "hqckpogmejblanf", 1, 0],

  [204, 50, "BIDKEU POLDA KALBAR", "KALBAR", "hqckpogmejblanf", 1, 0],

  [212, 52, "ROSDM POLDA KALSEL", "KALSEL", "qhkcpogmejblanf", 1, 0],

  [213, 52, "DITRESKRIMUM POLDA KALSEL", "KALSEL", "qhkcpogmejblanf", 1, 0],

  [241, 57, "ROSDM POLDA KALTENG", "KALTENG", "hqckpogmejblanf", 1, 0],

  [242, 57, "ROOPS POLDA KALTENG", "KALTENG", "hqckpogmejblanf", 1, 0],

  [243, 58, "ROLOG POLDA KALTENG", "KALTENG", "hqckpogmejblanf", 1, 0],

  [244, 58, "BID TIK POLDA KALTENG", "KALTENG", "hqckpogmejblanf", 1, 0],

  [271, 62, "DITRESKRIMSUS POLDA KALTARA", "KALTARA", "qkpogmejblanf", 1, 0],

  [272, 62, "DITINTELKAM POLDA KALTARA", "KALTARA", "qkogmejbldnf", 1, 0],

  [274, 63, "BID TIK POLDA KALTARA", "KALTARA", "qkpogmejblan", 1, 0],

  [283, 64, "BID TIK POLDA SULSEL", "SULSEL", "qhkcpogmejbldnf", 1, 0],

  [298, 67, "DITRESKRIMSUS POLDA SULTRA", "SULTRA", "qkpogmejbldnf", 1, 0],

  [299, 67, "DITLANTAS POLDA SULTRA", "SULTRA", "qkpogmejbldnf", 1, 0],

  [306, 69, "ROSDM POLDA SULTENG", "SULTENG", "qkpogmejbldnf", 1, 0],

  [307, 69, "DITRESNARKOBA POLDA SULTENG", "SULTENG", "qkpogmejbldnf", 1, 0],

  [308, 70, "BID TIK POLDA SULTENG", "SULTENG", "qkpogmejbldnf", 1, 0],

  [332, 73, "BID TIK POLDA SULUT", "SULUT", "qhkcpogmejbldnf", 1, 0],

  [333, 74, "BIDHUMAS POLDA SULUT", "SULUT", "hqckpogmejbldnf", 1, 0],

  [353, 78, "BID TIK POLDA SULBAR", "SULBAR", "mljqknopedbhfgc", 1, 0],

  [366, 81, "BID TIK POLDA MALUKU", "MALUKU", "ponkqljmebdhcfg", 1, 0],

  [388, 85, "BID TIK POLDA NTB", "NTB", "pgofnckhqdljbem", 1, 0],

  [394, 87, "BID TIK POLDA NTT", "NTT", "ponkqljmgfchdbe", 2, 0],

  [395, 87, "ROSDM POLDA NTT", "NTT", "mjlqknopgfchdbe", 1, 0],

  [396, 88, "BIDHUMAS POLDA NTT", "NTT", "ponkqljmgfchdbe", 1, 0],

  [421, 92, "SPN POLDA MALUT", "MALUT", "mejbldqhkcnfgpo", 1, 0],

  [422, 92, "ROSDM POLDA MALUT", "MALUT", "mejbldqhkcnfgpo", 1, 0],

  [423, 93, "ROOPS POLDA MALUT", "MALUT", "mejbldqhkcnfgpo", 1, 0],

  [424, 93, "BID TIK POLDA MALUT", "MALUT", "mejblaqhkcnfgpo", 1, 0],

  [435, 96, "ROSDM POLDA GORONTALO", "GORONTALO", "qhkcpogmejbldnf", 1, 0],

  [436, 96, "BID TIK POLDA GORONTALO", "GORONTALO", "qhkcogpmejbldnf", 1, 0],

  [495, 109, "BID TIK POLDA PAPUA TENGAH", "PAPUA TENGAH", "m", 1, 0],

  [499, 109, "BID TIK POLDA PAPUA TENGAH", "PAPUA TENGAH", "qhkcipmejbldnf", 2, 0],

  [510, 111, "BIDFISKOMFOR PUSLABFOR BARESKRIM POLRI", "", "qhkpogmejbldnf", 1, 0],

  [519, 113, "DITP2A KORTASTIPIDKOR POLRI", "", "kmenfldqhcjbogp", 1, 0],

  [520, 113, "BAGWASBANTEK KORTASTIPIDKOR POLRI", "", "ckqhmejbldnf", 1, 0],

  [521, 114, "BAGOPS KORTASTIPIDKOR POLRI", "", "cqhmejbldnf", 1, 0],

  [553, 116, "BAGREN RORENMINOPS KORBRIMOB POLRI", "", "qhckmejbldnfogp", 1, 1],

  [561, 117, "BAGSUMDA RORENMIN STAMAOPS POLRI", "", "hqckmejblanfogp", 1, 0],

  [564, 118, "BAGREN RORENMIN STAMAOPS POLRI", "", "hqckmejblanfogp", 1, 0],

  [585, 120, "RUMKIT BHAYANGKARA TK I PUSDOKKES POLRI", "", "hqckmejbldnfogp", 1, 0],

  [600, 123, "SUBBAGTAKAH SETUM POLRI", "", "hqckmejbldnfogp", 1, 0],

  [604, 124, "SUBBAGREN SET PUSJARAH POLRI", "", "hqckmejbldnfogp", 1, 0],
];

/* ========================================
   LOCATION GENERATOR
======================================== */

const lokasi = rows.map(
  ([
    noLampiran,
    halamanPDF,
    nama,
    wilayah,
    kodePendidikan,
    umum,
    cumLaude,
  ]) => ({
    id: `polri-${noLampiran}`,

    noLampiran,

    halamanPDF,

    halamanLampiran: halamanPDF - 10,

    nama,

    wilayah: wilayah
      ? `Polda ${wilayah}`
      : "Satuan kerja tingkat Mabes Polri",

    pendidikan: decodePendidikan(kodePendidikan),

    umum,

    cumLaude,

    disabilitas: 0,

    papua: 0,

    jumlah: umum + cumLaude,

    rincianTersedia: true,

    jabatan:
      noLampiran === 495
        ? "MANGGALA INFORMATIKA AHLI PERTAMA"
        : "PRANATA KOMPUTER AHLI PERTAMA",
  })
);

/* ========================================
   QUOTA HELPER
======================================== */

const sum = (items, field) =>
  items.reduce(
    (total, item) => total + item[field],
    0
  );

/* ========================================
   POSITION GENERATOR
======================================== */

function createPosition(id, nama, jabatan) {
  const locations = lokasi.filter(
    (item) => item.jabatan === jabatan
  );

  return {
    id,

    kode: null,

    nama,

    eligible: true,

    pendidikan: [
      ...new Set(
        locations.flatMap(
          (item) => item.pendidikan
        )
      ),
    ],

    jumlah: sum(locations, "jumlah"),

    umum: sum(locations, "umum"),

    disabilitas: sum(locations, "disabilitas"),

    cumLaude: sum(locations, "cumLaude"),

    papua: sum(locations, "papua"),

    ipkMin: 2.75,

    usiaMin: 18,

    usiaMax: 35,

    penghasilanMin: null,

    penghasilanMax: null,

    lokasi: locations,

    catatanPendidikan:
      "Kualifikasi pendidikan merupakan gabungan seluruh lokasi. Periksa daftar program studi masing-masing unit penempatan.",

    catatanUsia:
      "Pengumuman menetapkan usia 18–35 tahun atau 40 tahun sesuai ketentuan jabatan tertentu. Batas 35 tahun digunakan untuk kedua jabatan nonprofesi ini karena pengecualian tidak dirinci.",
  };
}

/* ========================================
   JABATAN
======================================== */

const posisi = [
  createPosition(
    "pranata-komputer-ahli-pertama",

    "Pranata Komputer Ahli Pertama",

    "PRANATA KOMPUTER AHLI PERTAMA"
  ),

  createPosition(
    "manggala-informatika-ahli-pertama",

    "Manggala Informatika Ahli Pertama",

    "MANGGALA INFORMATIKA AHLI PERTAMA"
  ),
];

/* ========================================
   MAIN DATA
======================================== */

const polri = {
  id: "polri",

  slug: "polri",

  nama: "Kepolisian Negara Republik Indonesia",

  singkatan: "Polri",

  jenis: "Lembaga Pemerintah",

  tahun: 2026,

  seleksi: "CPNS",

  pendidikan: "S-1 Teknik Informatika",

  eligible: true,

  status: "eligible",

  website,

  rekrutmen: portal,

  logoUrl: null,

  sumber: {
    nomor: "PENG/33/XI/KEP./2026",

    tanggal: "27 November 2026",

    url: portal,

    catatan:
      "Pengumuman Pengadaan CPNS Polri Tahun Anggaran 2026 sebanyak 131 halaman, termasuk Lampiran A, B, dan C. URL langsung PDF belum terverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: sum(posisi, "jumlah"),

  totalUmum: sum(posisi, "umum"),

  totalDisabilitas: sum(posisi, "disabilitas"),

  totalCumLaude: sum(posisi, "cumLaude"),

  totalPapua: sum(posisi, "papua"),

  totalInstansiKeseluruhan: 750,

  totalJabatanKeseluruhan: 40,

  statistikKeseluruhan: {
    umum: 722,

    disabilitas: 15,

    cumLaude: 9,

    papua: 4,

    jumlah: 750,
  },

  catatanKuota:
    "64 kebutuhan dari 61 baris Lampiran A yang secara eksplisit menerima S-1 Teknik Informatika. Kuota berlaku bersama untuk seluruh program studi yang diterima, bukan eksklusif S-1 Teknik Informatika.",

  posisi,

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia yang tercatat sah pada data kependudukan dan setia kepada Pancasila serta UUD 1945.",

    "Berusia minimal 18 tahun dan maksimal 35 tahun atau 40 tahun sesuai ketentuan jabatan tertentu.",

    "Tidak pernah dijatuhi pidana penjara dua tahun atau lebih berdasarkan putusan pengadilan yang berkekuatan hukum tetap.",

    "Tidak memiliki riwayat pemberhentian sebagaimana dilarang dalam angka 2.b.1.e pengumuman.",

    "Tidak berkedudukan sebagai CPNS, PNS, prajurit TNI, atau anggota Polri.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Memiliki kualifikasi pendidikan sesuai persyaratan jabatan dan unit penempatan.",

    "Lulusan perguruan tinggi atau program studi terakreditasi BAN-PT atau lembaga akreditasi lain yang berwenang.",

    "Memiliki IPK minimal 2,75 untuk kebutuhan umum, dengan bukti fotokopi ijazah dan transkrip yang dilegalisasi minimal oleh Dekan atau pejabat setara.",

    "Sehat jasmani, rohani, dan bebas narkoba berdasarkan keterangan dokter instansi pemerintah.",

    "Persyaratan administratif tinggi badan sesuai pengumuman: pria minimal 155 cm dan wanita minimal 150 cm.",

    "Memenuhi ketentuan tato dan tindik sesuai angka 2.b.2.g, termasuk pengecualian adat yang dibuktikan dengan surat keterangan ketua adat.",

    "Memiliki Surat Keterangan Catatan Kepolisian (SKCK) yang menyatakan berkelakuan baik.",

    "Bersedia menjalani ikatan dinas minimal lima tahun di wilayah formasi sejak diangkat sebagai CPNS Polri.",

    "Bersedia ditempatkan pada satuan kerja sesuai formasi yang dilamar.",

    "Surat ikatan dinas mencantumkan pengembalian biaya negara sebesar 20 kali biaya seleksi apabila mengundurkan diri sebagai CPNS serta biaya pendidikan apabila telah mengikuti Latsar.",

    "Hanya dapat mendaftar pada satu kebutuhan atau formasi jabatan.",
  ],

  /* ========================================
     PERSYARATAN AKADEMIK
  ======================================== */

  akademik: {
    umum: {
      ipkMin: 2.75,

      skalaIPK: 4.0,

      akreditasi:
        "Terakreditasi BAN-PT atau LAM yang berwenang.",
    },

    cumLaude: {
      ipkMin: null,

      predikat: "Dengan Pujian / Cum Laude",

      akreditasiPerguruanTinggi: "A/Unggul",

      akreditasiProgramStudi: "A/Unggul",

      catatan:
        "Akreditasi perguruan tinggi dan program studi mengikuti saat kelulusan. IPK minimum khusus cum laude tidak dinyatakan secara tersendiri.",
    },
  },

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    doc(
      "NIK dan Nomor Kartu Keluarga",

      "Digunakan untuk registrasi akun SSCASN. Dapat menggunakan nomor KK atau NIK kepala keluarga.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Nomor HP dan Email Aktif",

      "Digunakan untuk pembuatan dan verifikasi akun SSCASN."
    ),

    doc(
      "Kartu Tanda Penduduk (KTP)",

      "Unggah dokumen asli sesuai kolom SSCASN."
    ),

    doc(
      "Transkrip Nilai",

      "Unggah dokumen asli. IPK minimum formasi umum adalah 2,75."
    ),

    doc(
      "Ijazah dan Transkrip Legalisasi",

      "Bukti persyaratan IPK formasi umum berupa fotokopi ijazah dan transkrip nilai yang dilegalisasi minimal oleh Dekan atau pejabat setara. Ijazah tidak disebutkan secara terpisah dalam daftar unggahan awal; ikuti kolom SSCASN.",

      "prepare",
      null
    ),

    doc(
      "Surat Lamaran",

      "Ditujukan kepada Kapolri u.p. As SDM Kapolri di Jakarta, diketik menggunakan komputer, dan dibubuhi meterai Rp10.000."
    ),

    doc(
      "Surat Pernyataan Keterangan Diri",

      "Berisi lima butir pernyataan sesuai angka 2.b.2.b pengumuman dan dibubuhi meterai konvensional atau elektronik."
    ),

    doc(
      "Surat Pernyataan Ikatan Dinas",

      "Berisi tiga butir pernyataan sesuai angka 2.b.2.c pengumuman, termasuk kesediaan menjalani ikatan dinas minimal lima tahun."
    ),

    doc(
      "Sertifikat Akreditasi Program Studi",

      "Bukti akreditasi BAN-PT, LAM, atau lembaga akreditasi lain sesuai ketentuan."
    ),

    doc(
      "Sertifikat Profesi",

      "Berlaku untuk jabatan yang mensyaratkan sertifikasi profesi. Tidak dirinci secara khusus untuk kedua jabatan terkait S-1 Teknik Informatika.",

      "prepare",
      null
    ),

    doc(
      "Surat Keterangan Catatan Kepolisian (SKCK)",

      "Dipersyaratkan pada angka 2.b.2.h. Waktu unggah atau penyerahan tidak dinyatakan secara khusus.",

      "prepare",
      true
    ),

    doc(
      "Surat Keterangan Sehat dan Bebas Narkoba",

      "Persyaratan umum dari dokter instansi pemerintah. Tahap penyerahan dokumen belum dirinci.",

      "prepare",
      true
    ),

    doc(
      "Swafoto",

      "Dilakukan setelah melengkapi biodata pribadi sesuai petunjuk SSCASN."
    ),

    doc(
      "Kartu Informasi Akun",

      "Dicetak setelah menyelesaikan proses registrasi akun."
    ),

    doc(
      "Kartu Pendaftaran SSCASN",

      "Dicetak setelah menyelesaikan resume dan proses pendaftaran."
    ),

    doc(
      "Kartu Peserta SKD",

      "Disiapkan setelah dinyatakan lulus administrasi sesuai pengumuman pemanggilan.",

      "prepare",
      null
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama:
        "Bukti Predikat Dengan Pujian dan Akreditasi A/Unggul",

      kategori: "Cum Laude",

      keterangan:
        "Bukti predikat kelulusan dengan pujian serta akreditasi perguruan tinggi dan program studi A/Unggul pada saat kelulusan.",
    },

    {
      nama:
        "Dokumen Penyetaraan Ijazah dan Predikat Cum Laude",

      kategori:
        "Lulusan Perguruan Tinggi Luar Negeri (Cum Laude)",

      keterangan:
        "Dokumen kesetaraan pendidikan dan predikat kelulusan dengan pujian dari kementerian yang berwenang.",
    },

    {
      nama: "Surat Keterangan Adat",

      kategori: "Jika Berlaku",

      keterangan:
        "Surat dari ketua adat setempat sesuai pengecualian yang diatur dalam angka 2.b.2.g pengumuman.",
    },
  ],

  catatanDokumen:
    "Polri mewajibkan surat lamaran, surat pernyataan keterangan diri, dan surat pernyataan ikatan dinas. SKCK serta keterangan kesehatan merupakan persyaratan, tetapi tahap penyerahannya belum dirinci.",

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
      "Sertifikat TOEFL, IELTS, TOEIC, atau sertifikat kemampuan bahasa Inggris lainnya tidak tercantum dalam pengumuman awal CPNS Polri 2026.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    doc(
      "Pemilihan Titik Lokasi SKB CAT",

      "Pemilihan titik lokasi SKB CAT oleh peserta dijadwalkan pada 18–20 Maret 2027.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Kartu Peserta SKB dan Identitas",

      "Disiapkan berdasarkan pengumuman pemanggilan resmi panitia seleksi.",

      "prepare",
      null
    ),

    pending(
      "Dokumen Pemeriksaan Kesehatan (Rikkes)"
    ),

    pending(
      "Dokumen Penelusuran Mental Kepribadian (PMK)"
    ),

    pending(
      "Dokumen Tes Psikologi"
    ),
  ],

  /* ========================================
     DOKUMEN PASCA-SKB
  ======================================== */

  pascaSKB: [
    doc(
      "Daftar Riwayat Hidup (DRH)",

      "Peserta yang dinyatakan lulus akhir wajib melengkapi administrasi dan DRH pada Panitia Daerah (Panda) sesuai lokasi kebutuhan yang dipilih. Jadwal pengisian DRH adalah 3–17 Mei 2027.",

      "confirmed",
      true,
      sscasn
    ),

    ...[
      "Ijazah Asli",

      "Transkrip Nilai Asli",

      "Surat Keterangan Catatan Kepolisian (SKCK)",

      "Surat Keterangan Sehat Jasmani",

      "Surat Keterangan Sehat Rohani",

      "Surat Keterangan Bebas Narkoba",

      "Pasfoto Terbaru",

      "Surat Pernyataan Pemberkasan",
    ].map(pending),
  ],

  catatanPemberkasan:
    "Angka 2.e menetapkan pelengkapan administrasi dan DRH di Panda setelah lulus akhir. Daftar dokumen pemberkasan terperinci belum tersedia. SKCK dan kesehatan merupakan persyaratan awal, tetapi tahap penyerahannya tidak dirinci.",

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: 40,

    metode: "Computer Assisted Test (CAT BKN)",

    jadwal: "2–21 Februari 2027",

    pengumuman: "1–7 Maret 2027",

    dasarHukum:
      "Keputusan Menteri PANRB Nomor 674 Tahun 2026",

    passingGrade: null,

    catatanPassingGrade:
      "Pengumuman merujuk nilai ambang batas berdasarkan jenis kebutuhan dan Kepmen PANRB Nomor 674 Tahun 2026, tetapi tidak mencantumkan angka passing grade secara langsung.",

    maksimalPesertaSKB:
      "Peserta SKB paling banyak tiga kali jumlah kebutuhan jabatan berdasarkan peringkat terbaik setelah memenuhi nilai ambang batas SKD.",

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",

      "Tes Intelegensia Umum (TIU)",

      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Nilai SKD Tahun Anggaran 2024 dapat digunakan sesuai ketentuan Panselnas.",

        "Peserta harus memenuhi nilai ambang batas SKD 2026 sesuai jenis kebutuhan yang dilamar.",

        "Kelulusan menuju SKB mengikuti peringkat terbaik dengan batas maksimal tiga kali kebutuhan jabatan.",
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

        bobot: 70,

        bobotAkhir: 42,

        jadwal: "30 Maret – 6 April 2027",

        deskripsi:
          "Mengukur penguasaan pengetahuan dan keterampilan sesuai standar kompetensi jabatan.",
      },

      {
        nama: "Tes Psikologi Polri",

        bobot: 30,

        bobotAkhir: 18,

        jadwal: "Mengikuti jadwal Panda",

        deskripsi:
          "Mengukur aspek kecerdasan, kepribadian, dan sikap kerja.",
      },

      {
        nama: "Pemeriksaan Kesehatan (Rikkes)",

        bobot: null,

        bobotAkhir: null,

        menggugurkan: true,

        jadwal: "Mengikuti jadwal Panda",

        deskripsi:
          "Pemeriksaan kesehatan menggunakan penilaian kualitatif Memenuhi Syarat atau Tidak Memenuhi Syarat.",
      },

      {
        nama:
          "Penelusuran Mental Kepribadian (PMK)",

        bobot: null,

        bobotAkhir: null,

        menggugurkan: true,

        jadwal: "Mengikuti jadwal Panda",

        deskripsi:
          "Penilaian moral, mental, dan kepribadian dengan hasil Memenuhi Syarat atau Tidak Memenuhi Syarat.",
      },
    ],

    jadwalNonCAT:
      "Jadwal peserta mengikuti Panda. Pengiriman keputusan hasil tes psikologi dan PMK ke Panpus dijadwalkan pada 12 April 2027.",

    passingGradePsikotes: null,

    passingGradePMK: 60,

    /* ======================================
       PENELUSURAN MENTAL KEPRIBADIAN
    ====================================== */

    pmk: {
      minimum: 60,

      menggugurkan: true,

      hasil: [
        {
          kondisi: "Nilai minimal 60",

          status: "Memenuhi Syarat (MS)",
        },

        {
          kondisi: "Nilai di bawah 60",

          status: "Tidak Memenuhi Syarat (TMS)",
        },
      ],

      catatan:
        "Temuan penyimpangan yang didukung fakta dapat menyebabkan peserta dinyatakan TMS. Ambang nilai PMK bukan passing grade tes psikologi.",
    },

    /* ======================================
       PEMERIKSAAN KESEHATAN
    ====================================== */

    kesehatan: {
      menggugurkan: true,

      sistem: "MS / TMS",

      komponen: [
        "Pemeriksaan kesehatan fisik",

        "Pemeriksaan laboratorium",

        "Pemeriksaan kesehatan jiwa",
      ],

      catatan:
        "Penilaian kualitatif mengikuti ketentuan Pusdokkes Polri. Stakes 1–3 dinyatakan MS sesuai kriteria, sedangkan stakes 4 dinyatakan TMS.",
    },

    /* ======================================
       MATERI BELAJAR
    ====================================== */

    materiTeknis: [],

    materiAkademik: [],

    materiPsikotes: [
      "Kecerdasan",

      "Kepribadian",

      "Sikap kerja",
    ],

    materiWawancara: [],

    catatan:
      "Bobot SKD adalah 40% dan SKB 60%. SKB CAT BKN memiliki bobot 70% dari SKB atau 42% nilai akhir, sedangkan tes psikologi memiliki bobot 30% dari SKB atau 18% nilai akhir. Rikkes dan PMK menggunakan sistem MS/TMS. Nilai minimum PMK adalah 60, bukan passing grade psikologi.",
  },

  /* ========================================
     TIMELINE POLRI
     26 TAHAPAN BERTANGGAL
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
      "Pengumuman Daftar Peserta, Waktu dan Tempat SKB CAT",
      "2027-03-24",
      "2027-03-29",
    ],

    [
      "Pelaksanaan SKB CPNS",
      "2027-03-30",
      "2027-04-06",
    ],

    [
      "Pengiriman Keputusan Hasil Tes Psikologi dan PMK ke Panpus",
      "2027-04-12",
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

  timelinePending: [
    {
      title: "Pengangkatan dan Penempatan",

      start: null,

      end: null,

      catatan: "Menyesuaikan jadwal dari BKN.",
    },
  ],

  catatanTimeline:
    "Lampiran B halaman 125–126 memuat 26 kegiatan bertanggal dan satu kegiatan pengangkatan atau penempatan tanpa tanggal pasti. Tanggal 12 April 2027 merupakan jadwal pengiriman hasil psikologi dan PMK ke Panpus, bukan tanggal ujian peserta.",

  /* ========================================
     DOKUMEN EKSTERNAL
  ======================================== */

  dokumen: [
    {
      title: "Pengumuman Seleksi CPNS Polri 2026",

      type: "Portal Pengumuman",

      url: portal,
    },

    {
      title: "Lampiran A – Rincian Formasi Jabatan",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title: "Lampiran B – Jadwal Seleksi CPNS Polri",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title:
        "Lampiran C – Lokasi SKB Tambahan dan Pemberkasan",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title: "Portal Pendaftaran SSCASN",

      type: "Portal",

      url: sscasn,
    },

    {
      title: "Portal CPNS Polri",

      type: "Portal",

      url: portal,
    },

    {
      title: "Website Resmi Polri",

      type: "Portal",

      url: website,
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: null,

    whatsapp: null,

    telepon: null,

    telegram: null,

    jamLayanan: null,

    instagram: null,

    twitter: null,

    pengaduan: null,

    catatan:
      "Panitia seleksi menyediakan layanan pengaduan terkait proses seleksi CPNS Polri 2026. Kontak spesifik tidak tercantum dalam PDF pengumuman.",
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pendaftaran dan seluruh tahapan seleksi CPNS Polri tidak dipungut biaya.",

    "Pelamar hanya dapat memilih satu kebutuhan atau formasi jabatan.",

    "Seleksi administrasi menggunakan sistem Memenuhi Syarat (MS) atau Tidak Memenuhi Syarat (TMS).",

    "Peserta wajib mengikuti seluruh tahapan seleksi sesuai jadwal dan ketentuan panitia.",

    "Peserta yang tidak memenuhi ketentuan seleksi dapat dinyatakan gugur.",

    "Dilarang menggunakan sponsor, koneksi, atau memberikan sesuatu kepada pihak lain untuk memengaruhi kelulusan.",

    "Kecurangan atau pemberian data dan dokumen yang tidak benar dapat membatalkan kelulusan peserta.",

    "Kelulusan akhir ditentukan berdasarkan integrasi nilai SKD dan SKB.",

    "Apabila nilai akhir sama, penentuan kelulusan menggunakan nilai kumulatif SKD tertinggi.",

    "Apabila nilai masih sama, penentuan kelulusan menggunakan urutan TKP, TIU, dan TWK tertinggi.",

    "Apabila nilai masih sama, penentuan kelulusan menggunakan IPK tertinggi, kemudian usia tertinggi.",

    "Peserta yang dinyatakan lulus akhir wajib melengkapi berkas administrasi dan DRH melalui Panda sesuai lokasi formasi.",

    "Perubahan jadwal diumumkan melalui SSCASN atau portal CPNS Polri.",

    "Keputusan panitia seleksi bersifat final sesuai ketentuan pengumuman.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "Terdapat 61 baris penempatan dari Lampiran A, terdiri dari 60 entri Pranata Komputer Ahli Pertama dan satu entri Manggala Informatika Ahli Pertama. Wilayah dikelompokkan berdasarkan nama Polda atau satuan kerja tingkat Mabes Polri. SKB tambahan dan pemberkasan mengikuti Panda sesuai Lampiran C.",

  catatanKelayakan:
    "S-1 Teknik Informatika tercantum secara eksplisit pada Pranata Komputer Ahli Pertama dan Manggala Informatika Ahli Pertama. Pranata Komputer Terampil tidak dihitung karena menggunakan kualifikasi D-III. Kelayakan pendidikan bukan jaminan memenuhi seluruh persyaratan lainnya.",
};

/* ========================================
   EXPORT
======================================== */

export default polri;
