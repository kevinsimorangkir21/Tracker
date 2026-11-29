
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Timeline", href: "/timeline" },
  { label: "Jabatan", href: "/jabatan" },
  { label: "Information", href: "/information" },
  { label: "Dasar Web", href: "/dasar-web" },
  { label: "Contact", href: "/contact" },
];

const resources = [
  {
    label: "Portal SSCASN",
    href: "https://sscasn.bkn.go.id",
  },
  {
    label: "Badan Kepegawaian Negara",
    href: "https://www.bkn.go.id",
  },
  {
    label: "Kementerian PANRB",
    href: "https://www.menpan.go.id",
  },
];

const socials = [
  {
    label: "LinkedIn",
    icon: "bi-linkedin",
    href: "https://www.linkedin.com/in/kevinsimorangkir/",
  },
  {
    label: "GitHub",
    icon: "bi-github",
    href: "https://github.com/kevinsimorangkir21/",
  },
  {
    label: "Instagram",
    icon: "bi-instagram",
    href: "https://www.instagram.com/kvinsimorangkir/",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="container-main py-6">

        {/* MAIN FOOTER */}
        <div className="
          grid grid-cols-1 gap-6
          sm:grid-cols-2
          lg:grid-cols-[1.5fr_1fr_1fr]
        ">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2"
            >
              <div className="
                flex h-9 w-9 items-center
                justify-center rounded-lg
                bg-brand-soft text-lg text-brand-ink
              ">
                <i className="bi bi-bank2" />
              </div>

              <span className="text-base font-bold tracking-tight">
                CASN Tracker{" "}
                <span className="text-brand-ink">2026</span>
              </span>
            </Link>

            <p className="
              mt-3 max-w-sm text-sm
              leading-relaxed text-muted
            ">
              Platform independen untuk mencari dan memantau
              formasi CASN 2026 khusus kualifikasi pendidikan
              S-1 Teknik Informatika.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="mt-4 flex items-center gap-2">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex h-9 w-9 items-center
                    justify-center rounded-lg
                    border border-neutral-200
                    text-base text-neutral-500
                    transition-colors
                    hover:border-brand
                    hover:bg-brand-soft
                    hover:text-brand-ink
                  "
                >
                  <i
                    className={`bi ${item.icon}`}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">
              Navigasi
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    text-sm text-neutral-500
                    transition-colors hover:text-brand-ink
                  "
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* OFFICIAL RESOURCES */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">
              Tautan Resmi
            </h3>

            <div className="flex flex-col gap-2">
              {resources.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    text-sm text-neutral-500
                    transition-colors hover:text-brand-ink
                  "
                >
                  {item.label}

                  <i
                    className="bi bi-arrow-up-right text-[10px]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* DISCLAIMER */}
        <div className="
          mt-5 flex items-start gap-2
          rounded-lg bg-neutral-50
          px-3 py-3 text-xs
          leading-relaxed text-muted
        ">
          <i className="bi bi-info-circle shrink-0 text-brand-ink" />

          <p>
            CASN Tracker 2026 bukan situs resmi pemerintah
            dan tidak berafiliasi dengan BKN maupun instansi
            pemerintah. Selalu verifikasi informasi melalui
            portal resmi SSCASN.
          </p>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="
          mt-4 flex flex-col gap-2
          border-t border-neutral-200 pt-4
          text-xs text-neutral-500
          sm:flex-row sm:items-center
          sm:justify-between
        ">
          <span>
            © {new Date().getFullYear()} Kevin Simorangkir.
            All rights reserved.
          </span>

          <span>
            CASN Tracker 2026 · v1.0.0
          </span>
        </div>

      </div>
    </footer>
  );
}
