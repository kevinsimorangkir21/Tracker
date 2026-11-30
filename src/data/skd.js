// src/data/skd.js
// Acuan nasional: Kepmen PANRB No. 674 Tahun 2026, Lampiran I F dan Lampiran II.
const topic = (nama, deskripsi) => ({ nama, deskripsi });

export const skd2026 = {
  tahun: 2026,
  sumber: {
    nomor: "Kepmen PANRB Nomor 674 Tahun 2026",
    tanggal: "20 November 2026",
    halaman: "15–20 dan 23–24",
    url: "https://jdih.menpan.go.id/",
    catatan: "Berdasarkan PDF yang diunggah; URL langsung dokumen belum diverifikasi.",
  },
  metode: "CAT BKN",
  durasiMenit: 100,
  durasiDisabilitasNetra: 130,
  jumlahSoal: 110,
  nilaiMaksimal: 550,
  materi: [
    "Tes Wawasan Kebangsaan (TWK)",
    "Tes Intelegensia Umum (TIU)",
    "Tes Karakteristik Pribadi (TKP)",
  ],
  detailMateri: [
    {
      id: "TWK",
      nama: "Tes Wawasan Kebangsaan",
      jumlahSoal: 30,
      nilaiMaksimal: 150,
      passingGrade: 65,
      kelompok: [{
        nama: null,
        items: [
          topic("Nasionalisme", "Cinta tanah air, kesadaran berbangsa, penghargaan atas keberagaman, persatuan, dan identitas nasional."),
          topic("Integritas", "Keselarasan pikiran, perkataan, dan tindakan dengan kejujuran, tanggung jawab, konsistensi, serta keteguhan moral."),
          topic("Bela Negara", "Pemahaman nilai bela negara, kesetiaan kepada Pancasila, tanggung jawab, serta kontribusi untuk menjaga kedaulatan dan keselamatan bangsa."),
          topic("Empat Konsensus Kebangsaan", "Pemahaman dan penerapan Pancasila, UUD NRI 1945, NKRI, serta Bhinneka Tunggal Ika."),
          topic("Bahasa Indonesia", "Kemampuan memahami, menggunakan, mengevaluasi, dan merefleksi informasi melalui bahasa Indonesia yang baik dan benar."),
        ],
      }],
    },
    {
      id: "TIU",
      nama: "Tes Intelegensia Umum",
      jumlahSoal: 35,
      nilaiMaksimal: 175,
      passingGrade: 80,
      kelompok: [
        { nama: "Kemampuan Verbal", items: [
          topic("Silogisme", "Menarik kesimpulan deduktif yang pasti benar dari premis tanpa asumsi tambahan."),
          topic("Penalaran Induktif", "Mengenali pola, tren, atau prinsip umum untuk menyusun generalisasi, penjelasan, atau perkiraan yang paling mungkin benar."),
          topic("Analitis", "Memetakan hubungan antarvariabel dan menilai kombinasi keputusan berdasarkan syarat dan batasan."),
        ] },
        { nama: "Kemampuan Numerik", items: [
          topic("Berhitung", "Menguasai operasi hitung sederhana."),
          topic("Deret Angka", "Mengenali pola hubungan angka."),
          topic("Perbandingan Kuantitatif", "Menarik kesimpulan dari dua atau tiga data kuantitatif."),
          topic("Soal Cerita", "Menganalisis informasi kuantitatif dalam permasalahan berbentuk cerita."),
        ] },
        { nama: "Kemampuan Figural", items: [
          topic("Serial", "Mengenali pola hubungan dalam rangkaian gambar."),
          topic("Analogi", "Menerapkan hubungan antara dua gambar pada situasi lain."),
          topic("Penalaran Matriks", "Menilai pola gambar dari berbagai perspektif untuk menemukan solusi."),
        ] },
      ],
    },
    {
      id: "TKP",
      nama: "Tes Karakteristik Pribadi",
      jumlahSoal: 45,
      nilaiMaksimal: 225,
      passingGrade: 166,
      kelompok: [{
        nama: null,
        items: [
          topic("Pelayanan Publik", "Memberikan layanan ramah, tanggap, tanpa pamrih, dan berorientasi pada perbaikan kualitas."),
          topic("Jejaring Kerja", "Membangun kolaborasi internal dan eksternal untuk mencapai tujuan organisasi."),
          topic("Sosial Budaya", "Membangun hubungan positif dengan menghargai keberagaman sosial budaya."),
          topic("Adaptasi terhadap Perkembangan Teknologi Informasi dan Komunikasi", "Menyesuaikan diri dengan perubahan TIK dan memanfaatkannya secara bijak serta etis dalam pekerjaan."),
          topic("Profesionalisme", "Menunjukkan keahlian, akuntabilitas, integritas, dan komitmen kerja."),
          topic("Anti Radikalisme", "Menolak kekerasan dan pemaksaan keyakinan serta menghargai perbedaan yang tidak bertentangan dengan ideologi bangsa."),
        ],
      }],
    },
  ],
  passingGrade: {
    umum: { TWK: 65, TIU: 80, TKP: 166 },
    cumLaude: { kumulatif: 311, TIU: 85 },
    diaspora: { kumulatif: 311, TIU: 85 },
    disabilitas: { kumulatif: 286, TIU: 60 },
    papua: { kumulatif: 286, TIU: 60 },
    olahragawanBerprestasi: "Berdasarkan nilai terendah pelamar kebutuhan khusus olahragawan berprestasi.",
  },
  pembobotan: {
    TWK: { benar: 5, salah: 0, kosong: 0 },
    TIU: { benar: 5, salah: 0, kosong: 0 },
    TKP: { minimum: 1, maksimum: 5, kosong: 0 },
  },
  maksimalPesertaSKB: "Paling banyak tiga kali jumlah kebutuhan jabatan, berdasarkan peringkat terbaik setelah memenuhi ambang batas sesuai jenis kebutuhan.",
  nilaiSKD2024: {
    diperbolehkan: true,
    ketentuan: [
      "Menggunakan NIK yang sama dengan pendaftaran 2024.",
      "Melamar pada jenjang pendidikan yang sama dengan seleksi 2024.",
      "Boleh melamar pada jabatan atau instansi yang sama maupun berbeda.",
      "Memenuhi ambang batas SKD 2026 sesuai jenis kebutuhan dan lulus administrasi 2026.",
      "Jika memilih nilai SKD 2024, tidak dapat mengikuti SKD 2026.",
      "Jika mengikuti SKD 2026, nilai hasil SKD 2026 yang digunakan.",
      "Pilihan penggunaan nilai diumumkan instansi dalam hasil seleksi administrasi.",
      "Nilai SKD 2026 hanya dapat digunakan pada pengadaan PNS berikutnya; jika mengikuti SKD kembali pada periode tersebut, nilai 2026 tidak berlaku.",
    ],
  },
};

// Standar nasional menjadi acuan; bobot, jadwal, dan pengumuman tetap milik instansi.
export function getSkd2026(skdInstansi = {}) {
  return {
    ...(skdInstansi ?? {}),
    ...skd2026,
    sumber: skd2026.sumber,
    dasarHukum: skd2026.sumber.nomor,
  };
}

export default skd2026;
