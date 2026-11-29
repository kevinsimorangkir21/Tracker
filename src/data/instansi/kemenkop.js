
// src/data/instansi/kemenkop.js

const portal = "https://kop.go.id/";
const sscasn = "https://sscasn.bkn.go.id/";

/* ========================================
   KUALIFIKASI PENDIDIKAN
======================================== */

const pendidikanPenelaah = [
  "S-1 Manajemen",
  "S-1 Teknik Informatika",
  "S-1 Ekonomi",
  "S-1 Ekonomi Pembangunan",
  "S-1 Pendidikan Ekonomi",
];

const pendidikanPranata = [
  "S-1 Ilmu Komputer",
  "S-1 Ilmu Informatika",
  "S-1 Sistem Informasi",
  "S-1 Teknik Informatika",
  "S-1 Rekayasa Perangkat Lunak",
];

/* ========================================
   UNIT INDUK
======================================== */

const kelembagaan =
  "Deputi Bidang Kelembagaan dan Digitalisasi Koperasi";

const pengawasan =
  "Deputi Bidang Pengawasan Koperasi";

const talenta =
  "Deputi Bidang Pengembangan Talenta dan Daya Saing Koperasi";

const usaha =
  "Deputi Bidang Pengembangan Usaha Koperasi";

const setjen = "Sekretariat Kementerian";

const humas =
  "Biro Hubungan Masyarakat, Tata Usaha, dan Teknologi Informasi";

const kinerja =
  "Biro Manajemen Kinerja dan Dukungan Strategis Pimpinan";

const sdm =
  "Biro Sumber Daya Manusia dan Organisasi";

const hukum =
  "Biro Hukum dan Kerja Sama";

const keuangan =
  "Biro Umum dan Keuangan";

/* ========================================
   LOCATION GENERATOR

   Format:
   [
     Halaman PDF,
     Unit Penempatan,
     Umum,
     Cum Laude,
     Disabilitas,
     Papua
   ]
======================================== */

function createLocations(rows, pendidikan, positionId) {
  return rows.map(
    (
      [
        halamanPDF,
        nama,
        umum,
        cumLaude = 0,
        disabilitas = 0,
        papua = 0,
      ],
      index
    ) => ({
      id: `kemenkop-${positionId}-${index + 1}`,

      nama: `Kementerian Koperasi | ${nama}`,

      wilayah: "Kota/provinsi tidak dirinci",

      halamanPDF,

      halamanLampiran: halamanPDF - 8,

      pendidikan,

      umum,
      cumLaude,
      disabilitas,
      papua,

      jumlah: umum + cumLaude + disabilitas + papua,

      rincianTersedia: true,
    })
  );
}

/* ========================================
   LOKASI PENELAAH TEKNIS KEBIJAKAN
   PDF Halaman 22–25
   Total: 41
======================================== */

const lokasiPenelaah = createLocations(
  [
    [
      22,
      `${kelembagaan} | Asisten Deputi Organisasi dan Badan Hukum | Bidang Badan Hukum`,
      1, 0, 1,
    ],

    [
      22,
      `${kelembagaan} | Asisten Deputi Organisasi dan Badan Hukum | Bidang Organisasi`,
      1,
    ],

    [
      23,
      `${kelembagaan} | Asisten Deputi Restrukturisasi dan Revitalisasi | Bidang Restrukturisasi`,
      1,
    ],

    [
      23,
      `${kelembagaan} | Asisten Deputi Tata Kelola dan Manajemen Risiko | Bidang Perencanaan dan Pengembangan Tata Kelola dan Manajemen Risiko`,
      3,
    ],

    [
      23,
      `${pengawasan} | Asisten Deputi Kepatuhan Prinsip dan Penilaian Kesehatan | Bidang Kepatuhan Prinsip`,
      1,
    ],

    [
      23,
      `${pengawasan} | Asisten Deputi Pelindungan Anggota | Bidang Perencanaan dan Pengembangan Pelindungan Anggota`,
      1, 0, 1,
    ],

    [
      23,
      `${pengawasan} | Asisten Deputi Pemeriksaan | Bidang Perencanaan dan Pengembangan Pemeriksaan`,
      1,
    ],

    [
      23,
      `${pengawasan} | Asisten Deputi Pengawasan Penataan Usaha | Bidang Perencanaan dan Pengembangan Pengawasan Penataan Usaha`,
      1, 0, 1,
    ],

    [
      23,
      `${talenta} | Asisten Deputi Pemasaran | Bidang Perluasan Pemasaran`,
      1,
    ],

    [
      23,
      `${talenta} | Asisten Deputi Pemasaran | Bidang Strategi Pemasaran`,
      1,
    ],

    [
      24,
      `${talenta} | Asisten Deputi Pembiayaan | Bidang Perencanaan dan Pengembangan Pembiayaan`,
      2,
    ],

    [
      24,
      `${talenta} | Asisten Deputi Rantai Pasok | Bidang Perencanaan dan Pengembangan Rantai Pasok`,
      2,
    ],

    [
      24,
      `${usaha} | Asisten Deputi Akselerasi Jaringan Usaha | Bidang Perencanaan dan Pengembangan Akselerasi Jaringan Usaha`,
      1,
    ],

    [
      24,
      `${usaha} | Asisten Deputi Kemitraan | Bidang Pengembangan Kemitraan`,
      2,
    ],

    [
      24,
      `${usaha} | Asisten Deputi Pemetaan Potensi Usaha | Bidang Perencanaan dan Pengembangan Pemetaan Potensi Usaha`,
      1,
    ],

    [
      24,
      `${usaha} | Asisten Deputi Pengembangan Produksi | Bidang Perencanaan dan Pengembangan Produksi`,
      1,
    ],

    [
      24,
      "Inspektorat | Bagian Umum",
      3, 0, 1,
    ],

    [
      24,
      `${setjen} | ${humas} | Bagian Protokol, Arsip dan Tata Usaha | Subbagian Protokol`,
      1,
    ],

    [
      25,
      `${setjen} | ${hukum} | Bagian Advokasi dan Pertimbangan Hukum`,
      1,
    ],

    [
      25,
      `${setjen} | ${hukum} | Bagian Perundang-undangan dan Kerja Sama`,
      2,
    ],

    [
      25,
      `${setjen} | ${kinerja} | Bagian Dukungan Strategis Pimpinan`,
      1,
    ],

    [
      25,
      `${setjen} | ${kinerja} | Bagian Perencanaan dan Evaluasi`,
      1, 0, 1,
    ],

    [
      25,
      `${setjen} | ${sdm} | Bagian Organisasi, Tata Laksana, dan Reformasi Birokrasi`,
      3,
    ],

    [
      25,
      `${setjen} | ${keuangan} | Bagian Keuangan`,
      2,
    ],

    [
      25,
      `${setjen} | ${keuangan} | Bagian Pengadaan Barang/Jasa`,
      1,
    ],
  ],
  pendidikanPenelaah,
  "16"
);

/* ========================================
   LOKASI PRANATA KOMPUTER AHLI PERTAMA
   PDF Halaman 47–49
   Total: 30
======================================== */

const lokasiPranata = createLocations(
  [
    [
      47,
      `${kelembagaan} | Asisten Deputi Digitalisasi`,
      1, 1, 0,
    ],

    [
      47,
      `${kelembagaan} | Asisten Deputi Pengelolaan Data`,
      2,
    ],

    [
      47,
      `${kelembagaan} | Sekretariat Deputi Bidang Kelembagaan dan Digitalisasi Koperasi`,
      2,
    ],

    [
      47,
      `${pengawasan} | Asisten Deputi Kepatuhan Prinsip dan Penilaian Kesehatan`,
      2,
    ],

    [
      47,
      `${pengawasan} | Asisten Deputi Pemeriksaan`,
      2,
    ],

    [
      47,
      `${pengawasan} | Sekretariat Deputi Bidang Pengawasan Koperasi`,
      1, 0, 1,
    ],

    [
      47,
      `${talenta} | Asisten Deputi Literasi dan Penyuluhan`,
      2,
    ],

    [
      48,
      `${talenta} | Asisten Deputi Peningkatan Kapasitas Sumber Daya Manusia dan Talenta`,
      2,
    ],

    [
      48,
      `${talenta} | Sekretariat Deputi Bidang Pengembangan Talenta dan Daya Saing Koperasi`,
      2,
    ],

    [
      48,
      `${usaha} | Asisten Deputi Akselerasi Jaringan Usaha`,
      2,
    ],

    [
      48,
      `${usaha} | Asisten Deputi Pemetaan Potensi Usaha`,
      2,
    ],

    [
      48,
      `${usaha} | Sekretariat Deputi Bidang Pengembangan Usaha Koperasi`,
      2,
    ],

    [
      48,
      "Inspektorat",
      1,
    ],

    [
      48,
      `${setjen} | ${humas}`,
      3,
    ],

    [
      48,
      `${setjen} | ${kinerja}`,
      1,
    ],

    [
      49,
      `${setjen} | ${sdm}`,
      1,
    ],
  ],
  pendidikanPranata,
  "28"
);

/* ========================================
   QUOTA HELPER
======================================== */

function sumQuota(items, field) {
  return items.reduce(
    (sum, item) => sum + (item[field] ?? 0),
    0
  );
}

/* ========================================
   POSITION GENERATOR
======================================== */

function createPosition(data, lokasi) {
  const umum = sumQuota(lokasi, "umum");
  const cumLaude = sumQuota(lokasi, "cumLaude");
  const disabilitas = sumQuota(lokasi, "disabilitas");
  const papua = sumQuota(lokasi, "papua");

  return {
    ...data,

    kode: null,
    eligible: true,

    umum,
    cumLaude,
    disabilitas,
    papua,

    jumlah: umum + cumLaude + disabilitas + papua,

    ipkMin: 2.75,

    usiaMin: 18,
    usiaMax: 35,

    penghasilanMin: null,
    penghasilanMax: null,

    lokasi,
  };
}

/* ========================================
   JABATAN
======================================== */

const posisi = [
  createPosition(
    {
      id: "penelaah-teknis-kebijakan",

      nama: "Penelaah Teknis Kebijakan",

      jenjang: "Pelaksana",

      pendidikan: pendidikanPenelaah,
    },
    lokasiPenelaah
  ),

  createPosition(
    {
      id: "pranata-komputer-ahli-pertama",

      nama: "Pranata Komputer Ahli Pertama",

      jenjang: "Ahli Pertama",

      pendidikan: pendidikanPranata,
    },
    lokasiPranata
  ),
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

/* ========================================
   MAIN DATA
======================================== */

const kemenkop = {
  id: "kemenkop",
  slug: "kemenkop",

  nama: "Kementerian Koperasi Republik Indonesia",
  singkatan: "Kemenkop",
  jenis: "Kementerian",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: true,
  status: "eligible",

  website: portal,
  rekrutmen: portal,

  logoUrl: null,

  sumber: {
    nomor: "12/Pum/SM.KOP/2026",

    tanggal: "26 November 2026",

    url: portal,

    catatan:
      "Pengumuman CPNS Kementerian Koperasi Tahun Anggaran 2026 sebanyak 55 halaman. URL langsung PDF belum terverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: sumQuota(posisi, "jumlah"),

  totalUmum: sumQuota(posisi, "umum"),

  totalCumLaude: sumQuota(posisi, "cumLaude"),

  totalDisabilitas: sumQuota(posisi, "disabilitas"),

  totalPapua: sumQuota(posisi, "papua"),

  totalInstansiKeseluruhan: 986,
  totalJabatanKeseluruhan: 33,

  statistikKeseluruhan: {
    umum: 936,
    cumLaude: 10,
    disabilitas: 20,
    papua: 20,
    jumlah: 986,
  },

  catatanKuota:
    "71 kebutuhan pada dua jabatan yang secara eksplisit menerima S-1 Teknik Informatika. Kuota berlaku bersama untuk seluruh program studi yang diterima.",

  posisi,

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia yang bertakwa kepada Tuhan Yang Maha Esa serta setia kepada Pancasila, UUD 1945, dan NKRI.",

    "Berusia minimal 18 tahun dan maksimal 35 tahun pada saat mendaftar untuk kedua jabatan.",

    "Tidak pernah dipidana penjara dua tahun atau lebih berdasarkan putusan pengadilan berkekuatan hukum tetap.",

    "Tidak memiliki riwayat pemberhentian sebagaimana dilarang dalam Bab E.1.d pengumuman.",

    "Tidak berkedudukan sebagai CPNS, PNS, prajurit TNI, atau anggota Polri.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Memiliki ijazah asli sesuai kualifikasi pendidikan jabatan yang dilamar. Surat Keterangan Lulus tidak diterima.",

    "Perguruan tinggi dan/atau program studi terakreditasi BAN-PT.",

    "Lulusan perguruan tinggi luar negeri memiliki ijazah yang telah disetarakan oleh kementerian berwenang.",

    "Memiliki IPK minimal 2,75 dari skala 4,00.",

    "Memiliki sertifikasi keahlian yang masih berlaku apabila dipersyaratkan oleh jabatan.",

    "Sehat jasmani dan rohani sesuai persyaratan jabatan.",

    "Tidak pernah melakukan atau terlibat pelanggaran seleksi dalam tiga tahun terakhir.",

    "Tidak sedang mengikuti seleksi pengadaan ASN lainnya.",

    "Tidak sedang dalam proses pengusulan penetapan nomor induk ASN.",

    "Tidak mengundurkan diri maupun mengajukan pindah instansi sebelum masa kerja minimal lima tahun setelah diangkat sebagai CPNS.",

    "Bersedia ditempatkan di seluruh wilayah Indonesia atau negara lain yang ditentukan instansi pemerintah.",

    "Memenuhi persyaratan tambahan sesuai kebutuhan jabatan yang ditetapkan Pejabat Pembina Kepegawaian.",
  ],

  /* ========================================
     PERSYARATAN AKADEMIK
  ======================================== */

  akademik: {
    umum: {
      ipkMin: 2.75,

      akreditasi:
        "Perguruan tinggi dan/atau program studi terakreditasi BAN-PT.",
    },

    cumLaude: {
      ipkMin: 2.75,

      predikat: "Dengan Pujian / Cum Laude",

      akreditasiPerguruanTinggi: "A/Unggul",

      akreditasiProgramStudi: "A/Unggul",

      catatan:
        "Status akreditasi mengikuti saat kelulusan. Formasi lulusan terbaik tersedia untuk Pranata Komputer Ahli Pertama.",
    },

    disabilitas: {
      ipkMin: 2.75,

      catatan:
        "Memenuhi kriteria penyandang disabilitas sesuai Bab D angka 2 dan Bab E angka 2 pengumuman.",
    },
  },

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    doc(
      "KTP Elektronik / Surat Keterangan Kependudukan",
      "Scan berwarna dokumen asli e-KTP atau surat keterangan asli dari Dukcapil."
    ),

    doc(
      "Nomor Kartu Keluarga",
      "NIK dan nomor KK digunakan untuk registrasi akun SSCASN."
    ),

    doc(
      "Surat Lamaran dan Pernyataan",
      "Mengikuti format Lampiran II halaman 54–55. Diketik menggunakan komputer, ditujukan kepada Menteri Koperasi, dicetak, ditandatangani menggunakan pena hitam, dan dibubuhi meterai Rp10.000. Bab F menyebut meterai atau e-meterai dan merinci penggunaan e-meterai.",
      "confirmed",
      true,
      portal
    ),

    doc(
      "Ijazah Asli",
      "Scan berwarna ijazah asli sesuai kualifikasi pendidikan. Surat Keterangan Lulus tidak diterima."
    ),

    doc(
      "Transkrip Nilai Asli",
      "Scan berwarna transkrip nilai asli dengan IPK minimal 2,75."
    ),

    doc(
      "Bukti Akreditasi",
      "Bukti akreditasi perguruan tinggi dan/atau program studi sebagaimana tercantum dalam Lampiran II."
    ),

    doc(
      "Sertifikat Keahlian",
      "Berlaku apabila dipersyaratkan jabatan. Tidak ada jenis sertifikat keahlian tertentu yang dirinci untuk kedua jabatan.",
      "prepare",
      null
    ),

    doc(
      "Pasfoto dan Swafoto",
      "Ikuti ketentuan registrasi dan kolom unggahan SSCASN. Format tidak dirinci dalam pengumuman.",
      "prepare",
      null
    ),

    doc(
      "Kartu Pendaftaran SSCASN",
      "Siapkan sebagai bukti penyelesaian proses pendaftaran.",
      "prepare",
      null
    ),

    doc(
      "Kartu Peserta SKD dan Identitas",
      "Siapkan setelah dinyatakan lulus seleksi administrasi sesuai pengumuman pemanggilan SKD.",
      "prepare",
      null
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Bukti Predikat Dengan Pujian dan Akreditasi A/Unggul",

      kategori: "Formasi Lulusan Terbaik / Cum Laude",

      keterangan:
        "Bukti predikat kelulusan dengan pujian serta akreditasi perguruan tinggi dan program studi A/Unggul pada saat kelulusan.",
    },

    {
      nama: "Surat Penyetaraan Ijazah",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Diterbitkan kementerian yang berwenang. Khusus formasi cum laude juga memerlukan surat kesetaraan predikat kelulusan dengan pujian.",
    },

    {
      nama: "Surat Keterangan Disabilitas",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Surat resmi dari dokter Rumah Sakit Pemerintah atau Puskesmas yang menjelaskan jenis dan derajat disabilitas.",
    },

    {
      nama: "Video Aktivitas Sehari-hari",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video singkat yang menunjukkan kemampuan menjalankan aktivitas sesuai jabatan yang dilamar. Mengikuti kriteria Bab D angka 2.",
    },

    {
      nama: "Akta Kelahiran dan Surat Keterangan Keturunan Papua",

      kategori: "Putra/Putri Papua (Referensi Instansi)",

      keterangan:
        "Dokumen kelahiran dan surat keterangan keturunan Papua dari kepala desa atau kepala suku. Kedua jabatan terkait S-1 Teknik Informatika tidak memiliki kuota Papua.",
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
      "Sertifikat TOEFL, IELTS, atau sertifikat kemampuan bahasa Inggris lainnya tidak tercantum dalam persyaratan pengumuman CPNS Kemenkop 2026.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    doc(
      "Pemilihan Titik Lokasi SKB CAT",
      "Pemilihan titik lokasi SKB CAT oleh peserta dilaksanakan pada 18–20 Maret 2027.",
      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Kartu Peserta SKB",
      "Siapkan sesuai pengumuman daftar peserta, waktu, dan tempat SKB CAT pada 24–29 Maret 2027.",
      "prepare",
      null
    ),

    doc(
      "Identitas Diri",
      "Siapkan identitas asli sesuai tata tertib pelaksanaan SKB.",
      "prepare",
      null
    ),

    doc(
      "Dokumen Tambahan SKB",
      "Belum dirinci dalam pengumuman awal. Pantau pengumuman resmi Kemenkop.",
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
      "Pengisian DRH untuk penetapan NIP dilaksanakan pada 3–17 Mei 2027 setelah dinyatakan lulus akhir.",
      "confirmed",
      true,
      sscasn
    ),

    ...[
      "SKCK",
      "Surat Keterangan Sehat Jasmani",
      "Surat Keterangan Sehat Rohani",
      "Surat Keterangan Bebas Narkoba",
      "Surat Pernyataan Pemberkasan",
      "Ijazah dan Transkrip Nilai Asli",
      "Pasfoto Terbaru",
    ].map((nama) =>
      doc(
        nama,
        "Referensi persiapan pemberkasan. Persyaratan, format, penerbit, dan masa berlaku dokumen menunggu pengumuman resmi Kemenkop.",
        "pending",
        null
      )
    ),
  ],

  catatanPemberkasan:
    "Pengumuman awal telah mencantumkan jadwal DRH dan usul penetapan NIP, tetapi belum merinci daftar dokumen pemberkasan. Dokumen berstatus pending bukan persyaratan resmi yang sudah ditetapkan.",

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: 40,

    metode: "Computer Assisted Test (CAT)",

    jadwal: "2–21 Februari 2027",

    pengumuman: "1–7 Maret 2027",

    dasarHukum:
      "Keputusan Menteri PANRB Nomor 674 Tahun 2026",

    passingGrade: null,

    catatanPassingGrade:
      "Pengumuman Kemenkop merujuk Keputusan Menteri PANRB Nomor 674 Tahun 2026 tanpa mencantumkan angka nilai ambang batas secara langsung.",

    maksimalPesertaSKB:
      "Jumlah peserta yang dinyatakan lulus SKD sebanyak tiga kali jumlah formasi berdasarkan peringkat tertinggi, mengikuti ketentuan nilai ambang batas SKD.",

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Pelamar dapat menggunakan nilai SKD Tahun Anggaran 2024 pada seleksi CPNS Tahun Anggaran 2026.",

        "Penggunaan nilai SKD sebelumnya mengikuti Keputusan Menteri PANRB Nomor 674 Tahun 2026.",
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
        nama: "SKB CAT",

        bobot: 100,

        bobotAkhir: 60,

        jadwal: "30 Maret – 6 April 2027",
      },
    ],

    jadwalNonCAT: null,

    passingGradePsikotes: null,

    /* ======================================
       BONUS NILAI TPK
    ====================================== */

    bonusTPK: {
      tersedia: true,

      minimum: 120,

      persenNilaiMaksimalSKB: 10,

      kategori:
        "Peserta seleksi pengadaan SDM Koperasi Desa/Kelurahan Merah Putih (KDKMP) dan Kampung Nelayan Merah Putih (KNMP)",

      catatan:
        "Peserta seleksi pengadaan SDM KDKMP dan KNMP dengan nilai Tes Potensi Kognitif minimal 120 memperoleh tambahan nilai sebesar 10% dari nilai maksimal SKB sesuai Bab I angka 4 pengumuman.",
    },

    /* ======================================
       REFERENSI BELAJAR
    ====================================== */

    materiTeknis: [],
    materiAkademik: [],
    materiPsikotes: [],
    materiWawancara: [],

    catatan:
      "SKB dilaksanakan menggunakan CAT. Bobot CAT 100% dari SKB disimpulkan dari metode tunggal yang disebutkan pada Bab G angka 3. Tidak terdapat ketentuan SKB tambahan berupa wawancara, psikotes, atau praktik kerja dalam pengumuman. Peserta seleksi SDM KDKMP/KNMP dengan nilai TPK minimal 120 memperoleh tambahan 10% dari nilai maksimal SKB.",
  },

  /* ========================================
     TIMELINE KEMENKOP
     26 TAHAPAN
======================================== */

  timeline: [
    [
      "Pengumuman Seleksi",
      "2026-11-27",
      "2026-12-11",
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
      "Pengumuman Pasca Sanggah",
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
      title: "Pengumuman Seleksi CPNS Kementerian Koperasi 2026",

      type: "Portal Pengumuman",

      url: portal,
    },

    {
      title: "Lampiran I – Rincian Jabatan, Kualifikasi Pendidikan dan Jenis Kebutuhan",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title: "Lampiran II – Format Surat Lamaran dan Pernyataan",

      type: "Portal Dokumen",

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
    email: "info@kop.go.id",

    telepon: "1500 587",

    whatsapp: null,
    telegram: null,

    jamLayanan: "Hari kerja, 08.00–16.00 WIB",

    instagram: null,
    twitter: null,

    pengaduan: null,
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pendaftaran dan seluruh tahapan seleksi CPNS Kementerian Koperasi tidak dipungut biaya.",

    "Pelamar yang tidak memenuhi syarat pada seleksi administrasi dapat mengajukan sanggah sesuai jadwal.",

    "Panitia melakukan verifikasi kembali kesesuaian persyaratan dengan dokumen yang telah diunggah pelamar.",

    "Lokasi pelaksanaan ujian CAT mengikuti lokasi yang dipilih melalui SSCASN.",

    "Peserta yang tidak hadir atau tidak mengikuti tahapan seleksi pada waktu dan tempat yang ditentukan dinyatakan gugur.",

    "CPNS tidak diperkenankan mengundurkan diri atau mengajukan pindah instansi sebelum masa kerja minimal lima tahun.",

    "Peserta yang mengundurkan diri setelah diterima dapat digantikan peserta dengan peringkat terbaik di bawahnya.",

    "Peserta yang mengundurkan diri dikenai larangan mendaftar CPNS periode berikutnya sesuai pengumuman.",

    "Kelulusan ditentukan berdasarkan integrasi nilai SKD dan SKB serta peringkat tertinggi sesuai jumlah kebutuhan masing-masing jabatan.",

    "Peserta seleksi SDM KDKMP dan KNMP dengan nilai TPK minimal 120 memperoleh tambahan 10% dari nilai maksimal SKB.",

    "Data, keterangan, atau dokumen yang tidak benar dapat menyebabkan pembatalan kelulusan.",

    "Keputusan panitia seleksi bersifat final.",

    "Informasi dan perubahan jadwal diumumkan melalui website resmi Kementerian Koperasi dan SSCASN.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "Terdapat 41 entri alokasi penempatan, terdiri dari 25 entri Penelaah Teknis Kebijakan pada PDF halaman 22–25 dan 16 entri Pranata Komputer Ahli Pertama pada halaman 47–49. Nama unit kerja mengikuti lampiran. Kota dan provinsi tidak dirinci secara terpisah.",

  catatanKelayakan:
    "S-1 Teknik Informatika secara eksplisit diterima pada Penelaah Teknis Kebijakan dan Pranata Komputer Ahli Pertama. Pranata Komputer Terampil tidak dihitung karena menggunakan kualifikasi jenjang D-III.",
};

/* ========================================
   EXPORT
======================================== */

export default kemenkop;
