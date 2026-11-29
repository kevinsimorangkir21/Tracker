
const mahkamahAgung = {
  id: "mahkamah-agung",
  slug: "mahkamah-agung",
  nama: "Mahkamah Agung Republik Indonesia",
  singkatan: "MA RI",
  jenis: "Lembaga Negara",
  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  website: "https://www.mahkamahagung.go.id",
  rekrutmen: "https://rekrutmen.mahkamahagung.go.id/cpns2026",

  sumber: {
    nomor: "34/SEK/PENG.KP1.1.2/XI/2026",
    tanggal: "27 November 2026",
    url: "https://www.mahkamahagung.go.id/media/15383",
  },

  totalKebutuhan: 716,
  totalUmum: 632,
  totalDisabilitas: 84,
  totalPapua: 0,

  catatanKuota:
    "Kuota jabatan PSTI berlaku bersama untuk seluruh kualifikasi pendidikan yang diterima, bukan eksklusif S-1 Teknik Informatika.",

  /* =========================
     JABATAN
  ========================= */

  posisi: [
    {
      id: "psti",
      kode: "PSTI",

      nama: "Penata Kelola Sistem dan Teknologi Informasi",

      jumlah: 716,
      umum: 632,
      disabilitas: 84,
      papua: 0,

      ipkMin: 2.75,
      usiaMin: 18,
      usiaMax: 35,

      pendidikan: [
        "S-1 Teknik Informatika",
        "S-1 Teknologi Informasi",
        "S-1 Sistem Informasi",
        "S-1 Ilmu Komputer",
        "S-1 Komputer",
        "S-1 Informatika",
      ],

      lokasi: [
        {
          nama: "PSTI - MAHKAMAH AGUNG RI",
          wilayah: "Seluruh Indonesia",
          umum: 632,
          disabilitas: 84,
          jumlah: 716,
          rincianTersedia: false,
        },
      ],
    },
  ],

  /* =========================
     PERSYARATAN UMUM
  ========================= */

  persyaratan: [
    "Warga Negara Indonesia.",
    "Berusia minimal 18 tahun dan maksimal 35 tahun 0 bulan 0 hari saat melamar.",
    "Memiliki kualifikasi pendidikan sesuai jabatan.",
    "IPK minimal 2,75 dari skala 4,00.",
    "Sehat jasmani dan rohani.",
    "Berkelakuan baik dan tidak memiliki ketergantungan narkotika.",
    "Tidak pernah dipidana dengan hukuman penjara 2 tahun atau lebih berdasarkan putusan berkekuatan hukum tetap.",
    "Tidak memiliki riwayat pemberhentian yang dilarang dalam pengumuman.",
    "Tidak berkedudukan sebagai CPNS, PNS, anggota TNI, atau POLRI.",
    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",
    "Bersedia ditempatkan di seluruh wilayah Indonesia.",
    "Tidak mengajukan mutasi satuan kerja sebelum memiliki masa kerja 5 tahun sebagai PNS.",
  ],

  /* =========================
     DOKUMEN PRA SKD
  ========================= */

  praSKD: [
    {
      nama: "KTP Elektronik",
      wajib: true,
      status: "confirmed",
      keterangan:
        "NIK digunakan untuk registrasi akun SSCASN.",
    },
    {
      nama: "Kartu Keluarga",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Nomor KK atau NIK Kepala Keluarga digunakan untuk registrasi.",
    },
    {
      nama: "Ijazah S-1 Asli",
      wajib: null,
      status: "prepare",
      keterangan:
        "Siapkan sebagai bukti kelulusan. Ketentuan unggahan ijazah mengikuti kolom SSCASN.",
    },
    {
      nama: "Transkrip Nilai Asli",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Scan asli berwarna dengan IPK minimal 2,75.",
    },
    {
      nama: "Bukti Akreditasi",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Akreditasi perguruan tinggi dan/atau program studi pada saat kelulusan. Dapat berupa sertifikat, surat keterangan, atau tangkapan layar PDDIKTI/BAN-PT.",
    },
    {
      nama: "Surat Lamaran dan Pernyataan",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Mengikuti format SSCASN, ditandatangani dan menggunakan meterai tempel atau e-meterai Rp10.000 yang valid.",
    },
    {
      nama: "Surat Keterangan Sehat",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Diterbitkan oleh Dokter Pemerintah mulai 27 November 2026.",
    },
    {
      nama: "Pasfoto dan Swafoto",
      wajib: null,
      status: "prepare",
      keterangan:
        "Siapkan mengikuti ketentuan registrasi dan unggahan SSCASN.",
    },
    {
      nama: "Kartu Pendaftaran SSCASN",
      wajib: null,
      status: "prepare",
      keterangan:
        "Dapat dicetak setelah menyelesaikan seluruh proses pendaftaran.",
    },
    {
      nama: "Kartu Peserta Ujian SKD",
      wajib: null,
      status: "prepare",
      keterangan:
        "Dapat dicetak setelah dinyatakan lulus seleksi administrasi.",
    },
  ],

  /* =========================
     DOKUMEN KONDISIONAL
  ========================= */

  dokumenTambahan: [
    {
      nama: "Surat Keterangan Disabilitas",
      kategori: "Penyandang Disabilitas",
      keterangan:
        "Dari dokter Rumah Sakit Pemerintah atau Puskesmas, menjelaskan jenis, derajat disabilitas, dan kelayakan mengikuti seleksi.",
    },
    {
      nama: "Video Aktivitas Sehari-hari",
      kategori: "Penyandang Disabilitas",
      keterangan:
        "Durasi 1–2 menit, menunjukkan aktivitas mandiri sesuai jabatan. Tautan diunggah melalui SSCASN.",
    },
    {
      nama: "Surat Penyetaraan Ijazah",
      kategori: "Lulusan Luar Negeri",
      keterangan:
        "Diterbitkan oleh kementerian yang berwenang.",
    },
    {
      nama: "Surat Konversi Nilai IPK",
      kategori: "Lulusan Luar Negeri",
      keterangan:
        "Melampirkan hasil penyetaraan nilai IPK dari kementerian yang berwenang.",
    },
  ],

  /* =========================
     PRA SKB
  ========================= */

  praSKB: [
    {
      nama: "Sertifikat Kemampuan Bahasa Inggris",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Certificate of Achievement (CoA) dari lembaga penyelenggara tes resmi yang diakui dan terakreditasi. Dilengkapi setelah dinyatakan lulus SKD.",
    },
    {
      nama: "Unggah Sertifikat Bahasa Inggris",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Diunggah melalui portal rekrutmen Mahkamah Agung setelah lulus SKD.",
      url: "https://rekrutmen.mahkamahagung.go.id/cpns2026",
    },
    {
      nama: "Sertifikat untuk SKB Potensi Akademik",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Sertifikat kemampuan bahasa Inggris dibawa saat mengikuti SKB Potensi Akademik.",
    },
    {
      nama: "Kartu Peserta dan Identitas Diri",
      wajib: null,
      status: "prepare",
      keterangan:
        "Mengikuti ketentuan pemanggilan SKB yang akan diumumkan.",
    },
  ],

  /* =========================
     TOEFL / IELTS
  ========================= */

  bahasaInggris: {
    wajib: true,
    tahap: "Setelah lulus SKD",
    jenisSertifikat: "Certificate of Achievement (CoA)",
    masaPenerbitan:
      "Paling lama 2 tahun sebelum tanggal pendaftaran.",

    scores: [
      { nama: "TOEFL ITP", minimum: 450 },
      { nama: "TOEFL PBT", minimum: 450 },
      { nama: "TOEFL iBT", minimum: 45 },
      { nama: "IELTS", minimum: "5.0" },
    ],

    catatan:
      "Sertifikat baru dilengkapi setelah lulus SKD. Jika diterbitkan setelah tanggal pendaftaran, konfirmasikan penerimaannya kepada panitia MA.",
  },

  /* =========================
     PASCA SKB
  ========================= */

  pascaSKB: [
    {
      nama: "Daftar Riwayat Hidup (DRH)",
      wajib: true,
      status: "confirmed",
      keterangan:
        "Tahap pengisian DRH dijadwalkan pada 3–17 Mei 2027.",
    },
    {
      nama: "Surat Keterangan Catatan Kepolisian (SKCK)",
      wajib: null,
      status: "pending",
      keterangan:
        "Referensi persiapan pemberkasan. Menunggu ketentuan resmi.",
    },
    {
      nama: "Surat Keterangan Sehat Jasmani",
      wajib: null,
      status: "pending",
      keterangan:
        "Menunggu ketentuan resmi pemberkasan NIP.",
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
        "Menunggu ketentuan resmi pemberkasan NIP.",
    },
    {
      nama: "Surat Pernyataan 5 Poin",
      wajib: null,
      status: "pending",
      keterangan:
        "Format dan ketentuan menunggu pengumuman pemberkasan.",
    },
    {
      nama: "Ijazah dan Transkrip Nilai",
      wajib: null,
      status: "pending",
      keterangan:
        "Siapkan apabila diminta kembali pada tahap pemberkasan.",
    },
    {
      nama: "Pasfoto Terbaru",
      wajib: null,
      status: "pending",
      keterangan:
        "Ukuran dan ketentuan menunggu pengumuman resmi.",
    },
  ],

  /* =========================
     SKD
  ========================= */

  skd: {
    bobot: 40,
    metode: "CAT BKN",
    jadwal: "2–21 Februari 2027",
    pengumuman: "1–7 Maret 2027",

    maksimalPesertaSKB:
      "Paling banyak 3 kali jumlah kebutuhan jabatan sesuai ketentuan kelulusan.",

    passingGrade: null,

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: true,
      ketentuan: [
        "Menggunakan NIK yang sama dengan seleksi 2024.",
        "Menggunakan jenjang pendidikan yang sama.",
        "Memenuhi nilai ambang batas SKD 2026.",
        "Lulus seleksi administrasi 2026.",
        "Peserta yang memilih nilai SKD 2024 tidak mengikuti SKD 2026.",
        "Peserta yang mengikuti SKD 2026 menggunakan nilai SKD 2026.",
      ],
    },
  },

  /* =========================
     SKB
  ========================= */

  skb: {
    bobot: 60,

    komponen: [
      {
        nama: "CAT BKN",
        bobot: 50,
        bobotAkhir: 30,
        jadwal: "30 Maret – 6 April 2027",
      },
      {
        nama: "Potensi Akademik MA dan Peradilan",
        bobot: 40,
        bobotAkhir: 24,
        jadwal: "Mengikuti jadwal SKB non-CAT",
      },
      {
        nama: "Wawancara",
        bobot: 10,
        bobotAkhir: 6,
        jadwal: "Mengikuti jadwal SKB non-CAT",
      },
    ],

    jadwalNonCAT: "3–12 April 2027",

    materiTeknis: [
      "Algoritma dan Pemrograman",
      "Struktur Data",
      "Basis Data dan SQL",
      "Jaringan Komputer",
      "Sistem Operasi",
      "Rekayasa Perangkat Lunak",
      "Keamanan Informasi",
      "Sistem Informasi",
      "Tata Kelola Teknologi Informasi",
      "Sistem Pemerintahan Berbasis Elektronik",
    ],

    materiAkademik: [
      "Struktur Organisasi Mahkamah Agung",
      "Kekuasaan Kehakiman",
      "Lingkungan Peradilan Umum",
      "Lingkungan Peradilan Agama",
      "Lingkungan Peradilan Militer",
      "Lingkungan Peradilan Tata Usaha Negara",
      "Sistem Informasi Penelusuran Perkara (SIPP)",
      "e-Court Mahkamah Agung",
    ],

    catatan:
      "Daftar materi merupakan referensi belajar umum, bukan kisi-kisi resmi SKB PSTI 2026.",
  },

  /* =========================
     TIMELINE
  ========================= */

  timeline: [
    {
      title: "Pengumuman Seleksi",
      start: "2026-11-27",
      end: "2026-12-09",
    },
    {
      title: "Pendaftaran Seleksi",
      start: "2026-11-27",
      end: "2026-12-21",
    },
    {
      title: "Seleksi Administrasi",
      start: "2026-11-30",
      end: "2027-01-04",
    },
    {
      title: "Pengumuman Hasil Administrasi",
      start: "2027-01-05",
      end: "2027-01-08",
    },
    {
      title: "Masa Sanggah Administrasi",
      start: "2027-01-09",
      end: "2027-01-11",
    },
    {
      title: "Pengumuman Pasca Sanggah",
      start: "2027-01-14",
      end: "2027-01-16",
    },
    {
      title: "Pelaksanaan SKD",
      start: "2027-02-02",
      end: "2027-02-21",
    },
    {
      title: "Pengumuman Hasil SKD",
      start: "2027-03-01",
      end: "2027-03-07",
    },
    {
      title: "Pelaksanaan SKB CAT",
      start: "2027-03-30",
      end: "2027-04-06",
    },
    {
      title: "Pelaksanaan SKB Non-CAT",
      start: "2027-04-03",
      end: "2027-04-12",
    },
    {
      title: "Pengumuman Hasil CPNS",
      start: "2027-04-15",
      end: "2027-04-20",
    },
    {
      title: "Masa Sanggah",
      start: "2027-04-21",
      end: "2027-04-23",
    },
    {
      title: "Jawab Sanggah",
      start: "2027-04-21",
      end: "2027-04-24",
    },
    {
      title: "Pengumuman Pasca Masa Sanggah",
      start: "2027-04-29",
      end: "2027-05-02",
    },
    {
      title: "Pengisian DRH",
      start: "2027-05-03",
      end: "2027-05-17",
    },
    {
      title: "Usul Penetapan NIP CPNS",
      start: "2027-05-08",
      end: "2027-05-22",
    },
  ],

  /* =========================
     EXTERNAL DOCUMENTS
  ========================= */

  dokumen: [
    {
      title: "Pengumuman Pengadaan PNS MA Tahun 2026",
      type: "Pengumuman",
      url: "https://www.mahkamahagung.go.id/media/15383",
    },
    {
      title: "Portal Rekrutmen CPNS Mahkamah Agung",
      type: "Portal",
      url: "https://rekrutmen.mahkamahagung.go.id/cpns2026",
    },
    {
      title: "Portal Pendaftaran SSCASN",
      type: "Portal",
      url: "https://sscasn.bkn.go.id",
    },
  ],

  /* =========================
     HELPDESK
  ========================= */

  helpdesk: {
    email: "rekrutmen.casn@mahkamahagung.go.id",
    whatsapp: "0822-11011-667",
    jamLayanan: "Hari kerja, 09.00–15.00 WIB",
    instagram: "rekrutmencasn.mahkamahagung",
    twitter: "CASN_MA_RI",
    pengaduan: "https://siwas.mahkamahagung.go.id",
  },

  /* =========================
     KETENTUAN LAIN
  ========================= */

  ketentuan: [
    "Seluruh proses pendaftaran dan seleksi tidak dipungut biaya.",
    "Ketidakhadiran dalam tahapan seleksi dapat menggugurkan peserta.",
    "Dokumen atau data yang tidak benar dapat menggugurkan kelulusan.",
    "Masa sanggah bukan kesempatan melengkapi dokumen yang sejak awal tidak diunggah.",
    "Pengunduran diri setelah lulus tahap akhir dan/atau memperoleh persetujuan NIP dikenai sanksi sesuai pengumuman, termasuk larangan mendaftar ASN satu periode berikutnya dan ganti rugi Rp15.000.000.",
    "Jadwal dapat berubah mengikuti kebijakan pemerintah.",
  ],

  catatanLokasi:
    "Penempatan dapat berada pada satuan kerja Mahkamah Agung dan badan peradilan di bawahnya. Rincian satuan kerja dalam Lampiran I belum tersedia pada dokumen yang dihimpun.",

  catatanPemberkasan:
    "Selain jadwal pengisian DRH dan usul NIP, rincian dokumen pasca-SKB masih menunggu pengumuman resmi pemberkasan 2027.",
};

export default mahkamahAgung;
