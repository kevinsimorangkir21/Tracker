
// src/data/instansi/kemenkeu.js

const portal = "https://rekrutmen.kemenkeu.go.id/";
const pengumuman = `${portal}pengumuman/`;
const website = "https://www.kemenkeu.go.id/";
const sscasn = "https://sscasn.bkn.go.id/";

/* ========================================
   KUALIFIKASI PENDIDIKAN
======================================== */

const ti = [
  "S-1 Teknik Informatika",
  "S-1 Teknologi Informasi",
  "S-1 Sistem dan Teknologi Informasi",
  "S-1 Ilmu Komputer",
];

const si = [
  "S-1 Teknik Informatika",
  "S-1 Sistem Informasi",
  "S-1 Sistem dan Teknologi Informasi",
  "S-1 Ilmu Komputer",
];

const manajemen = [
  "S-1 Manajemen",
  ...ti,
  "S-1 Administrasi Publik",
];

const beaCukai = [
  ...ti,
  "S-1 Statistika",
  "S-1 Sains Data",
  "S-1 Matematika",
  "S-1 Hukum",
  "S-1 Ilmu Hukum",
  "S-1 Ilmu Komunikasi",
  "S-1 Komunikasi",
  "S-1 Hubungan Masyarakat",
  "S-1 Manajemen Komunikasi",
  "S-1 Komunikasi dan Pengembangan Masyarakat",
  "S-1 Kimia",
  "S-1 Farmasi",
  "S-1 Hubungan Internasional",
  "S-1 Psikologi",
];

const pajak = [
  ...ti,
  "S-1 Ilmu Informatika",
  "S-1 Sistem Informasi",
  "S-1 Teknik Komputer",
];

/* ========================================
   UNIT INDUK
======================================== */

const setjen = "Sekretariat Jenderal";

const djppr =
  "Direktorat Jenderal Pengelolaan Pembiayaan dan Risiko";

const djpb =
  "Direktorat Jenderal Perbendaharaan";

const batii =
  "Badan Teknologi, Informasi, dan Intelijen Keuangan";

const djbc =
  "Direktorat Jenderal Bea dan Cukai";

const djsp =
  "Direktorat Jenderal Stabilitas dan Pengembangan Sektor Keuangan";

const djp =
  "Direktorat Jenderal Pajak";

const djkn =
  "Direktorat Jenderal Kekayaan Negara";

const itjen =
  "Inspektorat Jenderal";

/* ========================================
   SUBUNIT PENEMPATAN
======================================== */

const bmn =
  "Biro Manajemen Barang Milik Negara dan Pengadaan";

const komunikasi =
  "Biro Komunikasi dan Layanan Informasi | Bagian Manajemen Strategi Komunikasi";

const perubahan =
  "Pusat Manajemen Transformasi dan Perubahan | Bidang Program dan Manajemen Pengetahuan | Subbidang Manajemen Pengetahuan";

/* ========================================
   DATA ALOKASI PENEMPATAN

   Format:
   [
     Nomor Lampiran,
     Halaman PDF,
     Jumlah Kebutuhan,
     Unit Induk,
     Rincian Unit,
     Kualifikasi Pendidikan
   ]
======================================== */

const rows = [
  [
    22,
    7,
    1,
    setjen,
    `${bmn} | Bagian Manajemen Pengadaan | Subbagian Pengelolaan Pengadaan Barang/Jasa I`,
    si,
  ],

  [
    33,
    8,
    1,
    djppr,
    `Sekretariat ${djppr} | Bagian Sumber Daya Manusia | Subbagian Manajemen Informasi dan Layanan Sumber Daya Manusia`,
    si,
  ],

  [
    35,
    8,
    1,
    djppr,
    `Sekretariat ${djppr} | Bagian Komunikasi dan Layanan Informasi | Subbagian Manajemen Strategi Komunikasi`,
    ti,
  ],

  [
    47,
    9,
    4,
    setjen,
    "Biro Umum | Bagian Organisasi, Tata Laksana, dan Komunikasi | Subbagian Jabatan Fungsional",
    si,
  ],

  [
    52,
    9,
    2,
    djpb,
    "Direktorat Sistem Informasi dan Teknologi Perbendaharaan | Subdirektorat Pengelolaan Strategi Sistem Informasi Perbendaharaan | Seksi Perencanaan Strategis dan Penjaminan Mutu Sistem Informasi",
    ti,
  ],

  [
    57,
    10,
    1,
    setjen,
    `${komunikasi} | Subbagian Strategi Komunikasi`,
    si,
  ],

  [
    58,
    10,
    11,
    setjen,
    `${bmn} | Bagian Perencanaan Barang Milik Negara | Subbagian Perencanaan Barang Milik Negara III`,
    si,
  ],

  [
    93,
    13,
    53,
    djbc,
    `Sekretariat ${djbc} | Bagian Administrasi Kepegawaian | Subbagian Mutasi Kepegawaian`,
    beaCukai,
  ],

  [
    95,
    13,
    12,
    batii,
    perubahan,
    manajemen,
  ],

  [
    100,
    13,
    3,
    djsp,
    "Direktorat Pengembangan Perbankan, Pasar Keuangan, dan Pembiayaan Lainnya | Subdirektorat Program dan Manajemen Pengetahuan | Seksi Manajemen Pengetahuan",
    ti,
  ],

  [
    103,
    14,
    3,
    batii,
    perubahan,
    manajemen,
  ],

  [
    108,
    14,
    3,
    batii,
    perubahan,
    manajemen,
  ],

  [
    139,
    16,
    86,
    djp,
    "Direktorat Pemeriksaan dan Penilaian | Subdirektorat Pemeriksaan Transaksi Khusus | Seksi Pemeriksaan Wajib Pajak Sektor Sumber Daya Alam",
    pajak,
  ],

  [
    153,
    18,
    15,
    batii,
    "Pusat Pengembangan Sistem Informasi | Bidang Program dan Manajemen Pengetahuan | Subbidang Manajemen Pengetahuan",
    ti,
  ],

  [
    158,
    18,
    16,
    djkn,
    "Direktorat Perumusan Kebijakan Kekayaan Negara | Subdirektorat Perumusan Kebijakan Barang Milik Negara I | Seksi Perumusan Kebijakan Barang Milik Negara IB",
    ti,
  ],

  [
    162,
    18,
    1,
    itjen,
    `Sekretariat ${itjen} | Bagian Kepatuhan, Kinerja, dan Hukum | Subbagian Manajemen Kinerja dan Risiko`,
    ti,
  ],
];

/* ========================================
   LOCATION GENERATOR
======================================== */

const lokasi = rows.map(
  ([
    noLampiran,
    halamanPDF,
    jumlah,
    unitInduk,
    rincian,
    pendidikan,
  ]) => ({
    id: `kemenkeu-${noLampiran}`,

    noLampiran,
    halamanPDF,

    halamanLampiran: halamanPDF - 4,

    nama: `Kementerian Keuangan | ${unitInduk} | ${rincian}`,

    unitInduk,

    wilayah: "Kota/provinsi tidak dirinci",

    pendidikan,

    jumlah,

    umum: null,
    disabilitas: null,
    cumLaude: null,
    papua: null,

    rincianTersedia: true,
  })
);

/* ========================================
   TOTAL KEBUTUHAN
======================================== */

const jumlah = lokasi.reduce(
  (sum, item) => sum + item.jumlah,
  0
);

/* ========================================
   JABATAN
======================================== */

const posisi = [
  {
    id: "penelaah-teknis-kebijakan",

    kode: null,

    nama: "Penelaah Teknis Kebijakan",

    eligible: true,

    jumlah,

    umum: null,
    disabilitas: null,
    cumLaude: null,
    papua: null,

    ipkMin: null,

    usiaMin: null,
    usiaMax: null,

    penghasilanMin: null,
    penghasilanMax: null,

    pendidikan: [
      ...new Set(
        lokasi.flatMap((item) => item.pendidikan)
      ),
    ],

    lokasi,

    catatanPendidikan:
      "Daftar gabungan; kualifikasi selain S-1 Teknik Informatika berbeda antar baris. Lihat pendidikan masing-masing lokasi.",
  },
];

/* ========================================
   DOCUMENT HELPER
======================================== */

const pending = (
  nama,
  keterangan = "Menunggu pengumuman teknis resmi Kemenkeu."
) => ({
  nama,
  keterangan,
  status: "pending",
  wajib: null,
});

/* ========================================
   MAIN DATA
======================================== */

const kemenkeu = {
  id: "kemenkeu",

  slug: "kemenkeu",

  nama: "Kementerian Keuangan Republik Indonesia",

  singkatan: "Kemenkeu",

  jenis: "Kementerian",

  tahun: 2026,

  seleksi: "CPNS",

  pendidikan: "S-1 Teknik Informatika",

  eligible: true,

  status: "eligible",

  statusPendaftaran: "belum-terverifikasi",

  website,

  rekrutmen: portal,

  logoUrl: null,

  sumber: {
    nomor: "Keputusan Menteri PANRB Nomor 675 Tahun 2026",

    tanggal: "19 November 2026",

    url: pengumuman,

    catatan:
      "PDF penetapan kebutuhan 39 halaman; tautan PDF langsung belum terverifikasi. URL mengarah ke daftar pengumuman resmi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: jumlah,

  totalUmum: null,

  totalDisabilitas: null,

  totalCumLaude: null,

  totalPapua: null,

  totalInstansiKeseluruhan: 1915,

  statistikKeseluruhan: {
    jumlah: 1915,

    umum: null,

    disabilitas: null,

    cumLaude: null,

    papua: null,
  },

  catatanKuota:
    "213 alokasi pada 16 baris yang secara eksplisit menerima S-1 Teknik Informatika. Kuota bersama seluruh pendidikan yang diterima; jenis kebutuhan umum/khusus tidak dirinci. Penetapan kebutuhan bukan pengumuman pembukaan pendaftaran.",

  posisi,

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Kualifikasi pendidikan harus sesuai baris alokasi penempatan.",

    "IPK, batas usia, akreditasi dan persyaratan lainnya menunggu pengumuman teknis Kemenkeu.",
  ],

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    pending(
      "KTP dan Kartu Keluarga"
    ),

    pending(
      "Ijazah Asli"
    ),

    pending(
      "Transkrip Nilai Asli"
    ),

    pending(
      "Bukti Akreditasi"
    ),

    pending(
      "Surat Lamaran dan Pernyataan"
    ),

    pending(
      "Pasfoto dan Swafoto"
    ),

    pending(
      "Kartu Pendaftaran SSCASN"
    ),

    pending(
      "Kartu Peserta SKD"
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [],

  /* ========================================
     TOEFL / IELTS
  ======================================== */

  bahasaInggris: {
    wajib: null,

    status: "pending-verification",

    tahap: null,

    jenisSertifikat: null,

    masaPenerbitan: null,

    scores: [],

    catatan:
      "Kepmen penetapan kebutuhan tidak menetapkan persyaratan TOEFL/IELTS. Belum diketahui apakah diwajibkan dalam pengumuman teknis.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    pending(
      "Kartu Peserta SKB"
    ),

    pending(
      "Identitas Diri"
    ),

    pending(
      "Dokumen Tambahan SKB"
    ),
  ],

  /* ========================================
     DOKUMEN PASCA-SKB
  ======================================== */

  pascaSKB: [
    pending(
      "Daftar Riwayat Hidup (DRH)"
    ),

    pending(
      "Ijazah dan Transkrip Nilai"
    ),

    pending(
      "SKCK"
    ),

    pending(
      "Surat Keterangan Sehat Jasmani dan Rohani"
    ),

    pending(
      "Surat Keterangan Bebas Narkoba"
    ),

    pending(
      "Surat Pernyataan Pemberkasan"
    ),

    pending(
      "Pasfoto Terbaru"
    ),
  ],

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: null,

    metode: null,

    jadwal: null,

    pengumuman: null,

    passingGrade: null,

    materi: [],

    nilaiSKD2024: {
      diperbolehkan: null,

      ketentuan: [],
    },
  },

  /* ========================================
     SELEKSI KOMPETENSI BIDANG
  ======================================== */

  skb: {
    bobot: null,

    komponen: [],

    jadwalNonCAT: null,

    passingGradePsikotes: null,

    materiTeknis: [],

    materiAkademik: [],

    materiPsikotes: [],

    materiWawancara: [],

    catatan:
      "Metode, bobot, materi dan tes tambahan belum tercantum pada dokumen penetapan kebutuhan.",
  },

  /* ========================================
     TIMELINE KEMENKEU
  ======================================== */

  timeline: [],

  /* ========================================
     DOKUMEN EKSTERNAL
  ======================================== */

  dokumen: [
    {
      title: "Daftar Pengumuman Rekrutmen Kemenkeu",

      type: "Portal",

      url: pengumuman,
    },

    {
      title: "Portal Rekrutmen CASN Kemenkeu",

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

  helpdesk: null,

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Penetapan kebutuhan belum sama dengan pembukaan pendaftaran.",

    "Verifikasi jenis kebutuhan, kualifikasi, dan jadwal melalui portal resmi sebelum melamar.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "16 baris alokasi, 14 nama unit unik. Nomor 95, 103, dan 108 mempunyai nama unit dan pendidikan yang sama, tetapi merupakan baris alokasi terpisah dalam lampiran. Tidak diasumsikan sebagai tiga pilihan pendaftaran terpisah. Kota/provinsi tidak dirinci.",

  catatanPemberkasan:
    "Checklist dokumen hanya referensi persiapan. Tidak ada dokumen pemberkasan yang dikonfirmasi oleh Kepmen ini.",

  catatanKelayakan:
    "S-1 Teknik Informatika tercantum pada Penelaah Teknis Kebijakan. Kelayakan akademik lain dan status pembukaan pendaftaran perlu diverifikasi.",
};

/* ========================================
   EXPORT
======================================== */

export default kemenkeu;
