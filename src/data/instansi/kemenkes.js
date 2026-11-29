
// src/data/instansi/kemenkes.js

const website = "https://kemkes.go.id/";
const ditjen = "https://ditjen-nakes.kemkes.go.id/";
const sscasn = "https://sscasn.bkn.go.id/";

const kemenkes = {
  id: "kemenkes",
  slug: "kemenkes",

  nama: "Kementerian Kesehatan Republik Indonesia",
  singkatan: "Kemenkes",
  jenis: "Kementerian",

  tahun: 2026,
  seleksi: "CPNS",
  pendidikan: "S-1 Teknik Informatika",

  eligible: null,
  status: "pending-verification",

  website,
  rekrutmen: null,
  logoUrl: null,

  /* ========================================
     SUMBER DOKUMEN
  ======================================== */

  sumber: {
    nomor: "HK.02.02/F/4023/2026",

    tanggal: "22 Oktober 2026",

    url: ditjen,

    jenis: "Surat Edaran",

    catatan:
      "Surat edaran kualifikasi pendidikan dan STR untuk 30 jenis jabatan fungsional kesehatan, bukan pengumuman pembukaan CPNS Kemenkes. PDF 21 halaman; tautan langsung belum terverifikasi.",
  },

  /* ========================================
     STATISTIK
  ======================================== */

  totalKebutuhan: null,

  totalUmum: null,

  totalDisabilitas: null,

  totalCumLaude: null,

  totalPapua: null,

  totalInstansiKeseluruhan: null,

  totalJabatanKeseluruhan: null,

  statistikKeseluruhan: {
    jumlah: null,
    umum: null,
    disabilitas: null,
    cumLaude: null,
    papua: null,
  },

  catatanKuota:
    "Kuota belum tersedia dalam dokumen sumber. Nilai null berarti belum diketahui, bukan nol.",

  /* ========================================
     JABATAN
  ======================================== */

  posisi: [],

  /* ========================================
     JABATAN TERKAIT
     TIDAK DIHITUNG SEBAGAI FORMASI
  ======================================== */

  jabatanTerkait: [
    {
      id: "administrator-kesehatan",

      nama: "Administrator Kesehatan",

      eligible: false,

      pendidikan: [
        "S-1 Informatika Kesehatan",
        "S-1 Informatika Medis",
      ],

      jumlah: null,

      lokasi: [],

      strWajib: false,

      halamanPDF: [4, 5, 6, 7],

      catatan:
        "Contoh kualifikasi terkait informatika dalam surat edaran; bukan daftar pendidikan lengkap atau bukti pembukaan formasi. S-1 Teknik Informatika tidak tercantum.",
    },

    {
      id: "perekam-medis-keahlian",

      nama: "Perekam Medis (Keahlian)",

      eligible: false,

      pendidikan: [
        "D-IV Manajemen Informatika Kesehatan",
      ],

      jumlah: null,

      lokasi: [],

      strWajib: true,

      halamanPDF: 13,

      catatan:
        "Contoh kualifikasi terkait informatika; berbeda dari S-1 Teknik Informatika. STR dipersyaratkan untuk kategori keahlian ini.",
    },
  ],

  /* ========================================
     PERSYARATAN
  ======================================== */

  persyaratan: [
    "Persyaratan CPNS Kemenkes untuk jabatan nonkesehatan menunggu pengumuman rincian formasi resmi.",

    "Surat edaran mengatur kualifikasi pendidikan dan STR untuk jabatan fungsional kesehatan; tidak menetapkan persyaratan umum seleksi CPNS Kemenkes.",
  ],

  /* ========================================
     DOKUMEN PERSYARATAN
  ======================================== */

  praSKD: [],

  dokumenTambahan: [],

  praSKB: [],

  pascaSKB: [],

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
      "Kewajiban sertifikat bahasa Inggris belum diketahui karena pengumuman seleksi CPNS Kemenkes belum tersedia dalam sumber yang diperiksa.",
  },

  /* ========================================
     SURAT TANDA REGISTRASI (STR)
  ======================================== */

  str: {
    cakupan:
      "Jabatan fungsional kesehatan CASN 2026 (CPNS dan PPPK)",

    totalJenisJabatan: 30,

    wajibUntukS1TeknikInformatika: null,

    catatan:
      "STR mengikuti nomenklatur jabatan dan kualifikasi pendidikan pada lampiran surat edaran. Pranata Laboratorium Kesehatan pada fasilitas yang bertugas mengambil spesimen biologi/sampel wajib memiliki STR (halaman 21).",
  },

  /* ========================================
     SELEKSI KOMPETENSI DASAR
  ======================================== */

  skd: {
    bobot: null,

    metode: null,

    jadwal: null,

    pengumuman: null,

    passingGrade: null,

    maksimalPesertaSKB: null,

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
      "Ketentuan seleksi belum tersedia dalam surat edaran STR.",
  },

  /* ========================================
     TIMELINE
  ======================================== */

  timeline: [],

  /* ========================================
     DOKUMEN EKSTERNAL
  ======================================== */

  dokumen: [
    {
      title:
        "Ditjen Sumber Daya Manusia Kesehatan – Referensi Surat Edaran STR",

      type: "Portal",

      url: ditjen,
    },

    {
      title: "Website Kementerian Kesehatan",

      type: "Portal",

      url: website,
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
    "Tidak menyimpulkan ketersediaan atau ketidaktersediaan formasi S-1 Teknik Informatika hanya berdasarkan surat edaran STR.",

    "Periksa pengumuman CPNS Kemenkes dan lampiran rincian formasi sebelum menentukan kelayakan.",
  ],

  /* ========================================
     CATATAN
  ======================================== */

  catatanLokasi:
    "Lokasi dan alokasi penempatan belum tercantum.",

  catatanPemberkasan:
    "Dokumen tiap tahapan seleksi belum dirinci.",

  catatanKelayakan:
    "S-1 Teknik Informatika tidak ditemukan di surat edaran jabatan fungsional kesehatan. Formasi nonkesehatan belum dapat diverifikasi.",
};

export default kemenkes;
