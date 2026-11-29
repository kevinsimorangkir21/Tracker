
const sections = [
  {
    icon: "bi-globe2",
    title: "Latar Belakang",
    description:
      "CASN Tracker 2026 dikembangkan untuk mempermudah pencarian informasi seleksi Calon Aparatur Sipil Negara, khususnya bagi calon pelamar dengan kualifikasi pendidikan S-1 Teknik Informatika. Informasi dari berbagai instansi disusun dalam satu platform agar lebih mudah diakses dan dipahami.",
  },
  {
    icon: "bi-bullseye",
    title: "Tujuan Pengembangan",
    description:
      "Website ini bertujuan membantu calon pelamar dalam menemukan formasi yang sesuai, mengetahui jumlah kebutuhan, membandingkan instansi, memantau timeline seleksi, serta mengakses dokumen dan informasi pendukung.",
  },
  {
    icon: "bi-database",
    title: "Sumber Data dan Informasi",
    description:
      "Sumber rujukan utama website ini adalah portal SSCASN BKN, pengumuman resmi kementerian dan lembaga, serta informasi dari instansi pemerintah terkait.",
  },
  {
    icon: "bi-diagram-3",
    title: "Cara Kerja Sistem",
    description:
      "Sistem dirancang untuk mengambil dan menyaring data formasi berdasarkan kualifikasi S-1 Teknik Informatika. Data kemudian dikelompokkan berdasarkan instansi, nama jabatan, lokasi penempatan, dan jumlah kebutuhan.",
  },
  {
    icon: "bi-arrow-repeat",
    title: "Pembaruan Informasi",
    description:
      "Informasi formasi dan dokumen dapat diperbarui mengikuti perkembangan seleksi. Status timeline dihitung secara otomatis berdasarkan waktu perangkat pengguna dalam zona WIB.",
  },
  {
    icon: "bi-shield-check",
    title: "Transparansi dan Batasan",
    description:
      "CASN Tracker 2026 merupakan proyek independen dan bukan bagian dari layanan resmi pemerintah. Website ini tidak menyediakan layanan pendaftaran CASN dan tidak menjamin kelengkapan maupun keakuratan seluruh informasi.",
  },
];

const sources = [
  {
    name: "SSCASN",
    description: "Portal seleksi Calon Aparatur Sipil Negara.",
    url: "https://sscasn.bkn.go.id",
    icon: "bi-globe",
  },
  {
    name: "Badan Kepegawaian Negara",
    description: "Informasi dan pengumuman kepegawaian negara.",
    url: "https://www.bkn.go.id",
    icon: "bi-bank",
  },
  {
    name: "Kementerian PANRB",
    description: "Informasi kebijakan aparatur negara.",
    url: "https://www.menpan.go.id",
    icon: "bi-buildings",
  },
  {
    name: "CAT BKN",
    description: "Informasi Computer Assisted Test.",
    url: "https://cat.bkn.go.id",
    icon: "bi-pc-display",
  },
];

const technologies = [
  "Next.js",
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "Bootstrap Icons",
  "Plus Jakarta Sans",
  "REST API",
];

const features = [
  "Pencarian formasi khusus S-1 Teknik Informatika",
  "Pengelompokan formasi berdasarkan instansi",
  "Informasi jumlah kebutuhan dan lokasi penempatan",
  "Timeline seleksi dengan countdown otomatis",
  "Akses dokumen eksternal kementerian dan lembaga",
  "Informasi dan referensi pembelajaran SKD serta SKB",
];

export default function DasarWeb() {
  return (
    <section className="section-space bg-white">
      <div className="container-main">

        {/* HEADER */}
        <div className="mb-5">
          <h1 className="text-3xl font-bold tracking-tight">
            Dasar Pengembangan Web
          </h1>

          <p className="mt-2 text-sm text-muted">
            Mengenal dasar dan tujuan pengembangan
            CASN Tracker 2026.
          </p>
        </div>

        {/* MAIN INFORMATION */}
        <div className="
          divide-y divide-neutral-200
          rounded-xl border border-neutral-200
        ">
          {sections.map((item) => (
            <article
              key={item.title}
              className="flex items-start gap-3 p-4"
            >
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

              <div className="min-w-0">
                <h2 className="text-sm font-bold">
                  {item.title}
                </h2>

                <p className="
                  mt-1 text-sm leading-relaxed
                  text-muted
                ">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* FEATURES */}
        <div className="mt-6">
          <h2 className="mb-3 text-lg font-bold">
            Ruang Lingkup Website
          </h2>

          <div className="
            grid gap-2
            sm:grid-cols-2
          ">
            {features.map((item) => (
              <div
                key={item}
                className="
                  flex items-center gap-3
                  rounded-lg border border-neutral-200
                  px-3 py-3 text-sm
                "
              >
                <i
                  className="bi bi-check-circle text-brand-ink"
                  aria-hidden="true"
                />

                {item}
              </div>
            ))}
          </div>
        </div>

        {/* OFFICIAL SOURCES */}
        <div className="mt-6">
          <h2 className="text-lg font-bold">
            Sumber Informasi Resmi
          </h2>

          <p className="mb-3 mt-1 text-sm text-muted">
            Portal pemerintah yang menjadi rujukan informasi.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {sources.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group flex items-center gap-3
                  rounded-lg border border-neutral-200
                  p-3 text-foreground
                  transition-colors hover:border-brand
                "
              >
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

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {item.description}
                  </p>
                </div>

                <i
                  className="
                    bi bi-arrow-up-right
                    shrink-0 text-neutral-400
                    group-hover:text-brand-ink
                  "
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* TECHNOLOGIES */}
        <div className="mt-6">
          <h2 className="mb-3 text-lg font-bold">
            Teknologi yang Digunakan
          </h2>

          <div className="flex flex-wrap gap-2">
            {technologies.map((item) => (
              <span
                key={item}
                className="
                  rounded-lg border border-neutral-200
                  bg-white px-3 py-2
                  text-xs font-medium
                "
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* WEBSITE INFORMATION */}
        <div className="
          mt-6 rounded-xl border
          border-neutral-200 p-4
        ">
          <h2 className="mb-3 text-sm font-bold">
            Informasi Website
          </h2>

          <div className="divide-y divide-neutral-100">
            {[
              ["Nama Website", "CASN Tracker 2026"],
              ["Versi", "1.0.0"],
              ["Pengembangan", "2026"],
              ["Jenis Platform", "Independen"],
              ["Fokus Pendidikan", "S-1 Teknik Informatika"],
              ["Akses", "Gratis"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="
                  flex items-center justify-between
                  gap-3 py-2.5 text-sm
                "
              >
                <span className="text-muted">
                  {label}
                </span>

                <span className="text-right font-medium">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* DISCLAIMER */}
        <div className="
          mt-5 flex items-start gap-2
          border-t border-neutral-200
          pt-4 text-xs leading-relaxed text-muted
        ">
          <i
            className="bi bi-info-circle shrink-0 text-brand-ink"
            aria-hidden="true"
          />

          <p>
            Seluruh keputusan pendaftaran dan informasi
            resmi seleksi tetap mengacu pada ketentuan
            pemerintah melalui portal{" "}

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
