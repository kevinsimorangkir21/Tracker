
// src/data/instansi/bssn.js

const portal = "https://www.bssn.go.id/cpns-bssn-2026/";
const sscasn = "https://sscasn.bkn.go.id/";
const formatSurat = "https://s.id/FormatCPNSBSSN2026";

const bssn = {
  id: "bssn",
  slug: "bssn",

  nama: "Badan Siber dan Sandi Negara",
  singkatan: "BSSN",
  jenis: "Lembaga Pemerintah Nonkementerian",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: false,
  status: "not-eligible",

  website: "https://www.bssn.go.id",
  rekrutmen: portal,
  logoUrl: null,

  sumber: {
    nomor: "PENG.102/BSSN/SU/KP.02.01/11/2026",
    tanggal: "26 November 2026",
    url: portal,
  },

  /* ========================================
     STATISTIK FORMASI SESUAI
  ======================================== */

  totalKebutuhan: 0,
  totalUmum: 0,
  totalDisabilitas: 0,
  totalPapua: 0,

  totalInstansiKeseluruhan: 200,
  totalJabatanKeseluruhan: 1,

  statistikKeseluruhan: {
    umum: 196,
    disabilitas: 4,
    papua: 0,
    jumlah: 200,
  },

  catatanKuota:
    "BSSN Tahun Anggaran 2026 hanya membuka formasi untuk jenjang SMA/MA/SMK sederajat. Tidak terdapat formasi yang secara eksplisit menerima S-1 Teknik Informatika.",

  posisi: [],

  /* ========================================
     JABATAN REFERENSI
  ======================================== */

  jabatanTerkait: [
    {
      id: "pengadministrasi-perkantoran",

      nama: "Pengadministrasi Perkantoran",

      eligible: false,

      jenjang: "SMA/MA/SMK Sederajat",

      umum: 196,
      disabilitas: 4,
      papua: 0,
      jumlah: 200,
      jumlahKeseluruhan: 200,

      usiaMin: 18,
      usiaMax: 35,

      ipkMin: null,

      penghasilanMin: null,
      penghasilanMax: null,

      pendidikan: [
        "SMA IPA",
        "Madrasah Aliyah IPA",
        "SMK Komputer",
        "SMK Teknik Elektronika Industri",
        "SMK Teknik Elektronika Komunikasi",
        "SMK Elektronika",
        "SMK Elektro",
        "SMK Informatika Jurusan Komputer Teknik Jaringan",
        "SMK Rekayasa Perangkat Lunak",
        "SMK Audio Video",
        "SMK Teknik Audio Video",
        "SMK Teknik Informatika",
        "SMK Teknik Informasi dan Komunikasi",
      ],

      catatanPendidikan:
        "SMA/MA jurusan IPA untuk lulusan yang tidak menggunakan Kurikulum Merdeka. SMA/MA semua jurusan untuk lulusan yang menggunakan Kurikulum Merdeka.",

      lokasi: [
        {
          nama: "Badan Siber dan Sandi Negara",

          wilayah:
            "Jakarta, Depok, Bogor, Yogyakarta, dan Batam",

          umum: 196,
          disabilitas: 4,
          papua: 0,
          jumlah: 200,

          rincianTersedia: false,
        },
      ],

      catatan:
        "Seluruh kuota merupakan alokasi bersama untuk lima lokasi penempatan. Rincian kuota setiap kota tidak tercantum.",
    },
  ],

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia yang bertakwa kepada Tuhan Yang Maha Esa, setia kepada Pancasila, UUD 1945, dan NKRI.",

    "Berusia minimal 18 tahun dan maksimal 35 tahun 0 bulan 0 hari saat menyelesaikan pendaftaran online.",

    "Tidak pernah dipidana dengan pidana penjara 2 tahun atau lebih berdasarkan putusan pengadilan berkekuatan hukum tetap.",

    "Tidak pernah diberhentikan dengan hormat tidak atas permintaan sendiri atau tidak dengan hormat sebagai PNS, PPPK, TNI, POLRI, maupun pegawai swasta.",

    "Tidak berkedudukan sebagai CPNS, PNS, anggota TNI, atau POLRI.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Memiliki ijazah sesuai kualifikasi pendidikan jabatan yang dilamar.",

    "Nilai rapor Matematika dan Bahasa Inggris pada aspek teori atau pengetahuan masing-masing minimal 80 dari skala 100 pada semester I sampai VI.",

    "Tidak buta warna, baik parsial maupun total.",

    "Sehat jasmani dan rohani sesuai persyaratan jabatan.",

    "Tidak mengonsumsi atau menggunakan narkotika, psikotropika, prekursor, maupun zat adiktif lainnya.",

    "Bersedia ditempatkan di seluruh unit organisasi BSSN, di wilayah Indonesia atau negara lain yang ditentukan.",

    "Bersedia ditempatkan pada unit kerja dengan pola penugasan piket 24/7, termasuk hari libur dan hari besar.",

    "Bersedia mengabdi dan tidak mengajukan pindah karena alasan pribadi selama minimal 5 tahun sejak diangkat menjadi PNS.",

    "Seluruh dokumen dan data yang disampaikan harus benar dan bukan dokumen palsu.",

    "Wajib memiliki ijazah asli saat mendaftar. Surat Keterangan Lulus dan ijazah sementara tidak berlaku.",
  ],

  /* ========================================
     PERSYARATAN AKADEMIK
  ======================================== */

  akademik: {
    jenjang: "SMA/MA/SMK",

    ipkMin: null,

    matematika: {
      minimum: 80,
      skala: 100,
      semester: [1, 2, 3, 4, 5, 6],
    },

    bahasaInggris: {
      minimum: 80,
      skala: 100,
      semester: [1, 2, 3, 4, 5, 6],
    },

    catatan:
      "Nilai minimum berlaku untuk masing-masing mata pelajaran pada setiap semester I sampai VI, bukan sekadar nilai rata-rata keseluruhan.",
  },

  /* ========================================
     DOKUMEN PRA-SKD
  ======================================== */

  praSKD: [
    {
      nama: "KTP Elektronik atau Surat Keterangan Pengganti",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Scan berwarna e-KTP asli, surat pengganti KTP, atau surat keterangan perekaman data kependudukan yang masih berlaku dari Dukcapil.",
    },

    {
      nama: "Surat Lamaran",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Ditujukan kepada Kepala BSSN di Jakarta, diketik menggunakan komputer, ditandatangani dengan bolpoin hitam, dan dibubuhi e-meterai Rp10.000. Scan dokumen asli berwarna.",

      url: formatSurat,
      kodeAkses: "CPNSBSSN2026",
    },

    {
      nama: "Surat Pernyataan",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Diketik menggunakan komputer, ditandatangani dengan bolpoin hitam, dan dibubuhi e-meterai Rp10.000 sesuai format BSSN.",

      url: formatSurat,
      kodeAkses: "CPNSBSSN2026",
    },

    {
      nama: "Ijazah Asli",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Scan ijazah asli sesuai kualifikasi pendidikan. Surat Keterangan Lulus atau ijazah sementara tidak diterima.",
    },

    {
      nama: "Rapor Asli Semester I–VI",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Digabungkan dalam satu PDF, mencakup identitas lengkap siswa serta nilai Matematika dan Bahasa Inggris pada semester I sampai VI. Masing-masing nilai minimal 80 dari skala 100.",
    },

    {
      nama: "Pasfoto Terbaru",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Pasfoto ukuran 4 x 6, berlatar belakang merah, diambil dalam 3 bulan terakhir.",
    },

    {
      nama: "Surat Keterangan Tidak Buta Warna",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Surat keterangan yang membuktikan pelamar tidak buta warna parsial maupun total. Ketentuan penerbit tidak dirinci dalam pengumuman.",
    },

    {
      nama: "Swafoto SSCASN",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Swafoto close-up wajah dalam format JPG/JPEG dengan ukuran maksimal 200 KB.",
    },

    {
      nama: "Kartu Informasi Akun SSCASN",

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
        "Dicetak setelah menyelesaikan seluruh proses pendaftaran.",
    },

    {
      nama: "Kartu Tanda Peserta Ujian (KTPU)",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Dicetak melalui SSCASN setelah dinyatakan lulus seleksi administrasi menggunakan kertas HVS ukuran A4.",

      url: sscasn,
    },

    {
      nama: "Identitas Diri untuk SKD",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Membawa kartu peserta ujian dan e-KTP atau surat keterangan perekaman kependudukan atau Kartu Keluarga sesuai ketentuan pengumuman.",
    },
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Surat Konversi Nilai Rapor",

      kategori: "Rapor Menggunakan Skala Huruf",

      keterangan:
        "Surat konversi nilai ke skala 0–100 yang telah dilegalisasi dan ditandatangani Kepala Sekolah. Digabungkan bersama dokumen rapor.",
    },

    {
      nama: "Transkripsi Nilai Rapor",

      kategori: "Rapor Berbahasa Asing",

      keterangan:
        "Transkripsi nilai rapor dalam Bahasa Indonesia bagi sekolah yang menggunakan bahasa selain Bahasa Indonesia.",
    },

    {
      nama: "Surat Keterangan Disabilitas",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Diterbitkan oleh dokter Rumah Sakit Pemerintah atau Puskesmas yang menerangkan jenis dan derajat kedisabilitasan.",
    },

    {
      nama: "Video Aktivitas Sehari-hari",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video singkat aktivitas sehari-hari sesuai jabatan yang dilamar. Tautan penyimpanan video harus dapat diakses oleh panitia seleksi.",
    },
  ],

  /* ========================================
     KETENTUAN UNGGAH DOKUMEN
  ======================================== */

  ketentuanUnggah: [
    "Dokumen merupakan hasil scan berkas asli berwarna, bukan fotokopi.",

    "Dokumen persyaratan diunggah dalam format PDF sesuai jenis formasi dan ketentuan kolom unggahan.",

    "File harus dapat dibuka, tidak rusak, terbaca, dan jelas.",

    "Surat lamaran dan surat pernyataan menggunakan e-meterai Rp10.000.",

    "Dokumen tidak lengkap atau tidak sesuai persyaratan dapat menggugurkan pelamar.",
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
        "Pemilihan titik lokasi SKB CAT oleh peserta dijadwalkan pada 18–20 Maret 2027.",

      url: sscasn,
    },

    {
      nama: "Kartu Peserta SKB",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Kartu peserta ujian wajib ditunjukkan ketika mengikuti tahapan seleksi. Ketentuan teknis pemanggilan SKB akan diumumkan lebih lanjut.",
    },

    {
      nama: "Identitas Diri",

      wajib: true,
      status: "confirmed",

      keterangan:
        "e-KTP atau surat keterangan perekaman kependudukan atau Kartu Keluarga sesuai ketentuan pelaksanaan seleksi.",
    },

    {
      nama: "Dokumen Seleksi Potensi",

      wajib: null,
      status: "pending",

      keterangan:
        "Rincian dokumen mengikuti pengumuman lanjutan pelaksanaan SKB.",
    },

    {
      nama: "Dokumen Seleksi Kesehatan",

      wajib: null,
      status: "pending",

      keterangan:
        "Seleksi kesehatan bersifat menggugurkan. Rincian dokumen dan pemeriksaan belum dicantumkan dalam pengumuman awal.",
    },

    {
      nama: "Dokumen Penelitian Personel (Litpers)",

      wajib: null,
      status: "pending",

      keterangan:
        "Seleksi berupa penelusuran rekam jejak dan bersifat menggugurkan. Dokumen pendukung menunggu ketentuan resmi.",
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
      "TOEFL dan IELTS tidak tercantum sebagai persyaratan. BSSN mensyaratkan nilai rapor Bahasa Inggris minimal 80 pada masing-masing semester I sampai VI untuk formasi yang dibuka.",
  },

  /* ========================================
     DOKUMEN PASCA-SKB
  ======================================== */

  pascaSKB: [
    {
      nama: "Surat Keterangan Catatan Kepolisian (SKCK)",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Wajib dipenuhi pada saat dinyatakan lulus dalam Pengumuman Kelulusan Akhir Seleksi Pengadaan CPNS.",
    },

    {
      nama: "Daftar Riwayat Hidup (DRH)",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Pengisian DRH untuk penetapan NIP dijadwalkan pada 3–17 Mei 2027.",

      url: sscasn,
    },

    {
      nama: "Kelengkapan Berkas Penetapan NIP",

      wajib: true,
      status: "confirmed",

      keterangan:
        "Wajib disampaikan sebelum batas waktu yang ditentukan. Keterlambatan atau tidak menyerahkan kelengkapan berkas dapat membatalkan kelulusan.",
    },

    {
      nama: "Surat Keterangan Sehat Jasmani",

      wajib: null,
      status: "pending",

      keterangan:
        "Referensi persiapan pemberkasan. Rincian persyaratan menunggu pengumuman resmi.",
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
        "Menunggu pengumuman resmi mengenai dokumen pemberkasan.",
    },

    {
      nama: "Surat Pernyataan Pemberkasan",

      wajib: null,
      status: "pending",

      keterangan:
        "Format dan ketentuan mengikuti pengumuman pemberkasan resmi BSSN.",
    },

    {
      nama: "Ijazah Asli",

      wajib: null,
      status: "pending",

      keterangan:
        "Siapkan apabila diminta kembali pada tahap pemberkasan NIP.",
    },

    {
      nama: "Pasfoto Terbaru",

      wajib: null,
      status: "pending",

      keterangan:
        "Ketentuan ukuran, format, dan warna latar belakang mengikuti pengumuman lanjutan.",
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
      "Paling banyak 3 kali jumlah kebutuhan masing-masing jabatan berdasarkan peringkat tertinggi peserta yang memenuhi nilai ambang batas SKD.",

    passingGrade: null,

    catatanPassingGrade:
      "Pengumuman BSSN merujuk pada Keputusan Menteri PANRB Nomor 674 Tahun 2026 tanpa mencantumkan angka nilai ambang batas secara langsung.",

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
    ],

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Pelamar dapat menggunakan nilai SKD yang diperoleh pada seleksi CPNS Tahun Anggaran 2024.",

        "Penggunaan nilai mengikuti ketentuan Keputusan Menteri PANRB Nomor 674 Tahun 2026.",
      ],
    },
  },

  /* ========================================
     LOKASI UJIAN CAT
  ======================================== */

  lokasiUjianCAT: [
    "Kantor Regional I BKN Yogyakarta",
    "Kantor Regional II BKN Surabaya",
    "Kantor Regional III BKN Bandung",
    "Kantor Regional IV BKN Makassar",
    "Kantor Regional V BKN Jakarta",
    "Kantor Regional VI BKN Medan",
    "Kantor Regional VII BKN Palembang",
    "Kantor Regional VIII BKN Banjarmasin",
    "Kantor Regional IX BKN Jayapura",
    "Kantor Regional X BKN Denpasar",
    "Kantor Regional XI BKN Manado",
    "Kantor Regional XII BKN Pekanbaru",
    "Kantor Regional XIII BKN Aceh",
    "Kantor Regional XIV BKN Manokwari",
  ],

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

        menggugurkan: null,

        jadwal: "30 Maret – 6 April 2027",
      },

      {
        nama: "Seleksi Potensi",

        bobot: 50,
        bobotAkhir: 30,

        menggugurkan: null,

        jadwal: "3–12 April 2027",
      },

      {
        nama: "Seleksi Kesehatan",

        bobot: null,
        bobotAkhir: null,

        menggugurkan: true,

        sistem: "Sistem Gugur",

        jadwal: "3–12 April 2027",
      },

      {
        nama: "Penelitian Personel (Litpers)",

        bobot: null,
        bobotAkhir: null,

        menggugurkan: true,

        sistem: "Sistem Gugur",

        jadwal: "3–12 April 2027",
      },
    ],

    jadwalNonCAT: "3–12 April 2027",

    lokasiNonCAT: [
      "Kantor BSSN Jakarta",
      "Kantor BSSN Depok",
      "Kantor BSSN Bogor",
    ],

    passingGradePsikotes: null,

    materiTeknis: [],
    materiAkademik: [],
    materiPsikotes: [],
    materiWawancara: [],

    catatan:
      "SKB CAT dan Seleksi Potensi masing-masing memiliki bobot 50% dari nilai SKB. Seleksi Kesehatan dan Penelitian Personel menggunakan sistem gugur. Lokasi dan jadwal teknis akan diumumkan lebih lanjut.",
  },

  /* ========================================
     TIMELINE BSSN
     Lampiran II Halaman 14
  ======================================== */

  timeline: [
    {
      title: "Pengumuman Seleksi",
      start: "2026-11-25",
      end: "2026-12-09",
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
      title: "Pengumuman Pasca Masa Sanggah",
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
      title: "Pengumuman Daftar Peserta, Waktu dan Tempat SKD",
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
      title: "Pengumuman Daftar Peserta, Waktu dan Tempat SKB CAT",
      start: "2027-03-24",
      end: "2027-03-29",
    },
    {
      title: "Pelaksanaan SKB CPNS",
      start: "2027-03-30",
      end: "2027-04-06",
    },
    {
      title: "Pelaksanaan SKB CPNS Non-CAT",
      start: "2027-04-03",
      end: "2027-04-12",
    },
    {
      title: "Integrasi Nilai SKD dan SKB CPNS",
      start: "2027-04-13",
      end: "2027-04-17",
    },
    {
      title: "Pengumuman Hasil CPNS",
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
      title: "Pengumuman Pasca Masa Sanggah",
      start: "2027-04-29",
      end: "2027-05-02",
    },
    {
      title: "Pengisian DRH NIP CPNS",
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
      title: "Pengumuman dan Informasi CPNS BSSN 2026",

      type: "Portal",

      url: portal,
    },

    {
      title: "Format Surat Lamaran dan Surat Pernyataan",

      type: "Dokumen Eksternal",

      url: formatSurat,

      kodeAkses: "CPNSBSSN2026",
    },

    {
      title: "Portal Pendaftaran SSCASN",

      type: "Portal",

      url: sscasn,
    },

    {
      title: "Website Resmi BSSN",

      type: "Portal",

      url: "https://www.bssn.go.id",
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: "cpns@bssn.go.id",

    whatsapp: "+62 823-1627-3795",

    catatanWhatsapp: "Text Only",

    telepon: null,
    telegram: null,
    jamLayanan: null,

    instagram: "bssn_ri",
    twitter: "bssn_ri",

    pengaduan: null,
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Seluruh proses seleksi CPNS BSSN tidak dipungut biaya.",

    "Pelamar hanya dapat mendaftar pada satu instansi, satu jenis pengadaan ASN, dan satu formasi jabatan.",

    "Pelamar yang tidak hadir, terlambat, atau tidak mengikuti tahapan seleksi dinyatakan gugur.",

    "Pelamar wajib menunjukkan kartu peserta ujian dan identitas sesuai ketentuan panitia.",

    "Pelamar wajib bersedia ditempatkan pada seluruh unit organisasi BSSN sesuai kebutuhan organisasi.",

    "Pelamar wajib bersedia menjalankan pola penugasan piket 24/7 apabila diperlukan.",

    "Tidak mengajukan pindah dengan alasan pribadi selama minimal 5 tahun sejak diangkat menjadi PNS.",

    "Seleksi Kesehatan dan Penelitian Personel menggunakan sistem gugur.",

    "Peserta yang dinyatakan lulus tetapi mengundurkan diri wajib membuat surat pernyataan pengunduran diri dengan e-meterai Rp10.000.",

    "Peserta yang mengundurkan diri setelah memperoleh persetujuan NIP tidak dapat mendaftar pada penerimaan ASN periode berikutnya.",

    "Peserta yang tidak melengkapi berkas penetapan NIP dalam batas waktu dapat dibatalkan kelulusannya.",

    "Keterangan atau dokumen yang tidak benar dapat menyebabkan pembatalan kelulusan.",

    "Jadwal seleksi bersifat tentatif dan dapat berubah sewaktu-waktu.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "Formasi Pengadministrasi Perkantoran memiliki lokasi penempatan Jakarta, Depok, Bogor, Yogyakarta, dan Batam. Kuota setiap kota tidak dirinci. Tidak terdapat lokasi formasi dengan kualifikasi S-1 Teknik Informatika.",

  catatanPemberkasan:
    "SKCK secara eksplisit diwajibkan setelah kelulusan akhir. Rincian dokumen pemberkasan lainnya menunggu pengumuman resmi BSSN.",

  catatanKelayakan:
    "BSSN membuka formasi jenjang SMA/MA/SMK sederajat, bukan S-1. SMK Teknik Informatika tidak sama dengan S-1 Teknik Informatika. Formasi ini tidak dihitung dalam total kebutuhan CASN Tracker khusus S-1 Teknik Informatika.",
};

export default bssn;
