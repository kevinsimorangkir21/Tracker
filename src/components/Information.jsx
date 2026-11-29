
"use client";

import { useState } from "react";
import InstansiLogo from "@/components/InstansiLogo";
import { documents } from "@/data/documents";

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
   SKD MATERIALS
========================= */

const skdMaterials = [
  {
    code: "TWK",
    title: "Tes Wawasan Kebangsaan",
    icon: "bi-flag",
    description:
      "Mengukur pengetahuan dan pemahaman wawasan kebangsaan.",
    topics: [
      "Nasionalisme",
      "Integritas",
      "Bela Negara",
      "Pilar Negara",
      "Bahasa Indonesia",
    ],
  },
  {
    code: "TIU",
    title: "Tes Intelegensia Umum",
    icon: "bi-lightbulb",
    description:
      "Mengukur kemampuan verbal, numerik, dan figural.",
    topics: [
      "Analogi",
      "Silogisme",
      "Kemampuan Analitis",
      "Berhitung",
      "Deret Angka",
      "Perbandingan Kuantitatif",
      "Soal Cerita",
      "Figural",
    ],
  },
  {
    code: "TKP",
    title: "Tes Karakteristik Pribadi",
    icon: "bi-people",
    description:
      "Mengukur karakteristik pribadi dan perilaku kerja.",
    topics: [
      "Pelayanan Publik",
      "Jejaring Kerja",
      "Sosial Budaya",
      "Teknologi Informasi",
      "Profesionalisme",
      "Anti Radikalisme",
    ],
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
  return (
    <div>

      {/* HEADER */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          Seleksi Kompetensi Dasar (SKD)
        </h2>

        <p className="mt-1 text-sm text-muted">
          Informasi umum dan materi pembelajaran SKD.
        </p>
      </div>

      {/* SCHEDULE */}
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <ScheduleCard
          title="Pengumuman Jadwal SKD"
          date="27 Januari – 1 Februari 2027"
        />

        <ScheduleCard
          title="Pelaksanaan SKD"
          date="2 – 21 Februari 2027"
        />
      </div>

      {/* MATERIALS */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {skdMaterials.map((item) => (
          <article
            key={item.code}
            className="
              rounded-xl border
              border-neutral-200 bg-white p-4
            "
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-lg bg-brand-soft
                text-lg text-brand-ink
              ">
                <i
                  className={`bi ${item.icon}`}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-lg font-bold text-brand-ink">
                  {item.code}
                </h3>

                <p className="text-xs font-medium">
                  {item.title}
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-muted">
              {item.description}
            </p>

            <div className="
              mt-3 border-t border-neutral-200 pt-3
            ">
              <h4 className="mb-2 text-xs font-semibold">
                Materi Pembelajaran
              </h4>

              <ul className="m-0 list-none space-y-2 p-0">
                {item.topics.map((topic) => (
                  <li
                    key={topic}
                    className="
                      flex items-start gap-2
                      text-xs text-neutral-600
                    "
                  >
                    <i
                      className="bi bi-check2 text-brand-ink"
                      aria-hidden="true"
                    />

                    {topic}
                  </li>
                ))}
              </ul>
            </div>

          </article>
        ))}
      </div>

      {/* PASSING GRADE */}
      <div className="
        mt-4 rounded-xl border
        border-neutral-200 p-4
      ">
        <h3 className="text-sm font-semibold">
          Nilai Ambang Batas SKD
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-muted">
          Informasi passing grade, jumlah soal, dan durasi ujian
          akan ditambahkan setelah ketentuan resmi tersedia.
        </p>
      </div>

      {/* CAT BKN */}
      <ResourceCard
        icon="bi-pc-display"
        title="Simulasi CAT BKN"
        description="Akses informasi dan simulasi CAT melalui portal BKN."
        url="https://cat.bkn.go.id"
        buttonText="Buka CAT BKN"
      />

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
