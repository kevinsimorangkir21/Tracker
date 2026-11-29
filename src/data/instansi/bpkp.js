
// src/data/instansi/bpkp.js

/* ========================================
   KUALIFIKASI PENDIDIKAN
======================================== */

const pendidikanAuditor = [
  "D-IV Ilmu Komputer",
  "D-IV Informatika",
  "D-IV Manajemen Informasi",
  "D-IV Manajemen Informatika",
  "D-IV Manajemen Sistem Informasi",
  "D-IV Sistem Informatika",
  "D-IV Teknik Informatika",
  "D-IV Teknik Komputer dan Informatika",
  "S-1 Ilmu Komputer",
  "S-1 Informatika",
  "S-1 Manajemen Informasi",
  "S-1 Manajemen Informatika",
  "S-1 Sistem Informatika",
  "S-1 Sistem Komputer",
  "S-1 Teknik Informatika",
  "S-1 Teknik Komputer",
  "S-1 Teknik Komputer dan Informatika",
];

const pendidikanHumas = [
  "D-IV Desain Komunikasi Visual",
  "D-IV Hubungan Masyarakat",
  "D-IV Hubungan Masyarakat dan Komunikasi Digital",
  "D-IV Ilmu Komunikasi",
  "D-IV Komunikasi",
  "D-IV Komunikasi Digital",
  "D-IV Komunikasi Informasi Publik",
  "D-IV Komunikasi Massa",
  "D-IV Manajemen Informasi Komunikasi",
  "D-IV Teknik Informatika",
  "S-1 Desain Komunikasi",
  "S-1 Desain Komunikasi Visual",
  "S-1 Hubungan Masyarakat",
  "S-1 Ilmu Hubungan Masyarakat",
  "S-1 Ilmu Komunikasi",
  "S-1 Ilmu Komunikasi Bisnis",
  "S-1 Ilmu Komunikasi dan Humas",
  "S-1 Jurnalistik",
  "S-1 Komunikasi",
  "S-1 Komunikasi Massa",
  "S-1 Komunikasi Publik",
  "S-1 Manajemen Informasi Komunikasi",
  "S-1 Media dan Komunikasi",
  "S-1 Sains Komunikasi",
  "S-1 Teknik Informatika",
];

/* ========================================
   ALOKASI UNIT PUSAT

   Format:
   [
     Nama Unit,
     Auditor Umum,
     Pranata Humas Umum,
     Analis Kehumasan Umum,
     Pranata Humas Disabilitas
   ]
======================================== */

const unitPusat = [
  [
    "Biro Manajemen Kinerja, Organisasi, dan Tata Kelola",
    0, 0, 1, 0,
  ],
  [
    "Biro Sumber Daya Manusia",
    0, 0, 1, 0,
  ],
  [
    "Biro Keuangan",
    0, 0, 1, 0,
  ],
  [
    "Biro Hukum dan Komunikasi",
    0, 0, 7, 9,
  ],
  [
    "Biro Umum dan Pengadaan Barang/Jasa",
    0, 0, 1, 0,
  ],
  [
    "Deputi Bidang Pengawasan Instansi Pemerintah Bidang Perekonomian, Infrastruktur, dan Pembangunan Kewilayahan",
    4, 0, 2, 1,
  ],
  [
    "Deputi Bidang Pengawasan Instansi Pemerintah Bidang Politik, Keamanan, Hukum, Pembangunan Manusia, dan Kebudayaan",
    4, 0, 2, 1,
  ],
  [
    "Deputi Bidang Pengawasan Instansi Pemerintah Bidang Pemberdayaan Masyarakat dan Pangan",
    4, 0, 2, 1,
  ],
  [
    "Deputi Bidang Pengawasan Penyelenggaraan Keuangan Daerah",
    4, 0, 2, 1,
  ],
  [
    "Deputi Bidang Akuntan Negara",
    4, 0, 2, 1,
  ],
  [
    "Deputi Bidang Investigasi",
    4, 0, 2, 1,
  ],
  [
    "Inspektorat",
    1, 0, 2, 1,
  ],
  [
    "Pusat Pendidikan dan Pelatihan Pengawasan",
    0, 1, 4, 1,
  ],
  [
    "Pusat Strategi Kebijakan Pengawasan",
    1, 0, 2, 1,
  ],
  [
    "Pusat Informasi Pengawasan",
    0, 0, 1, 1,
  ],
  [
    "Pusat Pembinaan Jabatan Fungsional Auditor",
    1, 0, 2, 1,
  ],
];

/* ========================================
   ALOKASI PERWAKILAN DAERAH

   Format:
   [
     Provinsi,
     Auditor Umum,
     Pranata Humas Umum,
     Analis Kehumasan Umum
   ]
======================================== */

const unitDaerah = [
  ["Aceh", 9, 2, 1],
  ["Sumatera Utara", 7, 2, 1],
  ["Sumatera Barat", 6, 2, 2],
  ["Riau", 6, 1, 1],
  ["Jambi", 6, 1, 0],
  ["Bengkulu", 6, 1, 1],
  ["Sumatera Selatan", 6, 1, 1],
  ["Lampung", 6, 1, 2],
  ["Daerah Khusus Ibukota Jakarta", 1, 1, 0],
  ["Jawa Barat", 2, 2, 1],
  ["Jawa Tengah", 2, 2, 1],
  ["Daerah Istimewa Yogyakarta", 1, 2, 0],
  ["Jawa Timur", 2, 2, 2],
  ["Kalimantan Barat", 7, 1, 1],
  ["Kalimantan Tengah", 8, 1, 1],
  ["Kalimantan Selatan", 7, 1, 1],
  ["Kalimantan Timur", 7, 1, 1],
  ["Sulawesi Utara", 6, 1, 1],
  ["Sulawesi Tengah", 6, 1, 1],
  ["Sulawesi Tenggara", 5, 1, 1],
  ["Sulawesi Selatan", 5, 2, 0],
  ["Bali", 6, 2, 1],
  ["Nusa Tenggara Barat", 6, 1, 1],
  ["Nusa Tenggara Timur", 7, 2, 1],
  ["Maluku", 5, 1, 1],
  ["Papua", 5, 1, 1],
  ["Papua Barat", 7, 1, 1],
  ["Kepulauan Riau", 5, 1, 1],
  ["Kepulauan Bangka Belitung", 6, 1, 1],
  ["Banten", 1, 1, 1],
  ["Gorontalo", 7, 1, 1],
  ["Sulawesi Barat", 10, 1, 1],
  ["Maluku Utara", 7, 1, 1],
  ["Kalimantan Utara", 7, 1, 1],
  ["Papua Barat Daya", 4, 1, 1],
  ["Papua Tengah", 4, 1, 1],
];

/* ========================================
   LOCATION GENERATOR
======================================== */

function getNamaPerwakilan(wilayah) {
  if (
    wilayah === "Aceh" ||
    wilayah === "Daerah Istimewa Yogyakarta"
  ) {
    return `Perwakilan BPKP ${wilayah}`;
  }

  return `Perwakilan BPKP Provinsi ${wilayah}`;
}

function generateLokasi(positionIndex) {
  const pusat = unitPusat.map((row) => {
    const umum = row[positionIndex + 1];

    const disabilitas =
      positionIndex === 1 ? row[4] : 0;

    return {
      nama: row[0],
      wilayah: "Unit pusat (kota tidak dirinci)",
      umum,
      disabilitas,
      jumlah: umum + disabilitas,
      rincianTersedia: true,
    };
  });

  const daerah = unitDaerah.map((row) => {
    const umum = row[positionIndex + 1];

    return {
      nama: getNamaPerwakilan(row[0]),
      wilayah: row[0],
      umum,
      disabilitas: 0,
      jumlah: umum,
      rincianTersedia: true,
    };
  });

  return [...pusat, ...daerah].filter(
    (item) => item.jumlah > 0
  );
}

function createPosition(data, index) {
  const lokasi = generateLokasi(index);

  const umum = lokasi.reduce(
    (sum, item) => sum + item.umum,
    0
  );

  const disabilitas = lokasi.reduce(
    (sum, item) => sum + item.disabilitas,
    0
  );

  return {
    ...data,
    kode: null,
    umum,
    disabilitas,
    papua: 0,
    jumlah: umum + disabilitas,
    ipkMin: 3.0,
    usiaMin: 18,
    usiaMax: 35,
    lokasi,
  };
}

/* ========================================
   JABATAN
======================================== */

const posisi = [
  createPosition(
    {
      id: "auditor-ti",

      nama: "Auditor Ahli Pertama (Rumpun Teknologi Informasi)",

      deskripsi:
        "Melaksanakan kegiatan audit, evaluasi, reviu, pemantauan, serta mendukung perencanaan, pengorganisasian, pengendalian dan evaluasi pengawasan.",

      pendidikan: pendidikanAuditor,

      penghasilanMin: 9600000,
      penghasilanMax: 11500000,
    },
    0
  ),

  createPosition(
    {
      id: "pranata-humas",

      nama: "Pranata Hubungan Masyarakat Ahli Pertama",

      deskripsi:
        "Melaksanakan pelayanan informasi dan kehumasan, publikasi, komunikasi internal dan eksternal, serta menyiapkan bahan audit komunikasi.",

      pendidikan: pendidikanHumas,

      penghasilanMin: 9600000,
      penghasilanMax: 11500000,
    },
    1
  ),

  createPosition(
    {
      id: "analis-kehumasan",

      nama: "Penelaah Teknis Kebijakan (Analis Kehumasan)",

      deskripsi:
        "Melaksanakan dukungan teknis dalam penyiapan bahan, analisis, dan penelaahan kebijakan di bidang hubungan kemasyarakatan.",

      pendidikan: pendidikanHumas.filter(
        (item) => item !== "S-1 Jurnalistik"
      ),

      penghasilanMin: 8300000,
      penghasilanMax: 10000000,
    },
    2
  ),
];

/* ========================================
   MAIN DATA
======================================== */

const bpkp = {
  id: "bpkp",
  slug: "bpkp",

  nama: "Badan Pengawasan Keuangan dan Pembangunan",
  singkatan: "BPKP",

  jenis: "Lembaga Pemerintah Nonkementerian",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  website: "https://www.bpkp.go.id",
  rekrutmen: "https://rekrutmen.bpkp.go.id",

  logoUrl:
    "https://www.bpkp.go.id/assets/produklayanan/26/202507291245logo%20bpkp%20ok-01.png",

  sumber: {
    nomor: "KP.00.01/PENG-2/SU/02/2026",
    tanggal: "27 November 2026",
    url: "https://rekrutmen.bpkp.go.id",
    catatan:
      "Tautan portal rekrutmen. URL langsung PDF pengumuman belum terverifikasi.",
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

  totalPapua: 0,

  totalInstansiKeseluruhan: 2007,

  catatanKuota:
    "Kuota jabatan berlaku bersama untuk seluruh kualifikasi pendidikan yang diterima, bukan eksklusif lulusan S-1 Teknik Informatika.",

  posisi,

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia.",
    "Berusia minimal 18 tahun dan maksimal 35 tahun saat mendaftar.",
    "Tidak pernah dipidana dengan pidana penjara 2 tahun atau lebih berdasarkan putusan pengadilan yang berkekuatan hukum tetap.",
    "Tidak pernah diberhentikan dengan hormat tidak atas permintaan sendiri atau tidak dengan hormat sebagai PNS, PPPK, TNI, POLRI, atau diberhentikan tidak dengan hormat sebagai pegawai swasta.",
    "Tidak berkedudukan sebagai CPNS, PNS, TNI, atau POLRI.",
    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",
    "Memiliki kualifikasi pendidikan sesuai persyaratan jabatan.",
    "Berasal dari perguruan tinggi dan program studi yang terakreditasi pada pangkalan data BAN-PT.",
    "Memiliki IPK minimal 3,00 dari skala 4,00.",
    "Sehat jasmani dan rohani sesuai persyaratan jabatan.",
    "Bersedia ditempatkan di seluruh wilayah Indonesia atau negara lain yang ditentukan BPKP.",
  ],

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    {
      nama: "KTP atau Surat Keterangan Kependudukan",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Scan KTP atau surat keterangan kependudukan dari Dukcapil yang masih berlaku. Registrasi akun menggunakan scan KTP.",
    },
    {
      nama: "Nomor Kartu Keluarga",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Nomor KK atau NIK Kepala Keluarga digunakan untuk registrasi akun SSCASN.",
    },
    {
      nama: "Swafoto",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Melakukan swafoto menggunakan pakaian formal pada saat pembuatan akun SSCASN.",
    },
    {
      nama: "Transkrip Nilai Asli",
      wajib: true,
      status: "confirmed",

      keterangan:
        "IPK minimal 3,00. Bukan transkrip sementara, fotokopi, maupun fotokopi yang dilegalisasi.",
    },
    {
      nama: "Surat Pernyataan",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Mengikuti poin Lampiran III, diisi dan diunduh melalui SSCASN, ditandatangani serta dibubuhi meterai.",

      url: "https://sscasn.bkn.go.id",
    },
    {
      nama: "Surat Lamaran",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Mengikuti format SSCASN sesuai Lampiran III, ditandatangani serta dibubuhi meterai.",

      url: "https://sscasn.bkn.go.id",
    },
    {
      nama: "Data Ijazah dan Akreditasi",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Mengisi IPK, nomor ijazah, tahun lulus, tanggal ijazah, nama perguruan tinggi, program studi, dan akreditasi program studi.",
    },
    {
      nama: "Ijazah S-1 Asli",
      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan sebagai bukti pendidikan. Ketentuan unggahan tersendiri mengikuti kolom SSCASN.",
    },
    {
      nama: "Bukti Akreditasi",
      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan bukti akreditasi perguruan tinggi dan program studi. Pengumuman tidak merinci unggahan dokumen akreditasi secara terpisah.",
    },
    {
      nama: "Kartu Informasi Akun",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Dicetak setelah menyelesaikan pembuatan akun SSCASN.",
    },
    {
      nama: "Kartu Pendaftaran SSCASN",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Dicetak setelah menyelesaikan proses pendaftaran sebagai bukti pendaftaran.",
    },
    {
      nama: "Kartu Peserta Ujian SKD",
      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan setelah lulus administrasi sesuai ketentuan pemanggilan ujian.",
    },
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Surat Keterangan Disabilitas",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Diterbitkan dokter Rumah Sakit Pemerintah atau Puskesmas yang menerangkan jenis dan derajat kedisabilitasan.",
    },
    {
      nama: "Tautan Video Aktivitas Sehari-hari",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video singkat aktivitas sehari-hari yang relevan dengan jabatan. Tautan wajib dapat diakses oleh panitia pada saat seleksi administrasi.",
    },
    {
      nama: "Surat Konversi Nilai IPK",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Melampirkan konversi nilai IPK dari kementerian yang menyelenggarakan urusan pemerintahan di bidang pendidikan.",
    },
  ],

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    {
      nama: "Pemilihan Titik Lokasi SKB CAT",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Pemilihan titik lokasi SKB CAT dilaksanakan pada 18–20 Maret 2027.",

      url: "https://sscasn.bkn.go.id",
    },
    {
      nama: "Kartu Peserta SKB",
      wajib: null,
      status: "prepare",

      keterangan:
        "Mengikuti pengumuman daftar peserta, waktu, dan tempat SKB CAT pada 24–29 Maret 2027.",
    },
    {
      nama: "Identitas Diri",
      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan identitas asli sesuai ketentuan pemanggilan SKB.",
    },
    {
      nama: "Dokumen Tambahan Psikotes dan Wawancara",
      wajib: null,
      status: "pending",

      keterangan:
        "Ketentuan dokumen tambahan belum dirinci. Pantau pengumuman lanjutan melalui portal resmi rekrutmen BPKP.",

      url: "https://rekrutmen.bpkp.go.id",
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
      "Sertifikat TOEFL atau IELTS tidak tercantum sebagai persyaratan pada pengumuman pengadaan PNS BPKP Tahun Anggaran 2026.",
  },

  /* ========================================
     DOKUMEN PASCA-SKB
  ======================================== */

  pascaSKB: [
    {
      nama: "Daftar Riwayat Hidup (DRH)",
      wajib: true,
      status: "confirmed",

      keterangan:
        "Pengisian DRH dilaksanakan pada 3–17 Mei 2027 setelah dinyatakan lulus akhir.",

      url: "https://sscasn.bkn.go.id",
    },
    {
      nama: "Surat Keterangan Catatan Kepolisian (SKCK)",
      wajib: null,
      status: "pending",

      keterangan:
        "Referensi persiapan pemberkasan CPNS. Menunggu ketentuan resmi BPKP.",
    },
    {
      nama: "Surat Keterangan Sehat Jasmani",
      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu pengumuman resmi mengenai penerbit, format, dan masa berlaku dokumen.",
    },
    {
      nama: "Surat Keterangan Sehat Rohani",
      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu ketentuan resmi pemberkasan NIP.",
    },
    {
      nama: "Surat Keterangan Bebas Narkoba",
      wajib: null,
      status: "pending",

      keterangan:
        "Referensi persiapan umum pemberkasan. Belum dikonfirmasi oleh pengumuman BPKP 2026.",
    },
    {
      nama: "Surat Pernyataan Pemberkasan",
      wajib: null,
      status: "pending",

      keterangan:
        "Format dan poin pernyataan menunggu pengumuman pemberkasan resmi.",
    },
    {
      nama: "Ijazah Asli",
      wajib: null,
      status: "pending",

      keterangan:
        "Siapkan apabila diminta pada tahap pemberkasan.",
    },
    {
      nama: "Transkrip Nilai Asli",
      wajib: null,
      status: "pending",

      keterangan:
        "Siapkan apabila diminta kembali saat pemberkasan NIP.",
    },
    {
      nama: "Pasfoto Terbaru",
      wajib: null,
      status: "pending",

      keterangan:
        "Ukuran, warna latar belakang, dan format menunggu ketentuan resmi.",
    },
  ],

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: 40,

    metode: "Computer Assisted Test (CAT BKN)",

    jadwal: "2–21 Februari 2027",

    pengumuman: "1–7 Maret 2027",

    dasarHukum: "Keputusan Menteri PANRB Nomor 674 Tahun 2026",

    maksimalPesertaSKB:
      "Paling banyak 3 kali jumlah kebutuhan jabatan berdasarkan peringkat tertinggi peserta yang memenuhi nilai ambang batas.",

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
    },

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Peserta harus dinyatakan lulus seleksi administrasi.",
        "Peserta dapat memilih mengikuti SKD tahun 2026.",
        "Peserta dapat memilih menggunakan nilai pada Sertifikat SKD CAT BKN Tahun Anggaran 2024 sesuai ketentuan yang berlaku.",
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

        bobot: 50,
        bobotAkhir: 30,

        jadwal: "30 Maret – 6 April 2027",
      },
      {
        nama: "SKB Tambahan (Psikotes)",

        bobot: 40,
        bobotAkhir: 24,

        passingGrade: 61,

        jadwal: "3–12 April 2027",
      },
      {
        nama: "SKB Tambahan (Wawancara)",

        bobot: 10,
        bobotAkhir: 6,

        jadwal: "3–12 April 2027",
      },
    ],

    passingGradePsikotes: 61,

    jadwalNonCAT: "3–12 April 2027",

    materiTeknis: [],
    materiAkademik: [],

    materiPsikotes: [
      "Kemampuan verbal",
      "Kemampuan numerik",
      "Penalaran logis",
      "Ketelitian",
      "Pemecahan masalah",
      "Pemahaman instruksi",
    ],

    materiWawancara: [
      "Motivasi bergabung dengan BPKP",
      "Pemahaman tugas dan fungsi BPKP",
      "Integritas dan etika kerja",
      "Kemampuan komunikasi",
      "Pengalaman kerja dan organisasi",
      "Pemahaman jabatan yang dilamar",
      "Kesiapan penempatan",
    ],

    catatan:
      "Nilai ambang batas psikotes minimal 61. Daftar referensi belajar psikotes dan wawancara bukan kisi-kisi resmi BPKP. Materi CAT mengikuti pengumuman resmi jabatan.",
  },

  /* ========================================
     TIMELINE BPKP
  ======================================== */

  timeline: [
    {
      title: "Pengumuman Seleksi",
      start: "2026-11-27",
      end: "2026-11-27",
    },
    {
      title: "Pendaftaran Seleksi",
      start: "2026-11-27",
      end: "2026-12-21",
    },
    {
      title: "Seleksi Administrasi",
      start: "2026-11-27",
      end: "2027-01-04",
    },
    {
      title: "Pengumuman Hasil Seleksi Administrasi",
      start: "2027-01-05",
      end: "2027-01-08",
    },
    {
      title: "Masa Sanggah Administrasi",
      start: "2027-01-09",
      end: "2027-01-11",
    },
    {
      title: "Jawab Sanggah Administrasi",
      start: "2027-01-09",
      end: "2027-01-13",
    },
    {
      title: "Pengumuman Hasil Administrasi Pasca Sanggah",
      start: "2027-01-14",
      end: "2027-01-16",
    },
    {
      title: "Pemetaan Lokasi SKD CPNS",
      start: "2027-01-17",
      end: "2027-01-22",
    },
    {
      title: "Penjadwalan SKD CPNS",
      start: "2027-01-23",
      end: "2027-01-26",
    },
    {
      title: "Pengumuman Daftar Peserta, Waktu, dan Tempat SKD",
      start: "2027-01-27",
      end: "2027-02-01",
    },
    {
      title: "Pelaksanaan SKD CPNS",
      start: "2027-02-02",
      end: "2027-02-21",
    },
    {
      title: "Pengolahan Nilai SKD CPNS",
      start: "2027-02-17",
      end: "2027-02-28",
    },
    {
      title: "Pengumuman Hasil SKD CPNS",
      start: "2027-03-01",
      end: "2027-03-07",
    },
    {
      title: "Pemetaan Titik Lokasi SKB CAT",
      start: "2027-03-16",
      end: "2027-03-17",
    },
    {
      title: "Pemilihan Titik Lokasi SKB CAT oleh Peserta",
      start: "2027-03-18",
      end: "2027-03-20",
    },
    {
      title: "Penjadwalan SKB CAT",
      start: "2027-03-21",
      end: "2027-03-23",
    },
    {
      title: "Pengumuman Daftar Peserta, Waktu, dan Tempat SKB CAT",
      start: "2027-03-24",
      end: "2027-03-29",
    },
    {
      title: "Pelaksanaan SKB CAT",
      start: "2027-03-30",
      end: "2027-04-06",
    },
    {
      title: "Pelaksanaan SKB Tambahan",
      start: "2027-04-03",
      end: "2027-04-12",
    },
    {
      title: "Integrasi Nilai SKD dan SKB",
      start: "2027-04-13",
      end: "2027-04-17",
    },
    {
      title: "Pengumuman Hasil Akhir Seleksi CPNS",
      start: "2027-04-15",
      end: "2027-04-20",
    },
    {
      title: "Masa Sanggah Hasil Akhir",
      start: "2027-04-21",
      end: "2027-04-23",
    },
    {
      title: "Jawab Sanggah Hasil Akhir",
      start: "2027-04-21",
      end: "2027-04-24",
    },
    {
      title: "Pengolahan Seleksi Hasil Sanggah",
      start: "2027-04-25",
      end: "2027-04-28",
    },
    {
      title: "Pengumuman Hasil Akhir Pasca Sanggah",
      start: "2027-04-29",
      end: "2027-05-02",
    },
    {
      title: "Pengisian DRH CPNS",
      start: "2027-05-03",
      end: "2027-05-17",
    },
    {
      title: "Usul Penetapan NIP CPNS",
      start: "2027-05-08",
      end: "2027-05-22",
    },
  ],

  /* ========================================
     DOKUMEN EKSTERNAL
  ======================================== */

  dokumen: [
    {
      title: "Portal Resmi Rekrutmen BPKP 2026",

      type: "Portal",

      url: "https://rekrutmen.bpkp.go.id",
    },
    {
      title: "Website Resmi BPKP",

      type: "Portal",

      url: "https://www.bpkp.go.id",
    },
    {
      title: "Format Surat Lamaran dan Pernyataan",

      type: "Portal",

      url: "https://sscasn.bkn.go.id",
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: "rekrutmen@bpkp.go.id",

    whatsapp: null,
    telepon: null,
    jamLayanan: null,

    instagram: null,
    twitter: null,

    pengaduan: "https://wbs.bpkp.go.id",
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Seluruh proses pendaftaran dan tahapan seleksi tidak dipungut biaya.",

    "Biaya akomodasi selama proses seleksi menjadi tanggung jawab masing-masing peserta.",

    "Peserta yang tidak hadir pada salah satu tahapan seleksi dinyatakan gugur.",

    "Data atau keterangan yang tidak benar dapat mengakibatkan pembatalan kelulusan atau pemberhentian sebagai CPNS.",

    "Peserta yang diterima menjadi CPNS BPKP wajib menjalani ikatan wajib kerja selama 5 tahun.",

    "Peserta yang mengundurkan diri selama masa ikatan wajib kerja dikenakan sanksi ganti rugi sebesar Rp50.000.000.",

    "Pertanyaan mengenai proses seleksi hanya melalui email rekrutmen@bpkp.go.id.",

    "Jadwal seleksi dapat berubah sewaktu-waktu.",

    "Peserta wajib memantau informasi melalui portal resmi rekrutmen BPKP.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "Alokasi penempatan bersumber dari Lampiran II pengumuman BPKP. Kuota ditampilkan berdasarkan jabatan, unit kerja, serta jenis kebutuhan. Pelamar wajib bersedia ditempatkan di seluruh Indonesia atau negara lain yang ditentukan BPKP.",

  catatanPemberkasan:
    "Pengumuman awal telah mencantumkan jadwal DRH dan usul penetapan NIP, tetapi belum merinci persyaratan dokumen pemberkasan. Dokumen berstatus pending merupakan referensi persiapan, bukan persyaratan resmi yang telah ditetapkan.",
};

/* ========================================
   EXPORT
======================================== */

export default bpkp;
