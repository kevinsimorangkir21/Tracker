
// src/data/instansi/kemenkum.js

const website = "https://www.kemenkum.go.id/";
const portal = "https://casn.kemenkum.go.id/";
const sscasn = "https://daftar-sscasn.bkn.go.id/";
const helpdesk = "https://layanan-casn.kemenkum.go.id/";
const banpt = "https://service.banpt.or.id/bianglala/bianglala.php";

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
    "Referensi persiapan; format, penerbit, masa berlaku dan kewajiban menunggu pengumuman pemberkasan resmi.",
    "pending",
    null
  );

/* ========================================
   KUALIFIKASI PENDIDIKAN
======================================== */

const pendidikanPranata = [
  "D-IV Sistem Informasi",
  "D-IV Ilmu Komputer",
  "D-IV Teknologi Informasi",
  "D-IV Teknik Komputer",
  "D-IV Teknik Informatika",
  "D-IV Ilmu Informatika",
  "D-IV Teknik Komputer dan Informatika",
  "S-1 Teknologi Informasi",
  "S-1 Teknik Informatika",
  "S-1 Ilmu Komputer",
  "S-1 Informatika",
  "S-1 Teknik Komputer",
  "S-1 Ilmu Informatika",
  "S-1 Sistem Informasi",
];

const pendidikanSPBE = [
  "D-IV Sistem Informasi",
  "D-IV Ilmu Informatika",
  "D-IV Ilmu Komputer",
  "D-IV Teknologi Informasi",
  "D-IV Teknik Komputer",
  "D-IV Teknik Informatika",
  "S-1 Teknologi Informasi",
  "S-1 Teknik Informatika",
  "S-1 Ilmu Komputer",
  "S-1 Teknik Komputer",
  "S-1 Ilmu Informatika",
  "S-1 Sistem Informasi",
];

/* ========================================
   POSITION GENERATOR
======================================== */

function createPosition(
  id,
  nama,
  noLampiran,
  pendidikan,
  umum,
  cumLaude,
  disabilitas,
  papua
) {
  const jumlah =
    umum + cumLaude + disabilitas + papua;

  return {
    id,
    nama,

    kode: null,
    eligible: true,

    noLampiran,
    halamanPDF: 15,

    pendidikan,

    umum,
    cumLaude,
    disabilitas,
    papua,
    jumlah,

    ipkMin: 2.75,

    usiaMin: 18,
    usiaMax: 35,

    penghasilanMin: null,
    penghasilanMax: null,

    lokasi: [
      {
        id: `${id}-gabungan`,

        nama:
          "Unit Pusat dan Kantor Wilayah Kementerian Hukum",

        wilayah:
          "Unit Pusat dan Kantor Wilayah (rincian wilayah belum tersedia)",

        pendidikan,

        umum,
        cumLaude,
        disabilitas,
        papua,
        jumlah,

        noLampiran,
        halamanPDF: 15,

        rincianTersedia: false,
      },
    ],
  };
}

/* ========================================
   JABATAN
======================================== */

const posisi = [
  createPosition(
    "pranata-komputer-ahli-pertama",

    "Pranata Komputer Ahli Pertama",

    11,

    pendidikanPranata,

    186,
    5,
    6,
    3
  ),

  createPosition(
    "penata-kelola-informatika-spbe-ahli-pertama",

    "Penata Kelola Informatika Sistem Pemerintahan Berbasis Elektronik (SPBE) Ahli Pertama",

    12,

    pendidikanSPBE,

    70,
    2,
    3,
    1
  ),
];

/* ========================================
   QUOTA HELPER
======================================== */

const sum = (field) =>
  posisi.reduce(
    (total, item) => total + item[field],
    0
  );

/* ========================================
   MAIN DATA
======================================== */

const kemenkum = {
  id: "kemenkum",
  slug: "kemenkum",

  nama: "Kementerian Hukum Republik Indonesia",
  singkatan: "Kemenkum",
  jenis: "Kementerian",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: true,
  status: "eligible",

  website,
  rekrutmen: portal,
  logoUrl: null,

  sumber: {
    nomor: "SEK.2-KP.02.01-326",

    tanggal: "27 November 2026",

    url: portal,

    catatan:
      "Pengumuman Seleksi Pengadaan CPNS Kementerian Hukum Tahun Anggaran 2026 sebanyak 17 halaman. Tautan langsung PDF belum diverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: sum("jumlah"),

  totalUmum: sum("umum"),

  totalCumLaude: sum("cumLaude"),

  totalDisabilitas: sum("disabilitas"),

  totalPapua: sum("papua"),

  totalInstansiKeseluruhan: 1297,

  totalJabatanKeseluruhan: 15,

  statistikKeseluruhan: {
    umum: 1219,
    cumLaude: 26,
    disabilitas: 26,
    papua: 26,

    jumlah: 1297,
  },

  catatanKuota:
    "Kuota kedua jabatan berlaku bersama untuk semua kualifikasi pendidikan yang diterima, bukan eksklusif S-1 Teknik Informatika.",

  posisi,

  /* ========================================
     UNIT KERJA
  ======================================== */

  unitKerja: [
    "Sekretariat Jenderal",

    "Inspektorat Jenderal",

    "Direktorat Jenderal Peraturan Perundang-undangan",

    "Direktorat Jenderal Kekayaan Intelektual",

    "Direktorat Jenderal Administrasi Hukum Umum",

    "Badan Pembinaan Hukum Nasional",

    "Badan Strategi Kebijakan Hukum",

    "Badan Pengembangan Sumber Daya Manusia Hukum",

    "Kantor Wilayah Kementerian Hukum",

    "Balai Pelatihan Hukum",
  ],

  catatanLokasi:
    "Lampiran halaman 15 hanya menetapkan Unit Pusat dan Kantor Wilayah secara gabungan untuk kedua jabatan. Tidak ada pembagian kuota per kantor, kota, provinsi, atau unit eselon. Daftar unit kerja Bab I adalah cakupan keseluruhan instansi, bukan penetapan lokasi masing-masing jabatan.",

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia yang bertakwa kepada Tuhan Yang Maha Esa serta setia kepada Pancasila, UUD 1945, dan NKRI.",

    "Berusia minimal 18 tahun dan maksimal 35 tahun terhitung per tanggal 27 November 2026 untuk pelamar S-1 dan D-IV.",

    "Tidak pernah dipidana dengan pidana penjara dua tahun atau lebih berdasarkan putusan pengadilan yang berkekuatan hukum tetap.",

    "Tidak memiliki riwayat pemberhentian sebagaimana dilarang dalam Bab IV.A.4 pengumuman.",

    "Tidak berkedudukan sebagai CPNS, PNS, prajurit TNI, atau anggota Polri, dan/atau tidak sedang menjalani perjanjian kerja, kontrak kerja, maupun ikatan dinas dengan pihak mana pun.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Tidak terlibat dalam organisasi terlarang atau organisasi kemasyarakatan yang dicabut status badan hukumnya.",

    "Memiliki kualifikasi pendidikan sesuai persyaratan jabatan.",

    "Merupakan lulusan perguruan tinggi dan/atau program studi yang terakreditasi dengan IPK minimal 2,75.",

    "Sehat jasmani dan rohani.",

    "Bersedia ditempatkan pada unit kerja Kementerian Hukum di seluruh Indonesia.",

    "Tidak memiliki ketergantungan terhadap narkotika, obat-obatan terlarang, atau sejenisnya.",

    "Tidak pernah melakukan atau terlibat tindakan pelanggaran seleksi dalam tiga periode seleksi CASN sebelumnya.",
  ],

  /* ========================================
     PERSYARATAN AKADEMIK
  ======================================== */

  akademik: {
    umum: {
      ipkMin: 2.75,

      akreditasi: "Terakreditasi",
    },

    cumLaude: {
      ipkMin: 2.75,

      predikat: "Dengan Pujian / Cum Laude",

      akreditasiPerguruanTinggi: "A/Unggul",

      akreditasiProgramStudi: "A/Unggul",

      catatan:
        "Pelamar yang lulus mulai tanggal 28 Agustus 2025 wajib melampirkan dokumen kriteria predikat kelulusan dari perguruan tinggi.",
    },

    disabilitas: {
      ipkMin: 2.75,

      catatan:
        "Disabilitas fisik sesuai kriteria Bab III dan IV pengumuman.",
    },

    papua: {
      ipkMin: 2.75,

      catatan:
        "Orang Asli Papua sesuai ketentuan garis keturunan dalam Bab III dan IV.",
    },
  },

  /* ========================================
     DOKUMEN PRA-SKD
     Bab V Halaman 3–5
  ======================================== */

  praSKD: [
    doc(
      "KTP Elektronik",

      "Unggah e-KTP saat membuat akun SSCASN untuk verifikasi data kependudukan."
    ),

    doc(
      "Data Kependudukan / Kartu Keluarga",

      "Siapkan data kependudukan untuk registrasi akun sesuai petunjuk SSCASN.",

      "prepare",
      null
    ),

    doc(
      "Swafoto",

      "Swafoto menggunakan pakaian formal dan sopan serta pencahayaan yang memadai saat pembuatan akun SSCASN."
    ),

    doc(
      "Surat Lamaran dan Surat Pernyataan",

      "Dibuat melalui akun SSCASN, diunduh, dicetak, ditandatangani menggunakan pena hitam, serta dibubuhi meterai tempel atau e-meterai Rp10.000. Kedua surat digabungkan dalam satu dokumen unggahan.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Ijazah Asli",

      "Scan berwarna dokumen asli. Digabungkan dengan transkrip nilai dan bukti akreditasi sebagai dokumen riwayat pendidikan, dengan pengecualian ketentuan formasi lulusan terbaik."
    ),

    doc(
      "Transkrip Nilai Asli",

      "Scan berwarna dokumen asli dengan IPK minimal 2,75. Digabungkan dengan ijazah dan bukti akreditasi sesuai Bab V.2.b."
    ),

    doc(
      "Bukti Akreditasi Perguruan Tinggi dan Program Studi",

      "Akreditasi pada tahun kelulusan. Menggunakan cetakan data BAN-PT, surat akreditasi dari kementerian berwenang, atau dokumen penyetaraan bagi lulusan luar negeri. Khusus formasi lulusan terbaik, dokumen akreditasi tidak digabung dengan ijazah dan transkrip.",

      "confirmed",
      true,
      banpt
    ),

    doc(
      "Kartu Pendaftaran SSCASN",

      "Siapkan sebagai bukti penyelesaian proses pendaftaran sesuai petunjuk SSCASN.",

      "prepare",
      null
    ),

    doc(
      "Kartu Peserta SKD",

      "Diberikan setelah pelamar dinyatakan memenuhi syarat seleksi administrasi. Siapkan sesuai pengumuman pemanggilan."
    ),

    doc(
      "Identitas Diri untuk SKD",

      "Siapkan identitas asli sesuai tata tertib dan pengumuman pelaksanaan ujian.",

      "prepare",
      null
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Bukti Predikat Cum Laude",

      kategori: "Putra/Putri Lulusan Terbaik",

      keterangan:
        "Predikat dengan pujian harus tercantum pada ijazah dan/atau transkrip nilai. Pelamar yang lulus mulai 28 Agustus 2025 juga wajib menyertakan dokumen kriteria predikat kelulusan dari perguruan tinggi.",
    },

    {
      nama: "Bukti Akreditasi A/Unggul",

      kategori: "Putra/Putri Lulusan Terbaik",

      keterangan:
        "Perguruan tinggi dan program studi wajib terakreditasi A/Unggul pada tahun kelulusan. Dokumen akreditasi diunggah terpisah dari ijazah dan transkrip nilai.",
    },

    {
      nama: "Dokumen Penyetaraan Ijazah dan Transkrip",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Dokumen penyetaraan dari kementerian yang berwenang. Khusus formasi lulusan terbaik harus menyatakan kesetaraan predikat cum laude.",
    },

    {
      nama: "Dokumen Penyetaraan Akreditasi",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Dokumen penyetaraan akreditasi dari kementerian berwenang. Khusus formasi lulusan terbaik harus menyatakan kesetaraan A/Unggul.",
    },

    {
      nama: "Surat Keterangan Dokter",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Surat keterangan dokter dari Rumah Sakit Pemerintah atau Rumah Sakit TNI/Polri yang menerangkan jenis disabilitas pelamar.",
    },

    {
      nama: "Video Aktivitas Sehari-hari",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video aktivitas sehari-hari sesuai jabatan untuk keperluan verifikasi panitia. Diunggah melalui YouTube dan tautannya dicantumkan pada submenu Biodata Diri dalam menu Profil SSCASN.",
    },

    {
      nama: "Surat Keterangan Keturunan Papua",

      kategori: "Orang Asli Papua (OAP)",

      keterangan:
        "Surat dari lurah, kepala desa, kepala suku, atau Ketua Majelis Rakyat Papua yang menerangkan garis keturunan dari ayah dan/atau ibu asli Papua.",
    },

    {
      nama: "Akta Kelahiran atau Surat Keterangan Lahir",

      kategori: "Orang Asli Papua (OAP)",

      keterangan:
        "Dokumen terbitan Disdukcapil, baik format lama bertanda tangan basah dan stempel maupun format elektronik dengan QR Code atau barcode.",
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
      "Sertifikat TOEFL, IELTS, atau sertifikat kemampuan bahasa Inggris lainnya tidak tercantum dalam pengumuman awal CPNS Kementerian Hukum 2026. Pantau pengumuman lanjutan.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    doc(
      "Pemilihan Titik Lokasi SKB",

      "Pemilihan titik lokasi SKB dijadwalkan pada 18–20 Maret 2027.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Kartu Peserta SKB",

      "Siapkan sesuai pengumuman jadwal pelaksanaan SKB pada 24–29 Maret 2027.",

      "prepare",
      null
    ),

    doc(
      "Identitas Diri",

      "Siapkan dokumen identitas asli sesuai tata tertib pelaksanaan SKB.",

      "prepare",
      null
    ),

    doc(
      "Dokumen Tambahan SKB",

      "Tidak dirinci dalam pengumuman awal. Pantau pengumuman pemanggilan resmi Kementerian Hukum.",

      "pending",
      null,
      portal
    ),
  ],

  /* ========================================
     DOKUMEN PASCA-SKB
  ======================================== */

  pascaSKB: [
    doc(
      "Daftar Riwayat Hidup (DRH)",

      "Pengisian DRH untuk penetapan NIP dijadwalkan pada 3–17 Mei 2027 setelah dinyatakan lulus akhir.",

      "confirmed",
      true,
      sscasn
    ),

    ...[
      "Surat Keterangan Catatan Kepolisian (SKCK)",

      "Surat Keterangan Sehat Jasmani",

      "Surat Keterangan Sehat Rohani",

      "Surat Keterangan Bebas Narkoba",

      "Ijazah dan Transkrip Nilai Asli",

      "Surat Pernyataan Pemberkasan",

      "Pasfoto Terbaru",
    ].map(pending),
  ],

  catatanPemberkasan:
    "Pengumuman awal hanya menetapkan jadwal DRH dan usul penetapan NIP, tetapi belum merinci dokumen pemberkasan. Dokumen berstatus pending bukan persyaratan resmi yang sudah dikonfirmasi.",

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: 40,

    metode: "Computer Assisted Test (CAT BKN)",

    durasiMenit: 100,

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

      cumLaude: {
        kumulatif: 311,
        TIU: 85,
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

    maksimalPesertaSKB:
      "Peserta harus memenuhi nilai ambang batas dan masuk peringkat terbaik sampai tiga kali alokasi kebutuhan pada jabatan, jenis formasi, dan pengelompokan yang sama.",

    materi: [
      "TWK: 30 soal, nilai maksimal 150",

      "TIU: 35 soal, nilai maksimal 175",

      "TKP: 45 soal, nilai maksimal 225",
    ],

    /* ======================================
       DETAIL MATERI SKD
    ====================================== */

    detailMateri: {
      TWK: [
        "Nasionalisme",

        "Integritas",

        "Bela Negara",

        "Empat Konsensus Kebangsaan",

        "Bahasa Indonesia",
      ],

      TIU: [
        "Kemampuan Verbal",

        "Kemampuan Numerik",

        "Kemampuan Figural",
      ],

      TKP: [
        "Pelayanan Publik",

        "Jejaring Kerja",

        "Sosial Budaya",

        "Teknologi Informasi dan Komunikasi",

        "Profesionalisme",

        "Anti Radikalisme",
      ],
    },

    /* ======================================
       PENGGUNAAN NILAI SKD 2024
    ====================================== */

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Menggunakan NIK yang sama dengan pendaftaran seleksi CPNS Tahun Anggaran 2024.",

        "Menggunakan jenjang dan kualifikasi pendidikan yang sama dengan seleksi tahun 2024.",

        "Dapat melamar pada jabatan atau instansi yang sama maupun berbeda.",

        "Nilai SKD 2024 memenuhi nilai ambang batas SKD 2026 sesuai jenis kebutuhan yang dilamar.",

        "Dinyatakan lulus seleksi administrasi CPNS Tahun Anggaran 2026.",

        "Pelamar yang memilih menggunakan nilai SKD 2024 tidak dapat mengikuti SKD 2026.",

        "Pelamar yang memilih mengikuti SKD 2026 menggunakan nilai hasil SKD tahun 2026.",
      ],
    },
  },

  /* ========================================
     SELEKSI KOMPETENSI BIDANG
  ======================================== */

  skb: {
    bobot: 60,

    metode: "Computer Assisted Test (CAT BKN)",

    durasiMenit: 90,

    jumlahSoal: 100,

    nilaiMaksimal: 500,

    komponen: [
      {
        nama: "SKB CAT BKN",

        bobot: 100,

        bobotAkhir: 60,

        menggugurkan: false,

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
      "SKB CAT terdiri dari 100 soal dengan durasi 90 menit dan nilai maksimal 500. Jawaban benar bernilai 5, sedangkan jawaban salah atau kosong bernilai 0. SKB tidak bersifat menggugurkan berdasarkan nilai, tetapi peserta yang tidak hadir mendapat nilai 0 dan kode TH sehingga tidak masuk pemeringkatan akhir. Tidak tercantum SKB tambahan maupun kisi-kisi teknis jabatan. Bobot CAT 100% dari SKB mengikuti metode tunggal yang disebutkan dalam pengumuman.",
  },

  /* ========================================
     TIMELINE KEMENKUM
     26 TAHAPAN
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
      "Masa Sanggah Seleksi Administrasi",
      "2027-01-09",
      "2027-01-11",
    ],

    [
      "Jawab Sanggah Seleksi Administrasi",
      "2027-01-09",
      "2027-01-13",
    ],

    [
      "Pengumuman Pasca Masa Sanggah Administrasi",
      "2027-01-14",
      "2027-01-16",
    ],

    [
      "Pemetaan Lokasi SKD",
      "2027-01-17",
      "2027-01-22",
    ],

    [
      "Penjadwalan SKD",
      "2027-01-23",
      "2027-01-26",
    ],

    [
      "Pengumuman Jadwal Pelaksanaan SKD",
      "2027-01-27",
      "2027-02-01",
    ],

    [
      "Pelaksanaan SKD",
      "2027-02-02",
      "2027-02-21",
    ],

    [
      "Pengolahan Hasil SKD",
      "2027-02-17",
      "2027-02-28",
    ],

    [
      "Pengumuman Hasil SKD",
      "2027-03-01",
      "2027-03-07",
    ],

    [
      "Pemetaan Titik Lokasi SKB",
      "2027-03-16",
      "2027-03-17",
    ],

    [
      "Pemilihan Titik Lokasi SKB",
      "2027-03-18",
      "2027-03-20",
    ],

    [
      "Penjadwalan SKB",
      "2027-03-21",
      "2027-03-23",
    ],

    [
      "Pengumuman Jadwal Pelaksanaan SKB",
      "2027-03-24",
      "2027-03-29",
    ],

    [
      "Pelaksanaan SKB",
      "2027-03-30",
      "2027-04-06",
    ],

    [
      "Integrasi Nilai SKD dan SKB",
      "2027-04-13",
      "2027-04-17",
    ],

    [
      "Pengumuman Kelulusan Akhir",
      "2027-04-15",
      "2027-04-20",
    ],

    [
      "Masa Sanggah Kelulusan Akhir",
      "2027-04-21",
      "2027-04-23",
    ],

    [
      "Jawab Sanggah Kelulusan Akhir",
      "2027-04-21",
      "2027-04-24",
    ],

    [
      "Pengolahan Hasil Sanggah Kelulusan Akhir",
      "2027-04-25",
      "2027-04-28",
    ],

    [
      "Pengumuman Pasca Masa Sanggah Kelulusan Akhir",
      "2027-04-29",
      "2027-05-02",
    ],

    [
      "Pengisian DRH NIP",
      "2027-05-03",
      "2027-05-17",
    ],

    [
      "Usul Penetapan NIP",
      "2027-05-08",
      "2027-05-22",
    ],
  ].map(([title, start, end]) => ({
    title,
    start,
    end,
  })),

  catatanTimeline:
    "Baris ke-7 tabel jadwal asli bertuliskan Kelulusan Akhir, tetapi tanggal dan urutan menunjukkan tahap pasca-sanggah administrasi. Label dinormalisasi, sedangkan tanggal tetap mengikuti dokumen.",

  /* ========================================
     DOKUMEN EKSTERNAL
  ======================================== */

  dokumen: [
    {
      title: "Pengumuman Seleksi CPNS Kementerian Hukum 2026",

      type: "Portal Pengumuman",

      url: portal,
    },

    {
      title: "Surat Lamaran dan Surat Pernyataan",

      type: "Portal SSCASN",

      url: sscasn,
    },

    {
      title: "Buku Petunjuk Pendaftaran SSCASN",

      type: "Portal Dokumen",

      url: "https://sscasn.bkn.go.id/buku-petunjuk/",
    },

    {
      title: "Direktori Akreditasi BAN-PT",

      type: "Portal",

      url: banpt,
    },

    {
      title: "Helpdesk CASN Kementerian Hukum",

      type: "Portal",

      url: helpdesk,
    },

    {
      title: "Website Resmi Kementerian Hukum",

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

    pengaduan: helpdesk,
  },

  kontakInstansi: {
    email: "birosdm@kemenkum.go.id",

    telepon: "(021) 5253004 ext. 212, 222",

    catatan:
      "Kontak yang tercantum pada kop surat pengumuman, bukan helpdesk khusus CASN.",
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pendaftaran dilaksanakan pada 27 November–21 Desember 2026 melalui SSCASN.",

    "Pelamar hanya dapat membuat satu akun menggunakan satu NIK.",

    "Pelamar hanya dapat memilih satu instansi dan satu jenis formasi jabatan.",

    "Pendaftaran ganda atau penggunaan dua identitas berbeda dapat menyebabkan gugur dan dikenai sanksi.",

    "Dokumen yang diunggah harus merupakan scan dokumen asli berwarna, terbaca jelas, dan sesuai dengan data yang diisikan.",

    "Pelamar yang tidak memenuhi syarat administrasi atau tidak lulus pada kelulusan akhir dapat mengajukan sanggah paling lama tiga hari setelah pengumuman.",

    "Peserta yang tidak hadir, terlambat, atau tidak memenuhi ketentuan pelaksanaan SKD dinyatakan gugur.",

    "Peserta yang tidak hadir atau tidak memenuhi ketentuan SKB diberikan nilai 0 dan kode status Tidak Hadir (TH).",

    "Data atau dokumen yang tidak benar dapat menyebabkan pembatalan kelulusan.",

    "Peserta yang mengundurkan diri setelah dinyatakan lulus akhir dan/atau memperoleh persetujuan NIP dikenai larangan mendaftar CPNS selama dua tahun anggaran berikutnya.",

    "Pelamar yang telah memperoleh persetujuan NIP tahun 2024 kemudian mengundurkan diri tidak dapat mendaftar CPNS Kementerian Hukum Tahun Anggaran 2026.",

    "Seluruh tahapan seleksi CPNS Kementerian Hukum tidak dipungut biaya.",

    "Kelulusan peserta merupakan hasil prestasi masing-masing. Jangan mempercayai pihak yang menjanjikan kelulusan.",

    "Seluruh data dan dokumen yang disampaikan kepada panitia mengikuti ketentuan pengelolaan dokumen seleksi.",

    "Keputusan panitia seleksi bersifat final.",

    "Peserta wajib memantau perkembangan informasi dan perubahan jadwal melalui portal resmi CASN Kementerian Hukum.",

    "Pengaduan mengenai dugaan kecurangan disampaikan melalui helpdesk resmi dengan menyertakan bukti pendukung.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanKelayakan:
    "S-1 Teknik Informatika tercantum secara eksplisit pada Pranata Komputer Ahli Pertama dan Penata Kelola Informatika Sistem Pemerintahan Berbasis Elektronik (SPBE) Ahli Pertama pada halaman 15. Analis Kekayaan Intelektual Ahli Pertama tidak dihitung karena hanya mencantumkan S-1 Ilmu Informatika dan S-1 Ilmu Komputer di antara program studi terkait IT.",
};

/* ========================================
   EXPORT
======================================== */

export default kemenkum;
