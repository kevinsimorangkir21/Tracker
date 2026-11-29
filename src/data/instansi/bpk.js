
// src/data/instansi/bpk.js

const bpk = {
  id: "bpk",
  slug: "bpk",

  nama: "Badan Pemeriksa Keuangan Republik Indonesia",
  singkatan: "BPK RI",
  jenis: "Lembaga Negara",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: false,
  status: "not-eligible",

  website: "https://www.bpk.go.id",
  rekrutmen: "https://rekrutmen-asn.bpk.go.id",

  sumber: {
    nomor: "01/B/S.Peng/SETJEN/KPG.02.01/11/2026",
    tanggal: "27 November 2026",
    url: "https://rekrutmen-asn.bpk.go.id",
  },

  /* =========================
     STATISTIK
  ========================= */

  totalKebutuhan: 0,
  totalUmum: 0,
  totalDisabilitas: 0,
  totalPapua: 0,

  totalInstansiKeseluruhan: 952,
  totalJabatanKeseluruhan: 14,

  statistikKeseluruhan: {
    umum: 920,
    disabilitas: 20,
    papua: 12,
    jumlah: 952,
  },

  catatanKuota:
    "Tidak terdapat jabatan yang secara eksplisit menerima S-1 Teknik Informatika dalam pengumuman BPK Tahun Anggaran 2026.",

  /* =========================
     JABATAN SESUAI
  ========================= */

  posisi: [],

  /* =========================
     JABATAN TERKAIT IT

     Hanya referensi, tidak
     dihitung sebagai formasi
     S-1 Teknik Informatika.
  ========================= */

  jabatanTerkait: [
    {
      id: "pemeriksa",

      nama: "Pemeriksa Ahli Pertama",

      eligible: false,

      jumlahKeseluruhan: 570,

      pendidikan: [
        "S-1 Akuntansi",
        "D-IV Akuntansi Sektor Publik",
        "S-1 Hukum",
        "S-1 Ilmu Hukum",
        "S-1 Ilmu Ekonomi",
        "S-1 Ekonomi Pembangunan",
        "S-1 Teknik Lingkungan",
        "S-1 Manajemen",
        "S-1 Sistem Informasi",
        "S-1 Teknik Komputer",
        "S-1 Teknik Sipil",
        "S-1 Teknik Industri",
      ],

      alokasiPendidikanIT: [
        {
          wilayah: "Regional Jawa",
          sistemInformasi: 22,
          teknikKomputer: 13,
          jumlah: 35,
        },
        {
          wilayah:
            "Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara",
          sistemInformasi: 9,
          teknikKomputer: 10,
          jumlah: 19,
        },
      ],

      catatan:
        "S-1 Teknik Informatika tidak tercantum sebagai kualifikasi pendidikan.",
    },

    {
      id: "pranata-komputer-ahli-pertama",

      nama: "Pranata Komputer Ahli Pertama",

      eligible: false,

      jumlahKeseluruhan: 9,

      pendidikan: [
        "S-1 Sistem Informasi",
        "S-1 Teknik Komputer",
      ],

      lokasi: [
        {
          nama: "Regional Jawa",
          umum: 5,
          disabilitas: 0,
          papua: 0,
          jumlah: 5,
        },
        {
          nama:
            "Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara",
          umum: 4,
          disabilitas: 0,
          papua: 0,
          jumlah: 4,
        },
      ],

      catatan:
        "Kualifikasi S-1 Teknik Informatika tidak tercantum.",
    },

    {
      id: "pranata-komputer-terampil",

      nama: "Pranata Komputer Terampil",

      eligible: false,

      jumlahKeseluruhan: 5,

      pendidikan: [
        "D-III Teknik Komputer",
      ],

      lokasi: [
        {
          nama:
            "Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara",
          umum: 5,
          disabilitas: 0,
          papua: 0,
          jumlah: 5,
        },
      ],

      catatan:
        "Jenjang dan program studi tidak sesuai dengan S-1 Teknik Informatika.",
    },
  ],

  /* =========================
     PERSYARATAN UMUM
  ========================= */

  persyaratan: [
    "Warga Negara Indonesia.",
    "Berusia minimal 18 tahun dan maksimal 35 tahun 0 bulan 0 hari saat mendaftar.",
    "Tidak pernah dipidana dengan hukuman penjara 2 tahun atau lebih berdasarkan putusan berkekuatan hukum tetap.",
    "Tidak memiliki riwayat pemberhentian yang dilarang dalam pengumuman.",
    "Tidak berkedudukan sebagai CPNS, PNS, TNI, atau Polri.",
    "Tidak pernah melakukan atau terlibat pelanggaran seleksi dalam 3 tahun terakhir.",
    "Tidak sedang dalam proses pengusulan nomor induk pegawai ASN.",
    "Tidak sedang mengikuti seleksi pengadaan ASN lainnya.",
    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",
    "Memiliki kualifikasi pendidikan sesuai jabatan yang dilamar.",
    "IPK minimal 3,00 bagi lulusan perguruan tinggi dalam negeri.",
    "Perguruan tinggi dan/atau program studi terakreditasi pada saat kelulusan.",
    "Sehat jasmani dan rohani.",
    "Tidak menggunakan narkotika, psikotropika, prekursor, dan zat adiktif lainnya.",
    "Bersedia ditempatkan di seluruh wilayah Indonesia.",
  ],

  /* =========================
     DOKUMEN PRA-SKD
     Lampiran 4
  ========================= */

  praSKD: [
    {
      nama: "Surat Lamaran dan Pernyataan",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Format dari SSCASN. Ditandatangani menggunakan tanda tangan basah atau elektronik dan dibubuhi meterai Rp10.000. Scan dokumen asli berwarna dalam format PDF.",

      url: "https://sscasn.bkn.go.id",
    },

    {
      nama: "Surat Pernyataan BPK",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Memuat pernyataan mengenai permasalahan hukum, kondisi kesehatan, dan kesediaan tidak mengajukan mutasi. Diketik, dicetak, ditandatangani, dan dibubuhi meterai Rp10.000.",

      url: "https://rekrutmen-asn.bpk.go.id",
    },

    {
      nama: "Transkrip Nilai Asli",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Scan berwarna dokumen asli, bukan hasil legalisasi, dalam format PDF. IPK minimal 3,00 bagi lulusan perguruan tinggi dalam negeri.",
    },

    {
      nama: "Bukti Akreditasi",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Sertifikat atau tangkapan layar akreditasi perguruan tinggi dan/atau program studi saat kelulusan dari BAN-PT atau PDDikti. Mengikuti ketentuan penggabungan PDF pada Lampiran 4.",
    },

    {
      nama: "KTP dan Kartu Keluarga",

      wajib: null,
      status: "prepare",

      keterangan:
        "Disiapkan untuk registrasi akun SSCASN sesuai ketentuan portal.",
    },

    {
      nama: "Ijazah Asli",

      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan bukti kelulusan sesuai kualifikasi pendidikan. Ketentuan unggahan mengikuti kolom SSCASN.",
    },

    {
      nama: "Kartu Peserta SKD",

      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan setelah lulus seleksi administrasi sesuai pengumuman pelaksanaan SKD.",
    },
  ],

  /* =========================
     DOKUMEN TAMBAHAN
  ========================= */

  dokumenTambahan: [
    {
      nama: "Dokumen Penyetaraan Ijazah",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Dokumen penyetaraan yang diakui kementerian berwenang digabungkan dengan transkrip nilai dalam satu PDF berwarna.",
    },

    {
      nama: "Surat Keterangan Dokter dan Surat Pernyataan Disabilitas",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Surat dokter dari RSUP, RSUD, atau RS TNI/Polri yang menjelaskan jenis dan derajat disabilitas, serta surat pernyataan sesuai format BPK. Kedua dokumen digabungkan menjadi satu PDF.",
    },

    {
      nama: "Video Aktivitas Penyandang Disabilitas",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video menunjukkan kemampuan melakukan aktivitas mandiri, komunikasi, dan penggunaan sarana kerja serta komputer. Tautan dapat diakses panitia sewaktu-waktu.",
    },

    {
      nama: "Akta Kelahiran dan Surat Keterangan Asal",

      kategori: "Putra/Putri Papua",

      keterangan:
        "Akta kelahiran atau surat keterangan lahir dan surat keterangan dari lurah, kepala desa, kepala kampung, atau kepala suku. Digabungkan dalam satu PDF sesuai ketentuan Lampiran 4.",
    },
  ],

  /* =========================
     DOKUMEN PRA-SKB
  ========================= */

  praSKB: [
    {
      nama: "Kartu Peserta SKB",

      wajib: null,
      status: "prepare",

      keterangan:
        "Mengikuti pengumuman pemanggilan SKB.",
    },

    {
      nama: "Identitas Diri",

      wajib: null,
      status: "prepare",

      keterangan:
        "Disiapkan sesuai ketentuan pelaksanaan ujian.",
    },

    {
      nama: "Dokumen Tes Psikologi Lanjutan",

      wajib: null,
      status: "pending",

      keterangan:
        "Rincian dokumen belum tercantum dalam pengumuman awal.",
    },

    {
      nama: "Dokumen Tes Psikiatri",

      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu ketentuan resmi pelaksanaan tes.",
    },

    {
      nama: "Dokumen Wawancara Pengguna",

      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu pengumuman resmi pelaksanaan wawancara.",
    },
  ],

  /* =========================
     TOEFL / IELTS
  ========================= */

  bahasaInggris: {
    wajib: false,

    status: "notSpecified",

    tahap: null,
    jenisSertifikat: null,
    masaPenerbitan: null,

    scores: [],

    catatan:
      "Persyaratan sertifikat TOEFL atau IELTS tidak tercantum dalam pengumuman awal CPNS BPK Tahun Anggaran 2026.",
  },

  /* =========================
     DOKUMEN PASCA-SKB
  ========================= */

  pascaSKB: [
    {
      nama: "Daftar Riwayat Hidup (DRH)",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Pengisian DRH dan pemberkasan dijadwalkan pada 3–17 Mei 2027 bagi peserta yang lulus hasil akhir pasca-sanggah.",

      url: "https://sscasn.bkn.go.id",
    },

    {
      nama: "Ijazah Asli",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Peserta yang lulus tahap akhir dan akan diangkat menjadi CPNS wajib menyerahkan ijazah asli untuk disimpan pada Biro SDM BPK selama 5 tahun.",
    },

    {
      nama: "Surat Pernyataan Kesediaan Penempatan",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Pernyataan kesediaan ditempatkan sesuai kebutuhan organisasi pada regional yang dipilih.",
    },

    {
      nama: "Surat Pernyataan Pembatasan Mutasi Regional",

      wajib: null,
      status: "confirmed",

      keterangan:
        "Khusus penempatan pertama pada Regional Kalimantan atau Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara. Tidak mengajukan pindah keluar regional selama minimal 8 tahun.",
    },

    {
      nama: "Surat Pernyataan Bersedia Membayar Ganti Rugi",

      wajib: null,
      status: "prepare",

      keterangan:
        "Disebutkan dalam ketentuan sanksi pengunduran diri. Format dan tata cara penyerahan menunggu petunjuk resmi.",
    },

    {
      nama: "SKCK",

      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu ketentuan pemberkasan resmi.",
    },

    {
      nama: "Surat Keterangan Sehat Jasmani dan Rohani",

      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu ketentuan pemberkasan resmi.",
    },

    {
      nama: "Surat Keterangan Bebas Narkoba",

      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu ketentuan pemberkasan resmi.",
    },

    {
      nama: "Surat Pernyataan Pemberkasan NIP",

      wajib: null,
      status: "pending",

      keterangan:
        "Mengikuti format yang akan ditentukan panitia.",
    },

    {
      nama: "Pasfoto Terbaru",

      wajib: null,
      status: "pending",

      keterangan:
        "Format dan ketentuan mengikuti pengumuman pemberkasan.",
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

    dasarHukum:
      "Keputusan Menteri PANRB Nomor 674 Tahun 2026",

    maksimalPesertaSKB:
      "Paling banyak 3 kali jumlah kebutuhan berdasarkan peringkat tertinggi peserta yang memenuhi nilai ambang batas SKD.",

    passingGrade: {
      umum: {
        TWK: 65,
        TIU: 80,
        TKP: 166,
        kumulatif: 311,
      },

      papua: {
        TIU: 60,
        kumulatif: 286,
      },

      disabilitas: {
        TIU: 60,
        kumulatif: 286,
      },
    },

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: null,
      ketentuan: [],
    },
  },

  /* =========================
     SKB
  ========================= */

  skb: {
    bobot: 60,

    komponen: [
      {
        nama: "SKB CAT BKN",

        bobot: 50,
        bobotAkhir: 30,

        jadwal: "30 Maret – 6 April 2027",

        materi: [
          "Tes Kemampuan Umum",
          "Tes Kemampuan Khusus",
        ],
      },

      {
        nama: "Tes Psikologi Lanjutan",

        bobot: 25,
        bobotAkhir: 15,

        passingGrade: 51,

        menggugurkan: true,

        jadwal: "3–12 April 2027",
      },

      {
        nama: "Tes Psikiatri",

        bobot: 15,
        bobotAkhir: 9,

        passingGrade: 51,

        menggugurkan: true,

        jadwal: "3–12 April 2027",
      },

      {
        nama: "Tes Wawancara Pengguna (User Interview)",

        bobot: 10,
        bobotAkhir: 6,

        passingGrade: null,

        menggugurkan: false,

        jadwal: "3–12 April 2027",
      },
    ],

    passingGradePsikotes: 51,
    passingGradePsikiatri: 51,

    jadwalNonCAT: "3–12 April 2027",

    materiTeknis: [],
    materiAkademik: [],
    materiPsikotes: [],
    materiWawancara: [],

    catatan:
      "Tes Psikologi Lanjutan dan Tes Psikiatri memiliki nilai ambang batas masing-masing 51,00 dan bersifat menggugurkan. Tes Wawancara Pengguna tidak bersifat menggugurkan.",
  },

  /* =========================
     REGIONAL PENEMPATAN
  ========================= */

  regional: [
    {
      nama: "Regional Sumatera",
      masaPembatasanMutasi: 5,
    },
    {
      nama: "Regional Jawa",
      masaPembatasanMutasi: 5,
    },
    {
      nama: "Regional Kalimantan",
      masaPembatasanMutasi: 5,
      masaPembatasanLintasRegional: 8,
    },
    {
      nama:
        "Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara",
      masaPembatasanMutasi: 5,
      masaPembatasanLintasRegional: 8,
    },
  ],

  /* =========================
     TIMELINE BPK
  ========================= */

  timeline: [
    {
      title: "Pendaftaran Seleksi Online",
      start: "2026-11-27",
      end: "2026-12-21",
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
      title: "Pengumuman Hasil Administrasi Pasca Sanggah",
      start: "2027-01-14",
      end: "2027-01-16",
    },
    {
      title: "Seleksi Kompetensi Dasar CAT BKN",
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
      title: "Pengumuman Hasil Akhir",
      start: "2027-04-15",
      end: "2027-04-20",
    },
    {
      title: "Masa Sanggah Hasil Akhir",
      start: "2027-04-21",
      end: "2027-04-23",
    },
    {
      title: "Pengumuman Hasil Akhir Pasca Sanggah",
      start: "2027-04-29",
      end: "2027-05-02",
    },
    {
      title: "Pengisian DRH dan Pemberkasan",
      start: "2027-05-03",
      end: "2027-05-17",
    },
  ],

  /* =========================
     DOKUMEN EKSTERNAL
  ========================= */

  dokumen: [
    {
      title: "Portal Rekrutmen CPNS BPK 2026",
      type: "Portal",
      url: "https://rekrutmen-asn.bpk.go.id",
    },
    {
      title: "Website Resmi BPK RI",
      type: "Portal",
      url: "https://www.bpk.go.id",
    },
    {
      title: "Format Surat Pernyataan BPK",
      type: "Portal",
      url: "https://rekrutmen-asn.bpk.go.id",
    },
    {
      title: "Portal SSCASN",
      type: "Portal",
      url: "https://sscasn.bkn.go.id",
    },
  ],

  /* =========================
     HELPDESK
  ========================= */

  helpdesk: {
    email: "panitiacasn@bpk.go.id",

    telegram: "0823 1111 4008",

    whatsapp: null,
    telepon: null,

    jamLayanan: "Hari kerja, 09.00–15.00 WIB",

    instagram: null,
    twitter: "CASNBPK",

    pengaduan: null,
  },

  /* =========================
     KETENTUAN PENTING
  ========================= */

  ketentuan: [
    "Seluruh proses seleksi tidak dipungut biaya.",

    "Pelamar hanya dapat memilih satu jabatan pada satu instansi pemerintah.",

    "Biaya transportasi dan akomodasi menjadi tanggung jawab peserta.",

    "Penempatan pertama tidak dapat ditolak atau ditunda.",

    "Tidak diperkenankan mengajukan pemindahan tempat tugas selama ikatan wajib kerja 5 tahun.",

    "Penempatan pertama pada Regional Kalimantan atau Regional Sulawesi, Maluku, Papua, Bali, dan Nusa Tenggara memiliki pembatasan pindah keluar regional selama minimal 8 tahun.",

    "Ijazah asli peserta yang diangkat menjadi CPNS disimpan oleh Biro SDM BPK selama 5 tahun.",

    "Pengunduran diri setelah menyelesaikan pemberkasan dapat dikenai denda berdasarkan Surat Pernyataan Bersedia Membayar Ganti Rugi.",

    "Pengunduran diri setelah memperoleh persetujuan NIP dikenai sanksi tidak dapat mendaftar pada pengadaan ASN periode berikutnya dan denda sesuai surat pernyataan.",

    "Data atau dokumen yang tidak benar dapat mengakibatkan pembatalan kelulusan.",

    "Panitia tidak menerima dokumen lamaran secara langsung maupun melalui jasa pengiriman.",

    "Jadwal seleksi dapat berubah sewaktu-waktu.",
  ],

  /* =========================
     CATATAN
  ========================= */

  catatanLokasi:
    "BPK menyediakan empat regional penempatan, tetapi tidak terdapat lokasi formasi yang secara eksplisit menerima S-1 Teknik Informatika.",

  catatanPemberkasan:
    "Pengumuman telah mengatur penyerahan ijazah asli, kesediaan penempatan, dan jadwal DRH. Rincian dokumen pemberkasan lainnya menunggu pengumuman lanjutan.",

  catatanKelayakan:
    "S-1 Teknik Informatika berbeda dengan S-1 Teknik Komputer dan S-1 Sistem Informasi. Verifikasi melalui SSCASN apabila terdapat perubahan atau penambahan kualifikasi pendidikan.",
};

export default bpk;
