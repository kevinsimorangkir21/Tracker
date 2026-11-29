
// src/data/instansi/kejaksaan-agung.js

const portal = "https://rekrutmen.kejaksaan.go.id/";
const biropeg = "https://biropeg.kejaksaan.go.id/";
const sscasn = "https://sscasn.bkn.go.id/";

const kejaksaanAgung = {
  id: "kejaksaan-agung",
  slug: "kejaksaan-agung",

  nama: "Kejaksaan Republik Indonesia",
  singkatan: "Kejaksaan RI",
  jenis: "Lembaga Pemerintah",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: true,
  status: "eligible",

  website: "https://www.kejaksaan.go.id/",
  rekrutmen: portal,
  logoUrl: null,

  sumber: {
    nomor: "PENG-1/C/Cp.2/11/2026",
    tanggal: "27 November 2026",
    url: portal,
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: 260,
  totalUmum: 226,
  totalCumLaude: 26,
  totalDisabilitas: 0,
  totalPapua: 8,

  totalInstansiKeseluruhan: 1660,
  totalJabatanKeseluruhan: 24,

  statistikKeseluruhan: {
    umum: 1510,
    cumLaude: 86,
    disabilitas: 34,
    papua: 30,
    jumlah: 1660,
  },

  catatanKuota:
    "Kuota Sandiman Ahli Pertama mencakup seluruh kualifikasi pendidikan yang diterima, bukan eksklusif lulusan S-1 Teknik Informatika.",

  /* ========================================
     JABATAN
  ======================================== */

  posisi: [
    {
      id: "sandiman-ahli-pertama",
      kode: null,

      nama: "Sandiman Ahli Pertama",

      deskripsi:
        "Melaksanakan pengamanan informasi, persandian, keamanan siber, serta penanganan gangguan dan insiden keamanan informasi. Jabatan memerlukan kesiapan merespons kebutuhan organisasi dan mobilitas kerja.",

      jumlah: 260,
      umum: 226,
      cumLaude: 26,
      disabilitas: 0,
      papua: 8,

      usiaMin: 18,
      usiaMax: 35,

      ipkMin: 3.0,

      ipkPerFormasi: {
        umum: 3.0,
        cumLaude: null,
        papua: 2.75,
      },

      akreditasiPerFormasi: {
        umum: "Minimal B/Sangat Baik",
        cumLaude: "A/Unggul",
        papua: "Terakreditasi",
      },

      penghasilanMin: null,
      penghasilanMax: null,

      pendidikan: [
        "S-1 Ilmu Komputer",
        "S-1 Informatika",
        "S-1 Teknik Informatika",
        "S-1 Teknologi Informasi",
        "S-1 Sistem Informasi",
        "S-1 Sistem Komputer",
        "S-1 Teknik Komputer",
        "D-IV Keamanan Sistem Informasi",
        "D-IV Rekayasa Keamanan Siber",
        "D-IV Rekayasa Kriptografi",
        "D-IV Rekayasa Perangkat Keras Kriptografi",
        "D-IV Teknik Komputer",
        "D-IV Teknik Komputer dan Jaringan",
      ],

      lokasi: [
        {
          nama: "Kejaksaan Agung",
          wilayah: "Kejaksaan Agung",
          umum: null,
          cumLaude: null,
          disabilitas: 0,
          papua: null,
          jumlah: null,
          rincianTersedia: false,
        },
        {
          nama: "Kejaksaan Tinggi Tipe A",
          wilayah: "Wilayah kerja Kejaksaan RI",
          umum: null,
          cumLaude: null,
          disabilitas: 0,
          papua: null,
          jumlah: null,
          rincianTersedia: false,
        },
        {
          nama: "Kejaksaan Tinggi Tipe B",
          wilayah: "Wilayah kerja Kejaksaan RI",
          umum: null,
          cumLaude: null,
          disabilitas: 0,
          papua: null,
          jumlah: null,
          rincianTersedia: false,
        },
        {
          nama: "Kejaksaan Negeri Tipe A",
          wilayah: "Wilayah kerja Kejaksaan RI",
          umum: null,
          cumLaude: null,
          disabilitas: 0,
          papua: null,
          jumlah: null,
          rincianTersedia: false,
        },
        {
          nama: "Kejaksaan Negeri Tipe B",
          wilayah: "Wilayah kerja Kejaksaan RI",
          umum: null,
          cumLaude: null,
          disabilitas: 0,
          papua: null,
          jumlah: null,
          rincianTersedia: false,
        },
      ],
    },
  ],

  /* ========================================
     JABATAN TERKAIT
     Tidak dihitung sebagai formasi S-1 TI
  ======================================== */

  jabatanTerkait: [
    {
      id: "pranata-komputer-terampil",

      nama: "Pranata Komputer Terampil",

      eligible: false,

      umum: 470,
      cumLaude: 0,
      disabilitas: 34,
      papua: 16,

      jumlah: 520,
      jumlahKeseluruhan: 520,

      pendidikan: [
        "D-III Teknik Informatika",
        "D-III Sistem Informasi",
        "D-III Teknologi Informasi",
        "D-III Teknik Komputer",
      ],

      catatan:
        "Jabatan hanya menerima jenjang D-III. Ijazah S-1 tidak dapat digunakan sebagai pengganti ijazah D-III yang dipersyaratkan.",
    },
  ],

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia yang bertakwa kepada Tuhan Yang Maha Esa serta setia kepada Pancasila, UUD 1945, dan NKRI.",

    "Berusia minimal 18 tahun dan maksimal 35 tahun saat mendaftar melalui SSCASN untuk jabatan Sandiman Ahli Pertama.",

    "Tidak pernah dijatuhi pidana penjara 2 tahun atau lebih berdasarkan putusan pengadilan berkekuatan hukum tetap.",

    "Tidak memiliki riwayat pemberhentian yang dilarang dalam pengumuman.",

    "Tidak berkedudukan sebagai CPNS, PNS, anggota TNI, atau Polri.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Memiliki kualifikasi pendidikan yang sesuai dengan jabatan.",

    "IPK minimal 3,00 untuk formasi umum.",

    "IPK minimal 2,75 untuk formasi Putra/Putri Papua.",

    "Memiliki predikat kelulusan dengan pujian untuk formasi cum laude.",

    "Memenuhi ketentuan akreditasi perguruan tinggi dan program studi pada saat kelulusan.",

    "Menggunakan ijazah dan transkrip nilai sesuai jenjang pendidikan yang dipersyaratkan.",

    "Sehat jasmani dan rohani serta memenuhi ketentuan pemeriksaan kesehatan dan kondisi fisik pada Bab V poin 8 pengumuman.",

    "Tidak buta warna parsial maupun total sesuai ketentuan formasi.",

    "Memenuhi persyaratan terkait tato dan tindik sebagaimana diatur dalam pengumuman.",

    "Bersedia ditempatkan di seluruh Indonesia atau negara lain yang ditentukan Kejaksaan RI.",

    "Tidak mengajukan pindah antarsatuan kerja maupun pindah instansi dengan alasan pribadi selama minimal 5 tahun sejak diangkat sebagai CPNS.",

    "Tidak terlibat dalam organisasi terlarang atau organisasi yang telah dicabut status badan hukumnya.",

    "Tidak memiliki catatan kriminal berdasarkan keterangan kepolisian.",

    "Memenuhi ketentuan mengenai penggunaan narkotika, psikotropika, prekursor, dan zat adiktif lainnya.",

    "Memiliki sertifikat kemampuan bahasa Inggris sesuai nilai minimum yang dipersyaratkan.",

    "Tidak pernah melakukan atau terlibat pelanggaran seleksi dalam 3 tahun terakhir.",

    "Tidak sedang mengikuti seleksi pengadaan ASN lainnya.",

    "Tidak sedang dalam proses pengusulan penetapan NIP ASN.",
  ],

  /* ========================================
     PERSYARATAN AKADEMIK
  ======================================== */

  akademik: {
    umum: {
      ipkMin: 3.0,
      akreditasi: "Minimal B/Sangat Baik",
    },

    cumLaude: {
      ipkMin: null,
      predikat: "Dengan Pujian",
      akreditasi: "A/Unggul",
    },

    papua: {
      ipkMin: 2.75,
      akreditasi: "Terakreditasi",
    },

    catatan:
      "Akreditasi perguruan tinggi dan program studi mengikuti status pada saat kelulusan.",
  },

  /* ========================================
     PERSYARATAN KHUSUS
  ======================================== */

  persyaratanKhusus: {
    kesehatan: {
      wajib: true,
      sumberHalaman: 9,

      keterangan:
        "Ketentuan BMI, tinggi badan, kondisi fisik, dan kesehatan mengikuti tabel resmi Bab V poin 8 untuk jabatan Sandiman Ahli Pertama.",
    },

    statusPernikahan: {
      wajibBelumMenikah: false,

      catatan:
        "Persyaratan belum pernah menikah hanya berlaku untuk jabatan Jaksa Ahli Pertama.",
    },

    mutasi: {
      minimumTahun: 5,
      dihitungSejak: "Diangkat sebagai CPNS",
    },

    disabilitas: {
      tersedia: false,

      catatan:
        "Tidak terdapat alokasi formasi disabilitas untuk Sandiman Ahli Pertama.",
    },
  },

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    {
      nama: "KTP Elektronik",

      wajib: true,
      status: "confirmed",

      keterangan:
        "NIK sesuai data kependudukan digunakan untuk melakukan pendaftaran melalui SSCASN.",
    },

    {
      nama: "Kartu Keluarga",

      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan untuk kebutuhan registrasi akun SSCASN sesuai petunjuk portal.",
    },

    {
      nama: "Surat Pernyataan Pelamar",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Dokumen yang dihasilkan otomatis oleh SSCASN dan memuat substansi surat lamaran serta surat pernyataan. Ditandatangani dengan pena hitam dan dibubuhi meterai tempel atau elektronik Rp10.000.",

      url: sscasn,
    },

    {
      nama: "Surat Pernyataan Diri",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Menggunakan format resmi Kejaksaan RI, ditandatangani dengan pena hitam serta dibubuhi meterai tempel atau elektronik Rp10.000.",

      url: biropeg,
    },

    {
      nama: "Ijazah S-1 Asli",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Ijazah harus sesuai dengan jenjang dan program studi yang diterima. Ketentuan kolom unggahan mengikuti SSCASN.",
    },

    {
      nama: "Transkrip Nilai Akademik",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Scan berwarna transkrip nilai asli. Digabungkan dengan bukti akreditasi dalam satu berkas PDF dan diunggah melalui kolom transkrip nilai.",
    },

    {
      nama: "Bukti Akreditasi Perguruan Tinggi",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Dokumen atau tangkapan layar yang menunjukkan status akreditasi perguruan tinggi pada saat kelulusan. Digabungkan dengan transkrip dan bukti akreditasi program studi.",
    },

    {
      nama: "Bukti Akreditasi Program Studi",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Akreditasi program studi pada saat kelulusan sesuai persyaratan jenis formasi. Seluruh dokumen digabungkan dalam satu PDF.",
    },

    {
      nama: "Sertifikat Kemampuan Bahasa Inggris",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Scan berwarna sertifikat asli yang masih berlaku, diterbitkan oleh lembaga resmi, serta ditandatangani pejabat berwenang. TOEFL iBT minimal 45, TOEFL PBT Prediction 450, TOEFL CBT 131, IELTS 5.0, atau TOEIC 440.",

      tahap: "Saat pendaftaran",
    },

    {
      nama: "Surat Keterangan Dokter",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Memuat hasil pengukuran tinggi badan, berat badan, dan perhitungan BMI, serta ditandatangani dokter pemeriksa. Diterbitkan fasilitas kesehatan pemerintah. Jika diterbitkan fasilitas nonpemerintah, wajib ditandatangani dokter berstatus PNS dengan mencantumkan NIP.",
    },

    {
      nama: "Pasfoto dan Swafoto",

      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan sesuai ketentuan registrasi dan kolom unggahan SSCASN.",
    },

    {
      nama: "Kartu Pendaftaran SSCASN",

      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan sebagai bukti telah menyelesaikan proses pendaftaran.",
    },

    {
      nama: "Kartu Peserta SKD",

      wajib: null,
      status: "prepare",

      keterangan:
        "Disiapkan setelah lulus administrasi sesuai pengumuman pemanggilan SKD.",
    },
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Bukti Kelulusan Cum Laude",

      kategori: "Formasi Cum Laude",

      keterangan:
        "Scan berwarna ijazah, transkrip nilai, atau dokumen resmi lainnya yang mencantumkan predikat Dengan Pujian. Diunggah pada kolom khusus cum laude.",
    },

    {
      nama: "Akta Kelahiran",

      kategori: "Formasi Putra/Putri Papua",

      keterangan:
        "Scan berwarna akta kelahiran asli atau surat keterangan lahir.",
    },

    {
      nama: "Surat Keterangan Keturunan Papua",

      kategori: "Formasi Putra/Putri Papua",

      keterangan:
        "Surat dari Kepala Desa atau Kepala Suku yang menerangkan keturunan Papua berdasarkan garis keturunan ayah dan/atau ibu asli Papua.",
    },

    {
      nama: "Surat Keputusan Penyetaraan Ijazah",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Diterbitkan kementerian yang berwenang di bidang pendidikan tinggi.",
    },

    {
      nama: "Dokumen Konversi IPK",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Konversi nilai ke skala 4,00 apabila perguruan tinggi asal menggunakan sistem penilaian berbeda.",
    },

    {
      nama: "Surat Kesetaraan Predikat Cum Laude",

      kategori: "Lulusan Luar Negeri Formasi Cum Laude",

      keterangan:
        "Surat resmi yang menyatakan predikat kelulusan setara Dengan Pujian.",
    },
  ],

  /* ========================================
     DOKUMEN TIDAK RELEVAN
  ======================================== */

  dokumenTidakRelevan: [
    {
      nama: "Surat Keterangan Belum Pernah Menikah",
      alasan:
        "Khusus jabatan Jaksa Ahli Pertama.",
    },
    {
      nama: "Surat Tanda Registrasi (STR)",
      alasan:
        "Khusus jabatan tenaga kesehatan.",
    },
    {
      nama: "Surat Keterangan Disabilitas",
      alasan:
        "Tidak terdapat alokasi formasi disabilitas untuk jabatan Sandiman Ahli Pertama.",
    },
    {
      nama: "Video Aktivitas Disabilitas",
      alasan:
        "Tidak terdapat alokasi formasi disabilitas untuk jabatan Sandiman Ahli Pertama.",
    },
  ],

  /* ========================================
     TOEFL / IELTS / TOEIC
  ======================================== */

  bahasaInggris: {
    wajib: true,

    status: "required",

    tahap: "Wajib saat pendaftaran / Pra-SKD",

    jenisSertifikat:
      "Sertifikat hasil tes kemampuan bahasa Inggris",

    masaPenerbitan:
      "Sertifikat harus masih berlaku. Pengumuman tidak menetapkan batas usia penerbitan dalam jumlah tahun secara khusus.",

    scores: [
      {
        nama: "TOEFL iBT",
        minimum: 45,
      },
      {
        nama: "TOEFL PBT (Prediction)",
        minimum: 450,
      },
      {
        nama: "TOEFL CBT",
        minimum: 131,
      },
      {
        nama: "IELTS",
        minimum: "5.0",
      },
      {
        nama: "TOEIC",
        minimum: 440,
      },
    ],

    catatan:
      "Sertifikat diunggah pada saat pendaftaran melalui SSCASN. Harus diterbitkan lembaga resmi dan ditandatangani pejabat berwenang. TOEFL ITP tidak disebutkan secara eksplisit dalam daftar jenis tes, sehingga penerimaannya perlu dikonfirmasi kepada panitia.",
  },

  /* ========================================
     DOKUMEN PRA-SKB
  ======================================== */

  praSKB: [
    {
      nama: "Pemilihan Titik Lokasi SKB CAT",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Pemilihan titik lokasi SKB CAT dijadwalkan pada 18–20 Maret 2027.",

      url: sscasn,
    },

    {
      nama: "Kartu Peserta SKB",

      wajib: null,
      status: "prepare",

      keterangan:
        "Mengikuti ketentuan pengumuman daftar peserta, waktu, dan tempat SKB.",
    },

    {
      nama: "Identitas Diri",

      wajib: null,
      status: "prepare",

      keterangan:
        "Siapkan identitas asli sesuai tata tertib pelaksanaan SKB.",
    },

    {
      nama: "Dokumen Tes Praktik Kerja",

      wajib: null,
      status: "pending",

      keterangan:
        "Rincian dokumen atau perlengkapan tes praktik menunggu pengumuman lanjutan.",
    },

    {
      nama: "Dokumen Tes Wawancara",

      wajib: null,
      status: "pending",

      keterangan:
        "Rincian persyaratan mengikuti pengumuman pelaksanaan wawancara.",
    },

    {
      nama: "Dokumen Tes Kesehatan",

      wajib: null,
      status: "pending",

      keterangan:
        "Rincian dokumen untuk pemeriksaan kesehatan jasmani, kesehatan jiwa, dan psikotes menunggu ketentuan resmi.",
    },
  ],

  /* ========================================
     DOKUMEN PASCA-SKB
  ======================================== */

  pascaSKB: [
    {
      nama: "Daftar Riwayat Hidup (DRH)",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Pengisian DRH untuk penetapan NIP dijadwalkan pada 3–17 Mei 2027.",

      url: sscasn,
    },

    {
      nama: "Surat Keterangan Catatan Kepolisian (SKCK)",

      wajib: null,
      status: "pending",

      keterangan:
        "Persyaratan umum mencantumkan kewajiban tidak memiliki catatan kriminal berdasarkan keterangan kepolisian. Waktu penyerahan dan ketentuan dokumen menunggu pengumuman pemberkasan.",
    },

    {
      nama: "Surat Keterangan Sehat Jasmani",

      wajib: null,
      status: "pending",

      keterangan:
        "Rincian dokumen pemberkasan menunggu pengumuman resmi.",
    },

    {
      nama: "Surat Keterangan Sehat Rohani",

      wajib: null,
      status: "pending",

      keterangan:
        "Menunggu ketentuan pemberkasan NIP.",
    },

    {
      nama: "Surat Keterangan Bebas Narkoba",

      wajib: null,
      status: "pending",

      keterangan:
        "Referensi persiapan pemberkasan. Ketentuan penerbit dan masa berlaku belum diumumkan.",
    },

    {
      nama: "Surat Pernyataan Pemberkasan",

      wajib: null,
      status: "pending",

      keterangan:
        "Format dan ketentuan mengikuti pengumuman pemberkasan resmi.",
    },

    {
      nama: "Ijazah Asli",

      wajib: null,
      status: "pending",

      keterangan:
        "Disiapkan apabila diminta kembali pada tahap pemberkasan.",
    },

    {
      nama: "Transkrip Nilai Asli",

      wajib: null,
      status: "pending",

      keterangan:
        "Disiapkan apabila diminta kembali pada tahap pemberkasan.",
    },

    {
      nama: "Pasfoto Terbaru",

      wajib: null,
      status: "pending",

      keterangan:
        "Ukuran, format, dan ketentuan lainnya mengikuti pengumuman pemberkasan.",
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

    dasarHukum:
      "Keputusan Menteri PANRB Nomor 674 Tahun 2026",

    maksimalPesertaSKB:
      "Peserta SKB paling banyak 3 kali jumlah kebutuhan jabatan berdasarkan peringkat tertinggi peserta yang memenuhi nilai ambang batas sesuai jenis formasi.",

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

    detailMateri: {
      TWK: [
        "Nasionalisme",
        "Integritas",
        "Bela Negara",
        "Empat Konsensus Kebangsaan",
        "Bahasa Indonesia",
      ],

      TIU: [
        "Silogisme",
        "Penalaran Induktif",
        "Kemampuan Analitis",
        "Berhitung",
        "Deret Angka",
        "Perbandingan Kuantitatif",
        "Soal Cerita",
        "Figural Serial",
        "Analogi",
        "Penalaran Matriks",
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

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Menggunakan NIK yang sama dengan pendaftaran tahun 2024.",
        "Menggunakan jenjang pendidikan yang sama.",
        "Dapat melamar pada jabatan dan instansi yang sama atau berbeda.",
        "Memenuhi nilai ambang batas SKD 2026 sesuai jenis formasi.",
        "Dinyatakan lulus administrasi CPNS 2026.",
        "Peserta yang memilih nilai SKD 2024 tidak dapat mengikuti SKD 2026.",
        "Peserta yang mengikuti SKD 2026 menggunakan nilai SKD tahun 2026.",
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

        menggugurkan: null,

        jadwal: "30 Maret – 6 April 2027",

        deskripsi:
          "Mengukur penguasaan kompetensi teknis sesuai standar kompetensi jabatan yang dilamar.",
      },

      {
        nama: "Tes Praktik Kerja",

        bobot: 40,
        bobotAkhir: 24,

        menggugurkan: null,

        jadwal: "3–12 April 2027",

        deskripsi:
          "Simulasi penanganan insiden keamanan informasi dengan hasil berupa laporan analisis risiko dan rekomendasi pengamanan.",
      },

      {
        nama: "Tes Wawancara",

        bobot: 10,
        bobotAkhir: 6,

        menggugurkan: null,

        jadwal: "3–12 April 2027",

        deskripsi:
          "Menilai integritas, kemampuan akademik, motivasi, komunikasi, kemampuan berpikir, dan kesiapan penugasan.",
      },

      {
        nama: "Tes Kesehatan",

        bobot: null,
        bobotAkhir: null,

        menggugurkan: true,

        sistem: "Memenuhi Syarat / Tidak Memenuhi Syarat",

        jadwal: "3–12 April 2027",

        deskripsi:
          "Meliputi kesehatan jasmani, kesehatan jiwa, dan psikotes. Peserta yang dinyatakan Tidak Memenuhi Syarat akan gugur.",
      },
    ],

    jadwalNonCAT: "3–12 April 2027",

    lokasiNonCAT:
      "Ditentukan Panitia Seleksi Instansi dan diumumkan lebih lanjut.",

    passingGradePsikotes: null,

    /* TES PRAKTIK SANDIMAN */

    praktikKerja: {
      bobot: 40,

      bentuk:
        "Simulasi penanganan insiden keamanan informasi.",

      output: [
        "Laporan analisis risiko keamanan informasi",
        "Rekomendasi tindakan pengamanan",
      ],

      catatan:
        "Bentuk pengujian tercantum dalam Bab VII bagian SKB halaman 17.",
    },

    /* TES KESEHATAN */

    kesehatan: {
      menggugurkan: true,

      sistem: ["MS", "TMS"],

      komponen: [
        {
          nama: "Tes Kesehatan Jasmani",

          pemeriksaan: [
            "Pemeriksaan fisik umum",
            "Tanda-tanda vital",
            "Antropometri",
            "Pemeriksaan hematologi",
            "Pemeriksaan kimia klinik",
            "Pemeriksaan urine",
            "Pemeriksaan serologi",
            "Pemeriksaan radiologi",
            "Elektrokardiografi (EKG)",
            "Pemeriksaan fungsional",
          ],
        },
        {
          nama: "Tes Kesehatan Jiwa",

          pemeriksaan: [
            "Profil kecerdasan",
            "Profil dan karakteristik kepribadian",
            "Aspek klinis dan psikologis",
            "Pemeriksaan kesehatan jiwa lainnya sesuai kebutuhan jabatan",
          ],
        },
        {
          nama: "Psikotes",

          pemeriksaan: [
            "Kompetensi manajerial",
            "Kompetensi sosial kultural",
            "Potensi dan karakteristik kerja",
          ],
        },
      ],
    },

    /* REFERENSI MATERI BELAJAR */

    materiTeknis: [
      "Dasar Keamanan Informasi",
      "Prinsip Confidentiality, Integrity, Availability",
      "Konsep Dasar Kriptografi",
      "Keamanan Jaringan Komputer",
      "Manajemen Risiko Keamanan Informasi",
      "Manajemen Insiden Keamanan Informasi",
      "Kontrol Akses dan Autentikasi",
      "Perlindungan Data",
      "Tata Kelola Keamanan Informasi",
      "Kesadaran Keamanan Siber",
      "Dokumentasi dan Pelaporan Insiden",
      "Sistem Manajemen Keamanan Informasi",
    ],

    materiAkademik: [],

    materiPsikotes: [
      "Kompetensi Manajerial",
      "Kompetensi Sosial Kultural",
      "Potensi dan Karakteristik Kerja",
    ],

    materiWawancara: [
      "Integritas, Etika, dan Independensi",
      "Kemampuan Akademik",
      "Pemecahan Masalah",
      "Pengambilan Keputusan",
      "Motivasi Pelayanan Publik",
      "Pemahaman Tugas Jabatan",
      "Pemahaman Fungsi Kejaksaan",
      "Kemampuan Komunikasi",
      "Profesionalisme",
      "Adaptabilitas",
      "Kerja Sama",
      "Kesiapan Penugasan",
    ],

    catatan:
      "Tes kesehatan bersifat menggugurkan. Psikotes merupakan bagian dari tes kesehatan, bukan komponen nilai SKB terpisah. Materi teknis di atas merupakan referensi belajar umum, bukan kisi-kisi resmi CAT Sandiman 2026.",
  },

  /* ========================================
     TIMELINE
     Bab IX Halaman 20–21
  ======================================== */

  timeline: [
    ["Pengumuman Seleksi", "2026-11-25", "2026-12-09"],

    ["Pendaftaran Seleksi", "2026-11-27", "2026-12-21"],

    ["Seleksi Administrasi", "2026-11-27", "2027-01-04"],

    ["Pengumuman Hasil Seleksi Administrasi", "2027-01-05", "2027-01-08"],

    ["Masa Sanggah Administrasi", "2027-01-09", "2027-01-11"],

    ["Jawab Sanggah Administrasi", "2027-01-09", "2027-01-13"],

    ["Pengumuman Pasca Masa Sanggah", "2027-01-14", "2027-01-16"],

    ["Pemetaan Lokasi SKD", "2027-01-17", "2027-01-22"],

    ["Penjadwalan SKD", "2027-01-23", "2027-01-26"],

    ["Pengumuman Daftar Peserta, Waktu, dan Tempat SKD", "2027-01-27", "2027-02-01"],

    ["Pelaksanaan SKD", "2027-02-02", "2027-02-21"],

    ["Pengolahan Nilai SKD", "2027-02-17", "2027-02-28"],

    ["Pengumuman Hasil SKD", "2027-03-01", "2027-03-07"],

    ["Pemetaan Titik Lokasi SKB CAT", "2027-03-16", "2027-03-17"],

    ["Pemilihan Titik Lokasi SKB CAT oleh Peserta", "2027-03-18", "2027-03-20"],

    ["Penjadwalan SKB CAT", "2027-03-21", "2027-03-23"],

    ["Pengumuman Daftar Peserta, Waktu, dan Tempat SKB CAT", "2027-03-24", "2027-03-29"],

    ["Pelaksanaan SKB CAT", "2027-03-30", "2027-04-06"],

    ["Pelaksanaan SKB Non-CAT", "2027-04-03", "2027-04-12"],

    ["Integrasi Nilai SKD dan SKB", "2027-04-13", "2027-04-17"],

    ["Pengumuman Hasil CPNS", "2027-04-15", "2027-04-20"],

    ["Masa Sanggah Hasil Akhir", "2027-04-21", "2027-04-23"],

    ["Jawab Sanggah Hasil Akhir", "2027-04-21", "2027-04-24"],

    ["Pengolahan Seleksi Hasil Sanggah", "2027-04-25", "2027-04-28"],

    ["Pengumuman Pasca Masa Sanggah", "2027-04-29", "2027-05-02"],

    ["Pengisian DRH NIP CPNS", "2027-05-03", "2027-05-17"],

    ["Usul Penetapan NIP CPNS", "2027-05-08", "2027-05-22"],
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
      title: "Pengumuman Seleksi CPNS Kejaksaan RI 2026",
      type: "Portal Pengumuman",
      url: portal,
    },
    {
      title: "Format Surat Pernyataan Pelamar",
      type: "Portal",
      url: sscasn,
    },
    {
      title: "Format Surat Pernyataan Diri Kejaksaan",
      type: "Portal Dokumen",
      url: biropeg,
    },
    {
      title: "Website Biro Kepegawaian Kejaksaan",
      type: "Portal",
      url: biropeg,
    },
    {
      title: "Portal Resmi Rekrutmen Kejaksaan",
      type: "Portal",
      url: portal,
    },
    {
      title: "Website Resmi Kejaksaan RI",
      type: "Portal",
      url: "https://www.kejaksaan.go.id/",
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: "aduan.casn@kejaksaan.go.id",

    whatsapp: "08111919414",
    telepon: "08111919414",
    sms: "08111919414",

    catatanWhatsapp: "Panggilan suara / Call Only",

    telegram: null,

    jamLayanan: "Senin–Jumat, 09.00–16.00 WIB",

    instagram: "biropegkejaksaan",
    twitter: null,

    pengaduan: "mailto:aduan.casn@kejaksaan.go.id",
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pendaftaran dan seluruh proses seleksi tidak dipungut biaya.",

    "Biaya transportasi dan akomodasi selama seleksi ditanggung oleh pelamar.",

    "Pelamar hanya dapat memilih satu jabatan dalam satu jenis kebutuhan atau formasi.",

    "Berkas lamaran yang dikirim melalui jasa pengiriman atau kurir tidak diproses.",

    "Masa sanggah tidak dapat digunakan untuk memperbaiki, mengganti, atau melengkapi dokumen persyaratan.",

    "Peserta yang tidak hadir atau tidak mengikuti salah satu tahapan seleksi dinyatakan gugur.",

    "Peserta yang dinyatakan Tidak Memenuhi Syarat pada tes kesehatan dinyatakan gugur.",

    "Tidak mengajukan pindah antarsatuan kerja maupun pindah instansi karena alasan pribadi selama minimal 5 tahun sejak diangkat sebagai CPNS.",

    "Peserta yang mengundurkan diri setelah dinyatakan lulus akhir dan/atau memperoleh nomor induk CPNS tidak diperbolehkan melamar ASN selama 2 tahun anggaran pengadaan ASN berikutnya.",

    "Pelamar yang terbukti melakukan atau membantu kecurangan seleksi dinyatakan gugur dan dilarang melamar ASN selama 3 tahun.",

    "Pemberian data atau dokumen yang tidak benar dapat mengakibatkan pembatalan kelulusan atau pengangkatan.",

    "Jadwal dan lokasi seleksi dapat berubah mengikuti ketentuan Panselnas.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "Sandiman Ahli Pertama dapat ditempatkan di Kejaksaan Agung, Kejaksaan Tinggi Tipe A dan B, serta Kejaksaan Negeri Tipe A dan B. Rincian alokasi kuota setiap satuan kerja belum tercantum dalam dokumen pengumuman.",

  catatanPemberkasan:
    "Pengumuman telah mencantumkan jadwal DRH dan usul penetapan NIP. Rincian dokumen pemberkasan pasca-SKB masih menunggu pengumuman resmi. Dokumen berstatus pending merupakan referensi persiapan.",

  catatanKelayakan:
    "S-1 Teknik Informatika secara eksplisit diterima pada jabatan Sandiman Ahli Pertama. Pranata Komputer Terampil hanya menerima jenjang D-III.",
};

export default kejaksaanAgung;
