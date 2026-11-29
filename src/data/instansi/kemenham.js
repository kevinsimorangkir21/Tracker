
// src/data/instansi/kemenham.js

const website = "https://kemenham.go.id";
const sscasn = "https://daftar-sscasn.bkn.go.id";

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

const kemenham = {
  id: "kemenham",
  slug: "kemenham",

  nama: "Kementerian Hak Asasi Manusia Republik Indonesia",
  singkatan: "Kemenham",
  jenis: "Kementerian",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: true,
  status: "eligible",

  website,
  rekrutmen: website,
  logoUrl: null,

  sumber: {
    nomor: "SEK-1143.KP.02.01 TAHUN 2026",
    tanggal: "27 November 2026",
    url: website,
    catatan:
      "Portal resmi; URL langsung PDF belum diverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: 6,
  totalUmum: 6,
  totalDisabilitas: 0,
  totalCumLaude: 0,
  totalPapua: 0,

  totalInstansiKeseluruhan: 1000,
  totalJabatanKeseluruhan: 8,

  statistikKeseluruhan: {
    umum: 895,
    disabilitas: 25,
    cumLaude: 10,
    papua: 70,
    jumlah: 1000,
  },

  catatanKuota:
    "Enam kebutuhan umum Pranata Komputer Ahli Pertama berlaku bersama bagi seluruh kualifikasi pendidikan yang diterima.",

  /* ========================================
     JABATAN
  ======================================== */

  posisi: [
    {
      id: "pranata-komputer-ahli-pertama",
      kode: null,

      nama: "Pranata Komputer Ahli Pertama",

      deskripsi:
        "Mengelola, mengembangkan, dan memelihara sistem informasi, infrastruktur teknologi informasi, serta data.",

      jumlah: 6,
      umum: 6,
      disabilitas: 0,
      cumLaude: 0,
      papua: 0,

      ipkMin: 2.75,
      usiaMin: 18,
      usiaMax: 35,

      penghasilanMin: 7380850,
      penghasilanMax: 9170350,

      catatanPenghasilan:
        "Per bulan. Selama CPNS, gaji pokok dan tunjangan kinerja diberikan sebesar 80% sesuai ketentuan.",

      pendidikan: [
        "D-IV Manajemen Informatika",
        "S-1 Teknologi Informasi",
        "S-1 Ilmu Komputer",
        "S-1 Sistem Informasi",
        "S-1 Informatika",
        "S-1 Teknik Informatika",
        "S-1 Teknik Komputer",
        "S-1 Sistem Komputer",
      ],

      lokasi: [
        {
          nama: "Unit Pusat Kementerian Hak Asasi Manusia",
          wilayah: "Unit Pusat",

          umum: 6,
          disabilitas: 0,
          cumLaude: 0,
          papua: 0,
          jumlah: 6,

          rincianTersedia: false,
        },
      ],
    },
  ],

  /* ========================================
     UNIT PUSAT
  ======================================== */

  unitPusat: [
    "Sekretariat Jenderal",
    "Inspektorat Jenderal",
    "Direktorat Jenderal Instrumen dan Penguatan Hak Asasi Manusia",
    "Direktorat Jenderal Pelayanan dan Kepatuhan Hak Asasi Manusia",
    "Pusat Data dan Informasi Hak Asasi Manusia",
    "Pusat Pengembangan Sumber Daya Manusia Hak Asasi Manusia",
  ],

  catatanLokasi:
    "Lampiran I mengalokasikan seluruh 6 kebutuhan Pranata Komputer Ahli Pertama pada Unit Pusat. Bab I menyebut Sekretariat Jenderal, Inspektorat Jenderal, Ditjen Instrumen dan Penguatan HAM, Ditjen Pelayanan dan Kepatuhan HAM, Pusat Data dan Informasi HAM, serta Pusat Pengembangan SDM HAM. Daftar tersebut adalah daftar unit pusat instansi, bukan kepastian penempatan atau pembagian kuota Pranata Komputer per unit. Tidak ada alokasi Pranata Komputer untuk kantor wilayah dalam Lampiran I.",

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "WNI, bertakwa kepada Tuhan Yang Maha Esa, serta setia kepada Pancasila, UUD 1945 dan NKRI.",

    "Usia 18–35 tahun saat pendaftaran SSCASN.",

    "Tidak pernah dijatuhi pidana penjara 2 tahun atau lebih melalui putusan berkekuatan hukum tetap.",

    "Tidak berkedudukan sebagai CPNS, PNS, prajurit TNI, atau anggota Polri.",

    "Tidak memiliki riwayat pemberhentian sebagaimana dilarang dalam Bab IV pengumuman.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Lulusan S-1 atau D-IV sesuai kualifikasi pada Lampiran I dengan IPK minimal 2,75.",

    "Perguruan tinggi dan/atau program studi terakreditasi BAN-PT atau LAM saat kelulusan; lulusan luar negeri memiliki ijazah dan transkrip yang disetarakan.",

    "Sehat jasmani dan rohani sesuai jabatan, dibuktikan saat pengisian DRH setelah lulus akhir.",

    "Bersedia ditempatkan pada unit kerja Kemenham di seluruh Indonesia.",

    "Tidak melakukan atau terlibat pelanggaran seleksi dalam 3 tahun terakhir.",

    "Tidak sedang mengikuti seleksi ASN lain atau menjalani proses pengusulan nomor induk ASN.",

    "Tidak memiliki ketergantungan narkotika, psikotropika, atau zat adiktif lainnya; surat bebas NAPZA diserahkan saat DRH.",

    "Tidak terlibat dalam organisasi terlarang atau organisasi kemasyarakatan yang dicabut status badan hukumnya.",
  ],

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    doc(
      "KTP / Surat Keterangan Perekaman e-KTP",
      "Data kependudukan untuk registrasi SSCASN, menggunakan dokumen asli dari Dukcapil atau instansi berwenang."
    ),

    doc(
      "Kartu Keluarga",
      "Siapkan data kependudukan untuk registrasi akun SSCASN.",
      "prepare",
      null
    ),

    doc(
      "Surat Lamaran dan Pernyataan",
      "Unduh dari SSCASN, tanda tangan basah atau elektronik, gunakan meterai tempel atau elektronik Rp10.000, kemudian scan berwarna.",
      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Transkrip Nilai Asli",
      "Scan berwarna; IPK minimal 2,75."
    ),

    doc(
      "Bukti Akreditasi",
      "Tangkapan layar BAN-PT, bukti akreditasi perguruan tinggi dari kementerian berwenang, atau data akreditasi PDDikti/LAM. Status akreditasi mengikuti saat kelulusan.",
      "confirmed",
      true,
      "https://banpt.or.id"
    ),

    doc(
      "Ijazah Asli (persiapan data)",
      "Siapkan data ijazah untuk membuktikan kualifikasi. Bab IV angka 7 menentukan unggah ijazah asli saat DRH setelah lulus akhir, bukan sebagai kewajiban unggah awal.",
      "prepare",
      null
    ),

    doc(
      "Pasfoto dan Swafoto",
      "Ikuti ketentuan registrasi dan kolom unggah SSCASN; tidak dirinci dalam pengumuman ini.",
      "prepare",
      null
    ),

    doc(
      "Kartu Pendaftaran SSCASN",
      "Siapkan bukti penyelesaian pendaftaran sesuai petunjuk SSCASN.",
      "prepare",
      null
    ),

    doc(
      "Kartu Peserta Ujian SKD",
      "Diberikan kepada pelamar yang lulus administrasi; siapkan sesuai pemanggilan ujian."
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Surat Penyetaraan Ijazah Asli",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Scan berwarna surat penyetaraan dari kementerian berwenang, digabungkan dengan transkrip nilai saat pendaftaran.",
    },

    {
      nama: "Penyetaraan Transkrip Nilai",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Ijazah dan transkrip harus disetarakan sesuai Bab IV; IPK minimal 2,75.",
    },

    {
      nama: "Surat Keterangan Disabilitas",

      kategori:
        "Pelamar penyandang disabilitas pada kebutuhan umum",

      keterangan:
        "Jika melamar pada kebutuhan umum, nyatakan status disabilitas di SSCASN dan lampirkan surat dokter RS pemerintah/Puskesmas yang menjelaskan jenis serta derajat disabilitas, sesuai Bab III.",
    },

    {
      nama: "Video Aktivitas Sehari-hari",

      kategori:
        "Pelamar penyandang disabilitas pada kebutuhan umum",

      keterangan:
        "Video singkat yang menunjukkan aktivitas sesuai jabatan yang dilamar. Tidak ada kuota khusus disabilitas untuk Pranata Komputer.",
    },
  ],

  catatanDokumen:
    "Bab VII.1.a memuat empat butir unggahan umum non-SLTA, tetapi beberapa rujukan internal menyebut angka 5. Ikuti kolom unggah SSCASN dan konfirmasi panitia bila ada perbedaan. Formasi cum laude dan Papua tidak dialokasikan untuk jabatan ini.",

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
      "Sertifikat TOEFL, IELTS, atau tes bahasa Inggris lain tidak tercantum dalam persyaratan pengumuman yang dihimpun.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    doc(
      "Pemilihan Titik Lokasi SKB CAT",
      "Dijadwalkan 18–20 Maret 2027 bagi peserta SKB.",
      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Kartu Peserta SKB",
      "Siapkan berdasarkan pengumuman peserta, waktu dan lokasi SKB pada 24–29 Maret 2027.",
      "prepare",
      null
    ),

    doc(
      "Identitas Diri",
      "Siapkan dokumen asli sesuai tata tertib pemanggilan SKB.",
      "prepare",
      null
    ),

    doc(
      "Dokumen atau Perlengkapan Tes Praktik Kerja",
      "Format, perlengkapan dan materi tes belum dirinci dalam pengumuman awal.",
      "pending",
      null
    ),

    doc(
      "Dokumen Wawancara",
      "Ikuti pengumuman lanjutan Kemenham.",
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
      "Pengisian DRH NIP CPNS dijadwalkan 3–17 Mei 2027 setelah lulus akhir.",
      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Ijazah Asli",
      "Unggah saat pengisian DRH setelah dinyatakan lulus akhir."
    ),

    doc(
      "Surat Keterangan Sehat Jasmani dan Rohani",
      "Surat keterangan sehat dari dokter unit pelayanan kesehatan pemerintah atau rumah sakit TNI/Polri; unggah pada saat DRH."
    ),

    doc(
      "Surat Keterangan Bebas Narkoba / NAPZA",
      "Dari unit pelayanan kesehatan pemerintah, rumah sakit TNI/Polri, atau badan/lembaga berwenang melakukan pengujian narkoba; unggah saat DRH."
    ),

    doc(
      "SKCK",
      "Belum dirinci dalam pengumuman awal; tunggu ketentuan pemberkasan.",
      "pending",
      null
    ),

    doc(
      "Surat Pernyataan Pemberkasan",
      "Format dan ketentuan mengikuti pengumuman resmi pemberkasan.",
      "pending",
      null
    ),

    doc(
      "Transkrip Nilai Asli",
      "Siapkan jika diminta kembali dalam pemberkasan.",
      "pending",
      null
    ),

    doc(
      "Pasfoto Terbaru",
      "Format, ukuran dan ketentuan menunggu pengumuman lanjutan.",
      "pending",
      null
    ),
  ],

  catatanPemberkasan:
    "Ijazah asli, surat sehat, dan surat bebas NAPZA secara eksplisit wajib diunggah saat DRH setelah lulus akhir. Rincian format, masa berlaku dan dokumen tambahan menunggu petunjuk pemberkasan. Jangan menganggap item pending sebagai kewajiban yang sudah ditetapkan.",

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

    maksimalPesertaSKB:
      "Peringkat terbaik hingga 3 kali alokasi kebutuhan berdasarkan nilai total SKD pada jabatan, jenis kebutuhan dan pengelompokan yang sama. Jika seri di batas peringkat, urutkan TKP, TIU, TWK; jika tetap sama, seluruh peserta yang seri diikutkan SKB.",

    passingGrade: {
      umum: {
        TWK: 65,
        TIU: 80,
        TKP: 166,
      },
    },

    passingGradeInstansi: {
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

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "NIK sama dengan pendaftaran 2024.",

        "Jenjang pendidikan sama dengan seleksi 2024.",

        "Dapat melamar pada jabatan atau instansi yang sama maupun berbeda.",

        "Memenuhi nilai ambang batas SKD 2026 sesuai kebutuhan yang dilamar.",

        "Lulus administrasi 2026.",

        "Jika memilih nilai SKD 2024, tidak mengikuti SKD 2026. Jika mengikuti SKD 2026, nilai yang digunakan adalah nilai SKD 2026.",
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
        nama: "Substansi Jabatan (CAT BKN)",

        bobot: 50,
        bobotAkhir: 30,

        jadwal: "30 Maret – 6 April 2027",
      },

      {
        nama: "Tes Praktik Kerja",

        bobot: 40,
        bobotAkhir: 24,

        jadwal: "3–12 April 2027 (periode non-CAT)",
      },

      {
        nama: "Wawancara",

        bobot: 10,
        bobotAkhir: 6,

        jadwal: "3–12 April 2027 (periode non-CAT)",
      },
    ],

    jadwalNonCAT: "3–12 April 2027",

    passingGradePsikotes: null,

    materiTeknis: [],
    materiAkademik: [],
    materiPsikotes: [],
    materiWawancara: [],

    catatan:
      "Pengumuman belum merinci kisi-kisi CAT jabatan, bentuk tes praktik, materi wawancara, atau nilai ambang batas tambahan. Lokasi ujian berada pada unit BKN, unit Kemenham, atau lokasi lain yang disetujui BKN.",
  },

  /* ========================================
     TIMELINE KEMENHAM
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
      "Pengumuman Pasca Masa Sanggah Administrasi",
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
      "Pengumuman Daftar Peserta, Waktu, dan Tempat SKD",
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
      "Pengumuman Daftar Peserta, Waktu, dan Tempat SKB CAT",
      "2027-03-24",
      "2027-03-29",
    ],
    [
      "Pelaksanaan SKB CPNS",
      "2027-03-30",
      "2027-04-06",
    ],
    [
      "Pelaksanaan SKB CPNS Non-CAT",
      "2027-04-03",
      "2027-04-12",
    ],
    [
      "Integrasi Nilai SKD dan SKB CPNS",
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
      "2027-04-30",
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
      title: "Portal Resmi Kementerian HAM – Informasi CPNS 2026",
      type: "Portal",
      url: website,
    },

    {
      title: "Surat Lamaran dan Pernyataan – SSCASN",
      type: "Portal",
      url: sscasn,
    },

    {
      title: "Direktori Akreditasi BAN-PT",
      type: "Portal",
      url: "https://banpt.or.id",
    },

    {
      title: "Portal Informasi SSCASN BKN",
      type: "Portal",
      url: "https://sscasn.bkn.go.id",
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: "setjen@kemenham.go.id",

    whatsapp: "+62 811-9961-012",

    catatanWhatsapp:
      "Hanya teks WhatsApp (layanan informasi dan pengaduan CPNS).",

    telepon: "150145",

    jamLayanan: null,

    instagram: "kementerian_ham",
    twitter: null,

    pengaduan: null,
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pembuatan akun hanya sekali; pelamar memilih satu instansi, satu jabatan dan satu unit penempatan.",

    "Pendaftaran ganda atau penggunaan identitas berbeda dapat menggugurkan pelamar dan dikenai sanksi.",

    "Kelulusan administrasi ditentukan oleh kesesuaian data dan dokumen unggahan.",

    "Sanggah administrasi dan hasil akhir diajukan melalui SSCASN dalam waktu 3 hari kalender sesuai ketentuan pengumuman.",

    "Ketidakhadiran, keterlambatan, atau tidak dapat menunjukkan persyaratan yang wajib dibawa menyebabkan gugur.",

    "Data atau dokumen yang tidak benar dapat menggugurkan atau membatalkan kelulusan.",

    "Kelulusan akhir ditentukan oleh integrasi nilai SKD dan SKB oleh Panselnas. Jika seri, urutan penentu: total SKD, TKP, TIU, TWK, IPK, kemudian usia tertinggi.",

    "Peserta lulus akhir dan/atau sudah mendapat nomor induk CPNS yang mengundurkan diri dikenai larangan melamar ASN selama 2 tahun anggaran pengadaan berikutnya.",

    "Seleksi tidak dipungut biaya; kecurangan dapat menyebabkan gugur dan larangan melamar ASN selama 3 tahun.",

    "Selama CPNS, gaji pokok dan tunjangan kinerja diberikan sebesar 80% sesuai ketentuan.",

    "Kontak khusus informasi dan pengaduan CPNS: WhatsApp +62 811-9961-012 (hanya teks).",

    "Pantau jadwal melalui website dan media sosial resmi Kemenham.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanKelayakan:
    "S-1 Teknik Informatika diterima secara eksplisit pada Pranata Komputer Ahli Pertama, dengan 6 kebutuhan umum.",
};

/* ========================================
   EXPORT
======================================== */

export default kemenham;
