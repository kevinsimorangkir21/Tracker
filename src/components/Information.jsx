"use client";

import { useState } from "react";
import InstansiLogo from "@/components/InstansiLogo";
import { documents } from "@/data/documents";
import { skd2026 } from "@/data/skd";

const tabs = [
  {
    id: "dokumen",
    label: "Dokumen Instansi",
    icon: "bi-folder2-open",
  },
  {
    id: "skd",
    label: "Info SKD",
    icon: "bi-clipboard-list",
  },
  {
    id: "skb",
    label: "Info SKB",
    icon: "bi-book",
  },
];

/* =========================
   SKB MATERIALS
========================= */

const skbMaterials = [
  {
    title: "SKB CAT",
    icon: "bi-pc-display",
    description:
      "Ujian kompetensi bidang menggunakan Computer Assisted Test sesuai jabatan yang dilamar.",
  },
  {
    title: "SKB Tambahan",
    icon: "bi-clipboard-check",
    description:
      "Seleksi tambahan berupa wawancara, praktik kerja, atau tes lainnya sesuai ketentuan instansi.",
  },
  {
    title: "Materi Pokok SKB",
    icon: "bi-journal-text",
    description:
      "Materi kompetensi berdasarkan jabatan dan ketentuan resmi dari instansi terkait.",
  },
];

const informaticsTopics = [
  "Algoritma dan Pemrograman",
  "Basis Data",
  "Jaringan Komputer",
  "Rekayasa Perangkat Lunak",
  "Sistem Informasi",
  "Keamanan Informasi",
  "Infrastruktur Teknologi Informasi",
  "Sistem Operasi",
  "Pengelolaan dan Analisis Data",
  "Tata Kelola Teknologi Informasi",
];

/* =========================
   MAIN COMPONENT
========================= */

export default function Information() {
  const [activeTab, setActiveTab] = useState("dokumen");

  return (
    <section className="section-space bg-white">
      <div className="container-main">

        {/* HEADER */}
        <div className="mb-4">
          <h1 className="text-3xl font-bold tracking-tight">
            Pusat Informasi
          </h1>

          <p className="mt-2 text-sm text-muted">
            Dokumen instansi dan informasi seleksi CASN
            2026–2027 khusus S-1 Teknik Informatika.
          </p>
        </div>

        {/* NAVIGATION */}
        <nav
          aria-label="Kategori informasi"
          className="mb-5 overflow-x-auto border-b border-neutral-200"
        >
          <div className="flex min-w-max items-center gap-5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
                className={`
                  inline-flex items-center gap-2
                  whitespace-nowrap border-b-2
                  px-1 py-3 text-sm font-medium
                  transition-colors
                  ${
                    activeTab === tab.id
                      ? "border-brand text-brand-ink"
                      : "border-transparent text-neutral-500 hover:text-brand-ink"
                  }
                `}
              >
                <i
                  className={`bi ${tab.icon}`}
                  aria-hidden="true"
                />

                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {/* CONTENT */}
        {activeTab === "dokumen" && <DocumentSection />}

        {activeTab === "skd" && <SKDSection />}

        {activeTab === "skb" && <SKBSection />}

        {/* DISCLAIMER */}
        <div className="
          mt-5 flex items-start gap-2
          border-t border-neutral-200
          pt-4 text-xs leading-relaxed text-muted
        ">
          <i
            className="bi bi-info-circle shrink-0"
            aria-hidden="true"
          />

          <p>
            Informasi, jadwal, dan persyaratan dapat berubah
            sewaktu-waktu. Selalu verifikasi melalui portal{" "}

            <a
              href="https://sscasn.bkn.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-ink hover:underline"
            >
              SSCASN BKN.
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}

/* =========================
   DOCUMENT SECTION
========================= */

function DocumentSection() {
  const [query, setQuery] = useState("");

  const filteredDocuments = documents.filter((item) => {
    const keyword = query.trim().toLowerCase();

    return (
      item.nama.toLowerCase().includes(keyword) ||
      item.dokumen.some((doc) =>
        doc.title.toLowerCase().includes(keyword)
      )
    );
  });

  const totalDocuments = documents.reduce(
    (total, item) => total + item.dokumen.length,
    0
  );

  return (
    <div>

      {/* HEADER */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          Dokumen Instansi
        </h2>

        <p className="mt-1 text-sm text-muted">
          Pengumuman, persyaratan, dan dokumen seleksi
          dari kementerian atau lembaga.
        </p>
      </div>

      {/* SEARCH */}
      <div className="relative mb-3 max-w-lg">
        <i
          className="
            bi bi-search absolute left-3
            top-1/2 -translate-y-1/2
            text-neutral-400
          "
          aria-hidden="true"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari instansi atau dokumen..."
          aria-label="Cari instansi atau dokumen"
          className="
            h-11 w-full rounded-lg
            border border-neutral-200
            bg-white pl-10 pr-4 text-sm
            outline-none transition-colors
            focus:border-brand
            focus:ring-2 focus:ring-brand/10
          "
        />
      </div>

      {/* TOTAL */}
      <div className="
        mb-4 flex flex-wrap items-center
        justify-between gap-2 text-xs text-muted
      ">
        <span>
          Menampilkan {filteredDocuments.length} dari{" "}
          {documents.length} instansi
        </span>

        <span>
          {totalDocuments} dokumen tersedia
        </span>
      </div>

      {/* DOCUMENT CARDS */}
      {filteredDocuments.length > 0 ? (
        <div className="
          grid grid-cols-1 items-start
          gap-3 lg:grid-cols-2
        ">
          {filteredDocuments.map((item) => (
            <article
              key={item.id ?? item.nama}
              className="
                rounded-xl border
                border-neutral-200 bg-white p-4
              "
            >

              {/* INSTANSI HEADER */}
              <div className="mb-3 flex items-center gap-3">
                <InstansiLogo
                  nama={item.nama}
                  logoUrl={item.logoUrl}
                />

                <div className="min-w-0">
                  <h3 className="text-sm font-bold">
                    {item.nama}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {item.dokumen.length} dokumen tersedia
                  </p>
                </div>
              </div>

              {/* DOCUMENT LIST */}
              <div className="
                divide-y divide-neutral-100
                border-t border-neutral-200
              ">
                {item.dokumen.length > 0 ? (
                  item.dokumen.map((doc, index) => (
                    <div
                      key={`${doc.url}-${index}`}
                      className="
                        flex items-center
                        justify-between gap-3
                        py-3 last:pb-0
                      "
                    >

                      <div className="
                        flex min-w-0 items-center gap-3
                      ">
                        <div className="
                          flex h-10 w-10 shrink-0
                          items-center justify-center
                          rounded-lg bg-brand-soft
                          text-lg text-brand-ink
                        ">
                          <i
                            className={`bi ${getDocumentIcon(doc.type)}`}
                            aria-hidden="true"
                          />
                        </div>

                        <div className="min-w-0">
                          <h4 className="
                            break-words text-xs
                            font-semibold leading-relaxed
                          ">
                            {doc.title}
                          </h4>

                          <p className="mt-1 text-xs text-muted">
                            {doc.type || "Dokumen"}
                          </p>
                        </div>
                      </div>

                      {/* EXTERNAL DOCUMENT */}
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buka ${doc.title}`}
                        className="
                          inline-flex shrink-0
                          items-center gap-2
                          rounded-lg border
                          border-neutral-200
                          px-3 py-2 text-xs
                          font-semibold text-brand-ink
                          transition-colors
                          hover:border-brand
                          hover:bg-brand-soft
                        "
                      >
                        Buka

                        <i
                          className="bi bi-box-arrow-up-right"
                          aria-hidden="true"
                        />
                      </a>

                    </div>
                  ))
                ) : (

                  /* DOCUMENT NOT AVAILABLE */
                  <div className="py-5 text-center">
                    <i
                      className="
                        bi bi-folder2-open
                        text-2xl text-neutral-300
                      "
                      aria-hidden="true"
                    />

                    <p className="mt-2 text-xs text-muted">
                      Dokumen belum tersedia.
                    </p>
                  </div>

                )}
              </div>

            </article>
          ))}
        </div>

      ) : (

        /* EMPTY STATE */
        <div className="py-10 text-center">
          <i
            className="bi bi-search text-3xl text-neutral-300"
            aria-hidden="true"
          />

          <p className="mt-3 text-sm font-medium">
            Instansi atau dokumen tidak ditemukan.
          </p>

          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-2 text-xs font-semibold text-brand-ink"
          >
            Reset Pencarian
          </button>
        </div>

      )}

    </div>
  );
}

/* =========================
   SKD SECTION
========================= */

function SKDSection() {
  const skd = skd2026;
  const pg = skd.passingGrade;
  const icons = {
    TWK: "bi-flag",
    TIU: "bi-lightbulb",
    TKP: "bi-people",
  };
  const passingRows = [
    ["Umum", pg.umum.TWK, pg.umum.TIU, pg.umum.TKP, pg.umum.TWK + pg.umum.TIU + pg.umum.TKP],
    ["Cum Laude", null, pg.cumLaude.TIU, null, pg.cumLaude.kumulatif],
    ["Diaspora", null, pg.diaspora.TIU, null, pg.diaspora.kumulatif],
    ["Disabilitas", null, pg.disabilitas.TIU, null, pg.disabilitas.kumulatif],
    ["Putra/Putri Papua", null, pg.papua.TIU, null, pg.papua.kumulatif],
  ];

  return (
    <div>
      {/* HEADER */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Seleksi Kompetensi Dasar (SKD)</h2>
        <p className="mt-1 text-sm text-muted">
          Materi, mekanisme ujian, dan nilai ambang batas CPNS 2026.
        </p>
      </div>

      {/* LEGAL BASIS */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-lg text-brand-ink">
            <i className="bi bi-file-earmark-text" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-muted">Dasar hukum nasional</p>
            <h3 className="mt-1 text-sm font-semibold">{skd.sumber.nomor}</h3>
            <p className="mt-1 text-xs text-muted">{skd.sumber.tanggal} · Lampiran I F dan Lampiran II</p>
          </div>
        </div>
        <a href={skd.sumber.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 text-xs font-semibold text-brand-ink hover:border-brand hover:bg-brand-soft">
          JDIH PANRB <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
        </a>
      </div>

      {/* SCHEDULE */}
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <ScheduleCard title="Pengumuman Jadwal SKD" date="27 Januari – 1 Februari 2027" />
        <ScheduleCard title="Pelaksanaan SKD" date="2 – 21 Februari 2027" />
      </div>
      <p className="mb-4 text-xs text-muted">Jadwal mengikuti pengumuman seleksi; periksa jadwal masing-masing instansi.</p>

      {/* STATISTICS */}
      <div className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {[
          ["Jumlah Soal", skd.jumlahSoal, "bi-list-check"],
          ["Durasi Normal", `${skd.durasiMenit} menit`, "bi-clock"],
          ["Nilai Maksimal", skd.nilaiMaksimal, "bi-trophy"],
          ["Metode Ujian", skd.metode, "bi-pc-display"],
        ].map(([label, value, icon]) => (
          <div key={label} className="rounded-lg border border-neutral-200 bg-white p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-muted">{label}</p>
              <i className={`bi ${icon} text-brand-ink`} aria-hidden="true" />
            </div>
            <p className="mt-2 text-xl font-bold text-brand-ink">{value}</p>
          </div>
        ))}
      </div>
      <p className="mb-4 text-xs leading-relaxed text-muted">
        Durasi {skd.durasiDisabilitasNetra} menit berlaku bagi penyandang disabilitas sensorik netra yang melamar kebutuhan khusus disabilitas.
      </p>

      {/* MATERIALS */}
      <h3 className="mb-3 text-sm font-semibold">Materi SKD 2026</h3>
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-3">
        {skd.detailMateri.map((item) => (
          <article key={item.id} className="rounded-xl border border-neutral-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-lg text-brand-ink">
                <i className={`bi ${icons[item.id]}`} aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-brand-ink">{item.id}</h4>
                <p className="text-xs font-medium">{item.nama}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-neutral-50 p-2 text-center">
              {[["Soal", item.jumlahSoal], ["Maksimal", item.nilaiMaksimal], ["Ambang umum", item.passingGrade]].map(([label, value]) => (
                <div key={label}>
                  <p className="text-base font-bold text-brand-ink">{value}</p>
                  <p className="text-[10px] leading-tight text-muted">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-neutral-200 pt-3">
              {item.kelompok.map((group, index) => (
                <div key={group.nama ?? index} className="mb-3 last:mb-0">
                  {group.nama && <h5 className="mb-2 text-xs font-semibold text-brand-ink">{group.nama}</h5>}
                  <div className="divide-y divide-neutral-100">
                    {group.items.map((topic) => (
                      <details key={topic.nama} className="group py-2">
                        <summary className="flex cursor-pointer list-none items-start gap-2 text-xs font-medium [&::-webkit-details-marker]:hidden">
                          <i className="bi bi-book text-brand-ink" aria-hidden="true" />
                          <span className="flex-1">{topic.nama}</span>
                          <i className="bi bi-chevron-down shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="mb-0 mt-2 pl-5 text-xs leading-relaxed text-muted">{topic.deskripsi}</p>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted">Klik materi untuk membaca kompetensi yang diukur. Jumlah soal per submateri tidak dirinci dalam keputusan.</p>

      {/* PASSING GRADE */}
      <div className="mt-4 rounded-xl border border-neutral-200 p-4">
        <h3 className="text-sm font-semibold">Nilai Ambang Batas SKD</h3>
        <p className="mt-1 text-xs text-muted">Lampiran II · berdasarkan jenis kebutuhan.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-xs">
            <thead className="bg-brand-soft text-brand-ink">
              <tr>{["Jenis kebutuhan", "TWK", "TIU", "TKP", "Kumulatif"].map((label, i) => <th key={label} scope="col" className={`px-3 py-2.5 font-semibold ${i ? "text-center" : ""}`}>{label}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {passingRows.map(([label, ...values]) => (
                <tr key={label}>
                  <th scope="row" className="px-3 py-3 font-medium">{label}</th>
                  {values.map((value, i) => <td key={i} className="px-3 py-3 text-center tabular-nums">{label === "Umum" && i === 3 ? `${value}*` : value ?? "—"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">*311 adalah penjumlahan ambang batas umum, bukan pengganti syarat minimum setiap tes. Tanda — berarti tidak ada ambang tersendiri yang ditetapkan pada kategori tersebut.</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">Olahragawan berprestasi: {pg.olahragawanBerprestasi}</p>
      </div>

      {/* SCORING */}
      <div className="mt-4 rounded-xl border border-neutral-200 p-4">
        <h3 className="text-sm font-semibold">Sistem Penilaian</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[360px] text-left text-xs">
            <thead className="bg-neutral-50"><tr>{["Tes", "Benar / bobot jawaban", "Salah", "Kosong"].map(label => <th key={label} scope="col" className="px-3 py-2 font-semibold">{label}</th>)}</tr></thead>
            <tbody className="divide-y divide-neutral-100">
              {["TWK", "TIU", "TKP"].map(id => {
                const score = skd.pembobotan[id];
                return <tr key={id}><th scope="row" className="px-3 py-3 font-medium">{id}</th><td className="px-3 py-3">{id === "TKP" ? `${score.minimum}–${score.maksimum}` : score.benar}</td><td className="px-3 py-3">{id === "TKP" ? "Sesuai bobot pilihan" : score.salah}</td><td className="px-3 py-3">{score.kosong}</td></tr>;
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* PREVIOUS SCORE */}
      <div className="mt-4 rounded-xl border border-neutral-200 p-4">
        <h3 className="text-sm font-semibold">Penggunaan Nilai SKD 2024 dan 2026</h3>
        <ul className="mb-0 mt-3 list-none space-y-2 p-0">
          {skd.nilaiSKD2024.ketentuan.map(item => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted"><i className="bi bi-check2 shrink-0 text-brand-ink" aria-hidden="true" />{item}</li>
          ))}
        </ul>
        <div className="mt-3 rounded-lg bg-brand-soft p-3 text-xs leading-relaxed text-brand-ink">
          <p className="mb-1 font-semibold">Ketentuan lolos ke SKB</p>
          {skd.maksimalPesertaSKB} Memenuhi passing grade saja tidak menjamin lolos SKB.
        </div>
      </div>

      <ResourceCard icon="bi-pc-display" title="Simulasi CAT BKN" description="Akses informasi dan simulasi CAT melalui portal BKN." url="https://cat.bkn.go.id" buttonText="Buka CAT BKN" />
    </div>
  );
}

/* =========================
   SKB SECTION
========================= */

function SKBSection() {
  return (
    <div>

      {/* HEADER */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          Seleksi Kompetensi Bidang (SKB)
        </h2>

        <p className="mt-1 text-sm text-muted">
          Informasi seleksi kompetensi berdasarkan
          jabatan yang dilamar.
        </p>
      </div>

      {/* SCHEDULE */}
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <ScheduleCard
          title="Pelaksanaan SKB CAT"
          date="30 Maret – 6 April 2027"
        />

        <ScheduleCard
          title="Pelaksanaan SKB Tambahan"
          date="3 – 12 April 2027"
        />
      </div>

      {/* SKB METHODS */}
      <div className="grid gap-3 md:grid-cols-3">
        {skbMaterials.map((item) => (
          <article
            key={item.title}
            className="
              rounded-xl border
              border-neutral-200 bg-white p-4
            "
          >
            <div className="
              mb-3 flex h-10 w-10
              items-center justify-center
              rounded-lg bg-brand-soft
              text-lg text-brand-ink
            ">
              <i
                className={`bi ${item.icon}`}
                aria-hidden="true"
              />
            </div>

            <h3 className="text-sm font-semibold">
              {item.title}
            </h3>

            <p className="
              mt-2 text-xs leading-relaxed text-muted
            ">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      {/* INFORMATICS MATERIALS */}
      <div className="
        mt-4 rounded-xl border
        border-neutral-200 p-4
      ">
        <h3 className="text-sm font-bold">
          Referensi Belajar Teknik Informatika
        </h3>

        <p className="mt-1 text-xs text-muted">
          Topik pembelajaran umum, bukan kisi-kisi resmi SKB.
        </p>

        <div className="
          mt-3 grid grid-cols-1
          gap-2 sm:grid-cols-2 lg:grid-cols-3
        ">
          {informaticsTopics.map((topic) => (
            <div
              key={topic}
              className="
                flex items-center gap-2
                rounded-lg border border-neutral-200
                px-3 py-2.5 text-xs
              "
            >
              <i
                className="bi bi-book text-brand-ink"
                aria-hidden="true"
              />

              {topic}
            </div>
          ))}
        </div>
      </div>

      {/* OFFICIAL MATERIALS */}
      <div className="
        mt-4 rounded-xl border
        border-neutral-200 p-4
      ">
        <h3 className="text-sm font-semibold">
          Dokumen Materi Pokok SKB
        </h3>

        <div className="py-5 text-center">
          <i
            className="bi bi-file-earmark-text text-3xl text-neutral-300"
            aria-hidden="true"
          />

          <p className="mt-2 text-xs text-muted">
            Dokumen materi pokok SKB belum ditambahkan.
          </p>
        </div>
      </div>

    </div>
  );
}

/* =========================
   SCHEDULE CARD
========================= */

function ScheduleCard({ title, date }) {
  return (
    <div className="
      flex items-center gap-3
      rounded-lg border border-neutral-200 p-3
    ">
      <div className="
        flex h-10 w-10 shrink-0
        items-center justify-center
        rounded-lg bg-brand-soft
        text-lg text-brand-ink
      ">
        <i
          className="bi bi-calendar3"
          aria-hidden="true"
        />
      </div>

      <div>
        <p className="text-xs text-muted">
          {title}
        </p>

        <p className="mt-1 text-sm font-semibold">
          {date}
        </p>
      </div>
    </div>
  );
}

/* =========================
   RESOURCE CARD
========================= */

function ResourceCard({
  icon,
  title,
  description,
  url,
  buttonText,
}) {
  return (
    <div className="
      mt-4 flex flex-wrap items-center
      justify-between gap-3
      rounded-lg border border-neutral-200 p-4
    ">
      <div className="flex items-center gap-3">
        <div className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-lg bg-brand-soft
          text-lg text-brand-ink
        ">
          <i
            className={`bi ${icon}`}
            aria-hidden="true"
          />
        </div>

        <div>
          <h3 className="text-sm font-semibold">
            {title}
          </h3>

          <p className="mt-1 text-xs text-muted">
            {description}
          </p>
        </div>
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
      >
        {buttonText}

        <i
          className="bi bi-arrow-up-right"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}

/* =========================
   DOCUMENT ICON
========================= */

function getDocumentIcon(type) {
  switch (type?.toLowerCase()) {
    case "pdf":
      return "bi-file-earmark-pdf";

    case "doc":
    case "docx":
      return "bi-file-earmark-word";

    case "xls":
    case "xlsx":
      return "bi-file-earmark-excel";

    case "zip":
    case "rar":
      return "bi-file-earmark-zip";

    default:
      return "bi-file-earmark-text";
  }
}
