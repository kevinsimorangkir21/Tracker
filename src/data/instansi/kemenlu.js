
// src/data/instansi/kemenlu.js

const portal = "https://e-casn.kemlu.go.id/";
const sscasn = "https://sscasn.bkn.go.id/";
const website = "https://kemlu.go.id/";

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
    "Referensi persiapan; rincian dokumen dan masa berlaku menunggu pengumuman pemberkasan resmi.",
    "pending",
    null
  );

/* ========================================
   KUALIFIKASI PENDIDIKAN
======================================== */

const pendidikan = [
  "S-1 Ilmu Komputer",
  "S-1 Teknik Komputer",
  "S-1 Teknik Informatika",
  "S-1 Sistem Informasi",
  "S-1 Rekayasa Perangkat Lunak",
  "S-1 Ilmu Statistik",
  "S-1 Matematika",
];

/* ========================================
   SERTIFIKAT BAHASA INGGRIS
======================================== */

const scores = [
  {
    nama: "TOEFL PBT",
    minimum: 475,
  },
  {
    nama: "TOEFL Prediction",
    minimum: 475,
  },
  {
    nama: "TOEFL ITP",
    minimum: 475,
  },
  {
    nama: "EPT",
    minimum: 475,
  },
  {
    nama: "TOEFL iBT",
    minimum: 53,
  },
  {
    nama: "TOEFL CBT",
    minimum: 153,
  },
  {
    nama: "TOEIC",
    minimum: 510,
  },
  {
    nama: "IELTS",
    minimum: 4.5,
  },
];

/* ========================================
   ESTIMASI PENGHASILAN
   Lampiran I Halaman 23
======================================== */

const penghasilan = {
  golongan: "III/a",

  gajiPokokPNS: 2785700,

  persenGajiPokokCPNS: 80,

  gajiPokokCPNSTertulis: 2206960,

  gajiPokokCPNSHasilHitung: 2228560,

  tunjanganJabatan: 540000,

  tunjanganKinerjaPNS: 4595150,

  persenTunjanganKinerjaCPNS: 80,

  tunjanganKinerjaCPNS: 3676120,

  subtotalTertulis: 6423080,

  subtotalHasilHitung: 6444680,

  penerimaanLain: [
    "Tunjangan suami/istri sebesar 10% dari gaji pokok apabila memenuhi syarat.",

    "Tunjangan anak sebesar 2% dari gaji pokok per anak, maksimal dua anak berusia paling tinggi 21 tahun sesuai ketentuan.",

    "Uang makan Rp37.000 per hari kerja.",

    "Tunjangan beras 10 kg per jiwa atau Rp72.420 per jiwa per bulan.",

    "Uang lembur Rp30.000 per jam.",

    "Uang makan lembur Rp37.000 per hari sesuai ketentuan.",
  ],

  catatan:
    "Halaman 23 mencantumkan gaji CPNS Rp2.206.960 sebagai 80% dari Rp2.785.700, sedangkan hasil perkaliannya adalah Rp2.228.560. Kedua angka dipertahankan untuk transparansi dan perlu dikonfirmasi kepada Kemenlu. Subtotal belum mencakup penerimaan lain maupun potongan, sehingga bukan take-home pay.",
};

/* ========================================
   JABATAN
======================================== */

const posisi = [
  {
    id: "pranata-informasi-diplomatik-ahli-pertama",

    kode: null,

    nama: "Pranata Informasi Diplomatik Ahli Pertama",

    eligible: true,

    noLampiran: "3.1",

    halamanPDF: 5,

    golongan: "III/a",

    deskripsi:
      "Melaksanakan pengelolaan informasi diplomatik, pengolahan data digital diplomatik, serta pengembangan pengelolaan informasi diplomatik di Kementerian Luar Negeri dan Perwakilan Republik Indonesia untuk mendukung kegiatan diplomatik dan konsuler.",

    pendidikan,

    jumlah: 40,

    umum: 40,

    cumLaude: 0,

    disabilitas: 0,

    papua: 0,

    ipkMin: 2.8,

    usiaMin: 18,

    usiaMax: 35,

    penghasilanMin: null,

    penghasilanMax: null,

    estimasiPenghasilan: penghasilan,

    penugasanLuarNegeri: true,

    lokasi: [
      {
        id: "kemenlu-setjen-3-1",

        nama:
          "Kementerian Luar Negeri | Sekretariat Jenderal",

        wilayah:
          "Kota/provinsi tidak dirinci",

        pendidikan,

        umum: 40,

        cumLaude: 0,

        disabilitas: 0,

        papua: 0,

        jumlah: 40,

        noLampiran: "3.1",

        halamanPDF: 5,

        rincianTersedia: true,
      },
    ],

    catatan:
      "Pranata Informasi Diplomatik dapat ditugaskan secara reguler pada Perwakilan Republik Indonesia di luar negeri.",
  },
];

/* ========================================
   QUOTA HELPER
======================================== */

const sumQuota = (field) =>
  posisi.reduce(
    (sum, item) => sum + (item[field] ?? 0),
    0
  );

/* ========================================
   MAIN DATA
======================================== */

const kemenlu = {
  id: "kemenlu",

  slug: "kemenlu",

  nama: "Kementerian Luar Negeri Republik Indonesia",

  singkatan: "Kemenlu",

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
    nomor: "PENGUMUMAN/00006/KP/11/2026/03",

    tanggal: "28 November 2026",

    url: portal,

    catatan:
      "Pengumuman Seleksi Pengadaan CPNS Kementerian Luar Negeri Tahun Anggaran 2026 sebanyak 26 halaman. URL langsung PDF belum terverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: sumQuota("jumlah"),

  totalUmum: sumQuota("umum"),

  totalCumLaude: sumQuota("cumLaude"),

  totalDisabilitas: sumQuota("disabilitas"),

  totalPapua: sumQuota("papua"),

  totalInstansiKeseluruhan: 285,

  totalJabatanKeseluruhan: 14,

  statistikKeseluruhan: {
    umum: 273,

    disabilitas: 6,

    papua: 6,

    cumLaude: 0,

    jumlah: 285,
  },

  catatanKuota:
    "Sebanyak 40 kebutuhan umum Pranata Informasi Diplomatik Ahli Pertama berlaku bersama untuk tujuh kualifikasi pendidikan yang diterima, bukan eksklusif S-1 Teknik Informatika. Penyandang disabilitas dapat melamar kebutuhan umum apabila memenuhi ketentuan Bab III.",

  posisi,

  /* ========================================
     UNIT KERJA
  ======================================== */

  unitKerja: [
    "Sekretariat Jenderal",

    "Direktorat Jenderal Asia Pasifik dan Afrika",

    "Direktorat Jenderal Amerika dan Eropa",

    "Direktorat Jenderal Kerja Sama ASEAN",

    "Direktorat Jenderal Kerja Sama Multilateral",

    "Direktorat Jenderal Hukum dan Perjanjian Internasional",

    "Direktorat Jenderal Hubungan Ekonomi dan Kerja Sama Pembangunan",

    "Direktorat Jenderal Informasi dan Diplomasi Publik",

    "Direktorat Jenderal Protokol dan Konsuler",

    "Inspektorat Jenderal",

    "Badan Strategi Kebijakan Luar Negeri",
  ],

  catatanLokasi:
    "Bab II baris 3.1 mengalokasikan seluruh 40 kebutuhan Pranata Informasi Diplomatik Ahli Pertama pada Sekretariat Jenderal. Penempatan akhir ditetapkan oleh panitia sesuai kebutuhan organisasi. Penugasan reguler ke Perwakilan Republik Indonesia di luar negeri dimungkinkan berdasarkan Lampiran I halaman 20–21. Daftar unit kerja keseluruhan instansi bukan rincian pembagian kuota jabatan ini.",

  /* ========================================
     PERSYARATAN UMUM
  ======================================== */

  persyaratan: [
    "Warga Negara Indonesia yang bertakwa kepada Tuhan Yang Maha Esa serta setia kepada Pancasila, UUD 1945, dan NKRI.",

    "Berusia minimal 18 tahun dan maksimal 35 tahun pada saat melamar.",

    "Tidak pernah dijatuhi pidana penjara dua tahun atau lebih berdasarkan putusan pengadilan yang berkekuatan hukum tetap.",

    "Tidak berkedudukan sebagai CPNS, PNS, prajurit TNI, atau anggota Polri pada saat melamar.",

    "Tidak memiliki riwayat pemberhentian sebagaimana dilarang dalam Bab IV angka 5 pengumuman.",

    "Tidak menjadi anggota atau pengurus partai politik maupun terlibat politik praktis.",

    "Memiliki ijazah sesuai kualifikasi pendidikan yang dipersyaratkan pada jabatan yang dilamar.",

    "Memiliki Indeks Prestasi Kumulatif (IPK) minimal 2,80 dari skala 4,00.",

    "Perguruan tinggi dan/atau program studi dalam negeri terakreditasi BAN-PT atau Lembaga Akreditasi Mandiri pada saat kelulusan.",

    "Lulusan perguruan tinggi luar negeri wajib memiliki dokumen kesetaraan pendidikan yang diakui kementerian berwenang.",

    "Sehat jasmani dan rohani sesuai persyaratan jabatan yang dilamar.",

    "Tidak pernah melakukan atau terlibat tindakan pelanggaran seleksi dalam tiga tahun terakhir.",

    "Tidak sedang mengikuti seleksi pengadaan Aparatur Sipil Negara lainnya.",

    "Tidak sedang dalam proses pengusulan nomor induk pegawai setelah dinyatakan lulus seleksi ASN.",

    "Tidak berafiliasi dengan ideologi yang bertentangan dengan Pancasila.",

    "Tidak berafiliasi atau mendukung organisasi terlarang maupun organisasi yang telah dicabut status badan hukumnya.",

    "Tidak memiliki ketergantungan terhadap narkotika dan obat-obatan terlarang.",

    "Bersedia ditempatkan dan ditugaskan pada seluruh unit organisasi Kementerian Luar Negeri serta Perwakilan Republik Indonesia di dalam maupun luar negeri.",

    "Bersedia ditugaskan di wilayah yang memiliki tingkat risiko politik, ekonomi, sosial, dan keamanan tertentu sesuai ketentuan instansi.",

    "Bersedia mengabdi dan tidak mengajukan pindah instansi karena alasan pribadi selama minimal lima tahun sejak diangkat sebagai CPNS.",

    "Memiliki integritas dan dapat menjaga kerahasiaan informasi serta menyampaikan dokumen dan data yang benar.",

    "Memiliki sertifikat kemampuan bahasa Inggris yang masih berlaku sesuai nilai minimum yang dipersyaratkan.",
  ],

  /* ========================================
     PERSYARATAN AKADEMIK
  ======================================== */

  akademik: {
    umum: {
      ipkMin: 2.8,

      skalaIPK: 4.0,

      akreditasi:
        "Terakreditasi BAN-PT atau LAM pada saat kelulusan.",
    },

    catatan:
      "Pranata Informasi Diplomatik Ahli Pertama hanya memiliki alokasi kebutuhan umum.",
  },

  /* ========================================
     ESTIMASI PENGHASILAN
  ======================================== */

  estimasiPenghasilan: penghasilan,

  /* ========================================
     DOKUMEN PRA-SKD
     Bab VII Halaman 12–14
  ======================================== */

  praSKD: [
    doc(
      "NIK dan Nomor Kartu Keluarga",

      "Digunakan untuk pendaftaran akun SSCASN. Siapkan KTP atau KK sesuai ketentuan registrasi.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Surat Lamaran dan Pernyataan",

      "Menggunakan format SSCASN, ditandatangani, serta dibubuhi meterai tempel atau elektronik Rp10.000. Unggah hasil pindai dokumen asli berwarna.",

      "confirmed",
      true,
      sscasn
    ),

    doc(
      "Transkrip Nilai Asli",

      "Scan seluruh halaman transkrip asli secara lengkap dan berwarna, bukan hasil fotokopi atau legalisasi. IPK minimal 2,80."
    ),

    doc(
      "Bukti Akreditasi",

      "Lulusan perguruan tinggi dalam negeri mengunggah bukti atau tangkapan layar informasi akreditasi perguruan tinggi dan/atau program studi pada saat kelulusan dari PDDikti atau BAN-PT."
    ),

    doc(
      "Daftar Riwayat Hidup (DRH) Format Kemenlu",

      "Unduh format terbaru dari e-CASN Kemenlu, isi menggunakan komputer, tandatangani, kemudian scan dokumen asli. DRH ini wajib saat pendaftaran dan berbeda dengan DRH penetapan NIP.",

      "confirmed",
      true,
      portal
    ),

    doc(
      "Sertifikat Kemampuan Bahasa Inggris",

      "Scan sertifikat asli yang masih berlaku. TOEFL PBT, Prediction, ITP atau EPT minimal 475; TOEFL iBT minimal 53; TOEFL CBT minimal 153; TOEIC minimal 510; atau IELTS minimal 4,5."
    ),

    doc(
      "Ijazah Asli",

      "Wajib memiliki ijazah sesuai kualifikasi pendidikan. Unggahan ijazah tidak disebutkan secara tersendiri dalam daftar berkas Bab VII angka 4. Ikuti kolom unggahan SSCASN dan konfirmasi kepada panitia apabila diperlukan.",

      "prepare",
      null
    ),

    doc(
      "Pasfoto dan Swafoto",

      "Ikuti ketentuan registrasi SSCASN. Format tidak dirinci dalam daftar unggahan Bab VII angka 4.",

      "prepare",
      null
    ),

    doc(
      "Kartu Pendaftaran SSCASN",

      "Siapkan sebagai bukti penyelesaian proses pendaftaran sesuai petunjuk SSCASN.",

      "prepare",
      null
    ),

    doc(
      "Kartu Peserta SKD",

      "Siapkan setelah lulus seleksi administrasi sesuai pengumuman daftar peserta, waktu, dan tempat pelaksanaan SKD.",

      "prepare",
      null
    ),

    doc(
      "Identitas Diri untuk SKD",

      "Siapkan dokumen identitas asli sesuai tata tertib pelaksanaan SKD.",

      "prepare",
      null
    ),
  ],

  /* ========================================
     DOKUMEN TAMBAHAN
  ======================================== */

  dokumenTambahan: [
    {
      nama: "Dokumen Penyetaraan Ijazah",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Dokumen kesetaraan ijazah dari kementerian yang menyelenggarakan urusan pendidikan tinggi atau kementerian berwenang sesuai pengumuman.",
    },

    {
      nama: "Dokumen Konversi IPK",

      kategori: "Lulusan Perguruan Tinggi Luar Negeri",

      keterangan:
        "Unggah hasil pindai transkrip nilai asli dan dokumen hasil konversi IPK yang diterbitkan kementerian berwenang.",
    },

    {
      nama: "Surat Keterangan Dokter",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Surat dari dokter Rumah Sakit Pemerintah atau Puskesmas yang menerangkan jenis dan derajat kedisabilitasan. Berlaku juga bagi penyandang disabilitas yang melamar kebutuhan umum sesuai Bab III.",
    },

    {
      nama: "Video Aktivitas Sehari-hari",

      kategori: "Penyandang Disabilitas",

      keterangan:
        "Video singkat yang menunjukkan aktivitas sehari-hari sesuai jabatan yang dilamar. Bab VII menetapkan durasi 1–3 menit bagi pelamar kebutuhan khusus disabilitas.",
    },
  ],

  /* ========================================
     DOKUMEN TIDAK RELEVAN
  ======================================== */

  dokumenTidakRelevan: [
    {
      nama: "Surat Tanda Registrasi (STR)",

      alasan:
        "Khusus pelamar jabatan tenaga kesehatan.",
    },

    {
      nama: "Akta Kelahiran dan Surat Keterangan Keturunan Papua",

      alasan:
        "Tidak terdapat alokasi kebutuhan khusus Papua pada Pranata Informasi Diplomatik Ahli Pertama.",
    },

    {
      nama: "Sertifikat Bahasa Asing Selain Bahasa Inggris",

      alasan:
        "Persyaratan khusus bahasa asing lainnya berlaku pada kualifikasi pendidikan tertentu untuk Diplomat Ahli Pertama.",
    },
  ],

  /* ========================================
     KETENTUAN UNGGAH
  ======================================== */

  ketentuanUnggah: [
    "Dokumen merupakan hasil scan dokumen asli sesuai warna dokumen.",

    "Dokumen tidak boleh terpotong dan seluruh halaman wajib lengkap.",

    "Dokumen tidak boleh dikunci atau dilindungi password.",

    "Dokumen harus dapat dibuka dan tidak rusak.",

    "Dokumen harus dapat dibaca dengan jelas oleh panitia seleksi.",

    "Pelamar tidak diminta mengunggah dokumen tambahan di luar ketentuan Bab VII angka 4.",

    "Dokumen yang tidak sesuai persyaratan dapat menyebabkan tidak lulus seleksi administrasi.",
  ],

  catatanDokumen:
    "Dokumen DRH format Kemenlu dan sertifikat kemampuan bahasa Inggris wajib diunggah saat pendaftaran. Jangan menunggu kelulusan SKD untuk mempersiapkan sertifikat bahasa Inggris.",

  /* ========================================
     TOEFL / IELTS / TOEIC
  ======================================== */

  bahasaInggris: {
    wajib: true,

    status: "required",

    tahap: "Saat pendaftaran / Pra-SKD",

    jenisSertifikat:
      "Sertifikat kemampuan bahasa Inggris",

    masaPenerbitan:
      "Sertifikat harus masih berlaku. Pengumuman tidak menyebutkan batas usia penerbitan dalam jumlah tahun tertentu.",

    scores,

    catatan:
      "Bab V.2.c dan VII.4.e mewajibkan unggahan sertifikat asli saat pendaftaran. TOEFL Prediction dan TOEFL ITP disebut secara eksplisit. Kemampuan bahasa Inggris juga memiliki bobot sebesar 40% dari SKB. Standar penilaian mengikuti halaman 16 dan tabel kesetaraan pada Lampiran II halaman 26.",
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
      "Kartu Peserta SKB",

      "Siapkan sesuai pengumuman daftar peserta, waktu, dan tempat pelaksanaan SKB CAT pada 24–29 Maret 2027.",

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
      "Sertifikat Bahasa Inggris Asli",

      "Sertifikat telah diunggah saat pendaftaran. Siapkan apabila diperlukan kembali untuk verifikasi SKB. Mekanisme teknis menunggu pengumuman lanjutan.",

      "prepare",
      null
    ),

    doc(
      "Dokumen Pemeriksaan Kesehatan Fisik dan Psikis",

      "Pemeriksaan kesehatan menggunakan sistem gugur. Rincian dokumen dan ketentuan pemeriksaan menunggu pengumuman resmi.",

      "pending",
      null
    ),

    doc(
      "Dokumen Tes Esai dan Wawancara Substansi",

      "Ketentuan dokumen, lokasi, dan teknis pelaksanaan akan disampaikan melalui pengumuman terpisah.",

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
      "Daftar Riwayat Hidup (DRH) NIP CPNS",

      "Pengisian DRH NIP CPNS dijadwalkan pada 3–17 Mei 2027 setelah dinyatakan lulus akhir. Berbeda dengan DRH format Kemenlu yang diunggah saat pendaftaran.",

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

      "Surat Pernyataan Pemberkasan",

      "Pasfoto Terbaru",
    ].map(pending),
  ],

  catatanPemberkasan:
    "Pengumuman awal telah mencantumkan jadwal pengisian DRH NIP dan usul penetapan NIP, tetapi belum merinci seluruh dokumen pemberkasan. Dokumen berstatus pending merupakan referensi persiapan, bukan persyaratan resmi yang sudah ditetapkan.",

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

    /* ======================================
       PASSING GRADE
    ====================================== */

    passingGrade: {
      umum: {
        TWK: 65,

        TIU: 80,

        TKP: 166,
      },
    },

    catatanPassingGrade:
      "Pranata Informasi Diplomatik Ahli Pertama hanya memiliki alokasi kebutuhan umum. Tabel halaman 15 mencetak nilai kumulatif disabilitas sebesar 60, sehingga angka tersebut perlu dikonfirmasi dan tidak digunakan sebagai passing grade jabatan ini.",

    maksimalPesertaSKB:
      "Kelulusan SKD berdasarkan peringkat tertinggi peserta yang memenuhi nilai ambang batas, dengan jumlah peserta SKB paling banyak tiga kali jumlah alokasi kebutuhan masing-masing jabatan.",

    materi: [
      "Tes Wawasan Kebangsaan (TWK)",

      "Tes Intelegensia Umum (TIU)",

      "Tes Karakteristik Pribadi (TKP)",
    ],

    /* ======================================
       PENGGUNAAN NILAI SKD 2024
    ====================================== */

    nilaiSKD2024: {
      diperbolehkan: true,

      ketentuan: [
        "Menggunakan NIK yang sama dengan pendaftaran seleksi CPNS Tahun Anggaran 2024.",

        "Melamar menggunakan jenjang pendidikan yang sama dengan seleksi CPNS Tahun Anggaran 2024.",

        "Dapat melamar pada jabatan dan instansi yang sama maupun berbeda.",

        "Memenuhi nilai ambang batas SKD Tahun Anggaran 2026 sesuai jenis kebutuhan yang dilamar.",

        "Dinyatakan lulus seleksi administrasi CPNS Tahun Anggaran 2026.",

        "Pelamar yang memilih menggunakan nilai SKD 2024 tidak dapat mengikuti SKD 2026.",

        "Pelamar yang memilih mengikuti SKD 2026 menggunakan nilai hasil SKD tahun 2026.",

        "Informasi penggunaan nilai SKD 2024 disampaikan melalui pengumuman hasil seleksi administrasi.",

        "Nilai SKD 2026 dapat digunakan pada periode berikutnya sesuai ketentuan. Apabila peserta kembali mengikuti SKD pada periode berikutnya, nilai SKD 2026 tidak berlaku.",
      ],
    },
  },

  /* ========================================
     SELEKSI KOMPETENSI BIDANG
     Bab VIII Halaman 14–16
  ======================================== */

  skb: {
    bobot: 60,

    komponen: [
      {
        nama: "Tes Substansi Jabatan (CAT BKN)",

        bobot: 50,

        bobotAkhir: 30,

        menggugurkan: null,

        jadwal: "30 Maret – 6 April 2027",

        deskripsi:
          "Mengukur penguasaan kompetensi teknis sesuai standar kompetensi jabatan yang dilamar.",
      },

      {
        nama: "Tes Kemampuan Bahasa Asing (Bahasa Inggris)",

        bobot: 40,

        bobotAkhir: 24,

        menggugurkan: null,

        jadwal:
          "Mengikuti pengumuman teknis SKB",

        deskripsi:
          "Penilaian kemampuan bahasa Inggris mengikuti standar nilai dan tabel penyetaraan pada Lampiran II.",
      },

      {
        nama: "Tes Esai dan Wawancara Substansi",

        bobot: 10,

        bobotAkhir: 6,

        menggugurkan: null,

        jadwal:
          "3–12 April 2027 (periode SKB tambahan)",

        deskripsi:
          "Penilaian hasil penulisan esai, penguasaan substansi, kemampuan bahasa, integritas, etika, sikap, perilaku, motivasi, dan bakat.",
      },

      {
        nama: "Pemeriksaan Kesehatan (Fisik dan Psikis)",

        bobot: null,

        bobotAkhir: null,

        menggugurkan: true,

        sistem: "Sistem Gugur",

        jadwal:
          "Mengikuti pengumuman teknis SKB",

        deskripsi:
          "Pemeriksaan oleh tenaga profesional yang ditunjuk panitia. Peserta yang tidak memenuhi standar kesehatan dinyatakan gugur.",
      },
    ],

    jadwalNonCAT: "3–12 April 2027",

    lokasiNonCAT:
      "Akan diumumkan lebih lanjut. Pelamar perlu mempersiapkan kemungkinan pelaksanaan tes secara terpusat.",

    passingGradePsikotes: null,

    /* ======================================
       PENILAIAN BAHASA INGGRIS
    ====================================== */

    penilaianBahasaInggris: {
      bobot: 40,

      bobotAkhir: 24,

      ambangPBT: 475,

      nilaiMemenuhi: 100,

      nilaiDiBawah: 0,

      ketentuan: [
        {
          kondisi: "N ≥ 475",

          nilai: 100,
        },

        {
          kondisi: "N ≤ 474",

          nilai: 0,
        },
      ],

      catatan:
        "Tabel halaman 16 menetapkan skor N ≥ 475 memperoleh nilai 100 dan N ≤ 474 memperoleh nilai 0. Jenis tes lainnya mengikuti standar penyetaraan Lampiran II. Mekanisme teknis penilaian atau verifikasi sertifikat menunggu pengumuman lanjutan.",
    },

    /* ======================================
       TES ESAI DAN WAWANCARA
    ====================================== */

    esaiWawancara: {
      bobot: 10,

      bobotAkhir: 6,

      materi: [
        "Hasil penulisan esai",

        "Penguasaan substansi",

        "Kemampuan bahasa",

        "Integritas dan etika",

        "Penampilan dan sikap",

        "Perilaku",

        "Motivasi dan bakat",
      ],
    },

    /* ======================================
       PEMERIKSAAN KESEHATAN
    ====================================== */

    kesehatan: {
      menggugurkan: true,

      komponen: [
        {
          nama: "Pemeriksaan Kesehatan Fisik dan Psikis",

          pemeriksaan: [
            "Pemeriksaan kesehatan oleh tenaga profesional yang ditunjuk Panitia Seleksi.",

            "Pengukuran aspek potensial dan psikologis.",

            "Pemeriksaan kesesuaian kondisi kesehatan dengan standar yang ditetapkan panitia.",
          ],
        },
      ],

      catatan:
        "Peserta yang tidak memenuhi standar kesehatan dinyatakan gugur. Pemeriksaan kesehatan tidak memiliki bobot nilai tersendiri.",
    },

    /* ======================================
       REFERENSI MATERI BELAJAR
    ====================================== */

    materiTeknis: [],

    materiAkademik: [],

    materiPsikotes: [],

    materiWawancara: [
      "Penguasaan substansi dan hasil esai",

      "Kemampuan bahasa",

      "Integritas dan etika",

      "Sikap dan perilaku",

      "Motivasi dan bakat",
    ],

    catatan:
      "Khusus Pranata Informasi Diplomatik Ahli Pertama, bobot SKB terdiri dari CAT BKN 50%, kemampuan bahasa asing 40%, serta tes esai dan wawancara substansi gabungan 10%. Pemeriksaan kesehatan fisik dan psikis menggunakan sistem gugur. Kisi-kisi teknis CAT dan mekanisme tes bahasa Inggris belum dirinci lebih lanjut.",
  },

  /* ========================================
     TIMELINE KEMENLU
     25 TAHAPAN
     Halaman 17–18
  ======================================== */

  timeline: [
    [
      "Pengumuman Seleksi",
      "2026-11-27",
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
      "Penjadwalan SKD CPNS",
      "2027-01-23",
      "2027-01-26",
    ],

    [
      "Pengumuman Daftar Peserta, Waktu dan Tempat SKD CPNS",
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
      "Pelaksanaan SKB CAT",
      "2027-03-30",
      "2027-04-06",
    ],

    [
      "Pelaksanaan SKB Tambahan Non-CAT",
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
      "Masa Sanggah Hasil",
      "2027-04-21",
      "2027-04-23",
    ],

    [
      "Jawab Sanggah Hasil",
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

  catatanTimeline:
    "Bab IX halaman 17–18 mencantumkan 25 tahapan. Pendaftaran dibuka pada 27 November 2026 pukul 23.59 WIB dan ditutup pada 21 Desember 2026 pukul 23.59 WIB. Jadwal dapat berubah sewaktu-waktu.",

  /* ========================================
     DOKUMEN EKSTERNAL
  ======================================== */

  dokumen: [
    {
      title: "Pengumuman Seleksi CPNS Kementerian Luar Negeri 2026",

      type: "Portal Pengumuman",

      url: portal,
    },

    {
      title: "Format Daftar Riwayat Hidup (DRH) Pendaftaran Kemenlu",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title: "Lampiran I – Definisi, Kedudukan, dan Estimasi Penghasilan Jabatan",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title: "Lampiran II – Tabel Penyetaraan Kemampuan Bahasa Asing",

      type: "Portal Dokumen",

      url: portal,
    },

    {
      title: "Portal e-CASN Kementerian Luar Negeri",

      type: "Portal",

      url: portal,
    },

    {
      title: "Portal SSCASN BKN",

      type: "Portal",

      url: sscasn,
    },

    {
      title: "Website Resmi Kementerian Luar Negeri",

      type: "Portal",

      url: website,
    },
  ],

  /* ========================================
     HELPDESK
  ======================================== */

  helpdesk: {
    email: "pengadaan.asn@kemlu.go.id",

    whatsapp: null,

    telepon: null,

    telegram: null,

    jamLayanan: null,

    instagram: null,

    twitter: null,

    pengaduan: portal,

    catatan:
      "Pertanyaan mengenai seleksi dapat disampaikan melalui menu Kontak Kami pada laman e-CASN Kemenlu atau email pengadaan.asn@kemlu.go.id.",
  },

  /* ========================================
     KETENTUAN PENTING
  ======================================== */

  ketentuan: [
    "Pendaftaran dan seluruh tahapan seleksi CPNS Kementerian Luar Negeri tidak dipungut biaya.",

    "Pelamar wajib membaca dan memahami seluruh isi pengumuman seleksi serta pengumuman lanjutan.",

    "Kelalaian peserta dalam membaca atau memahami ketentuan menjadi tanggung jawab masing-masing peserta.",

    "Peserta wajib mengikuti seluruh tahapan seleksi pada waktu dan tempat yang ditentukan.",

    "Peserta yang tidak hadir atau tidak mampu mengikuti tahapan seleksi sesuai jadwal dan lokasi yang ditentukan dinyatakan gugur.",

    "Pemeriksaan kesehatan fisik dan psikis menggunakan sistem gugur.",

    "Peserta wajib menjaga integritas dan tidak melakukan kecurangan selama proses seleksi.",

    "Kelulusan peserta merupakan hasil usaha dan prestasi peserta sendiri.",

    "Peserta tidak diperkenankan memberikan sesuatu kepada panitia maupun pihak lain yang berkaitan dengan proses seleksi.",

    "Pelamar yang dinyatakan lulus akhir dan/atau memperoleh nomor induk CPNS kemudian mengundurkan diri dikenai larangan melamar pengadaan ASN selama dua tahun anggaran berikutnya.",

    "Data atau dokumen yang tidak benar dapat menyebabkan pembatalan kelulusan maupun pengangkatan sebagai CPNS.",

    "Hasil penilaian dari pihak luar yang tidak ditunjuk panitia tidak digunakan sebagai bahan pertimbangan kelulusan.",

    "Keputusan Panitia Seleksi bersifat mutlak dan tidak dapat diganggu gugat.",

    "Pelamar wajib bersedia mengabdi dan tidak mengajukan pindah instansi dengan alasan pribadi selama minimal lima tahun sejak diangkat sebagai CPNS.",

    "Pranata Informasi Diplomatik dapat ditugaskan secara reguler pada Perwakilan Republik Indonesia di luar negeri.",

    "Informasi resmi seleksi hanya melalui SSCASN BKN dan e-CASN Kementerian Luar Negeri.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanKelayakan:
    "S-1 Teknik Informatika tercantum secara eksplisit pada Pranata Informasi Diplomatik Ahli Pertama dengan total 40 kebutuhan umum. Jabatan lainnya tidak secara eksplisit menerima kualifikasi tersebut.",
};

/* ========================================
   EXPORT
======================================== */

export default kemenlu;
