
import Link from "next/link";

/* ========================================
   EXTERNAL LOGO
======================================== */

const LOGO_URL =
  process.env.NEXT_PUBLIC_LOGO_URL ||
  "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/bank2.svg";

const VERSION = "1.0.0";

/* ========================================
   NAVIGATION
======================================== */

const navigation = [
  { label: "Home", href: "/" },
  { label: "Timeline", href: "/timeline" },
  { label: "Jabatan", href: "/jabatan" },
  { label: "Information", href: "/information" },
  { label: "Dasar Web", href: "/dasar-web" },
  { label: "Contact", href: "/contact" },
];

/* ========================================
   OFFICIAL RESOURCES
======================================== */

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
  {
    label: "JDIH Kementerian PANRB",
    href: "https://jdih.menpan.go.id",
  },
];

/* ========================================
   SOCIAL MEDIA
======================================== */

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
    href: "https://www.instagram.com/kevsrk_/",
  },
];

/* ========================================
   MAIN FOOTER
======================================== */

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white font-sans">
      <div className="container-main py-6 lg:py-8">

        {/* MAIN FOOTER */}
        <div
          className="
            grid grid-cols-2 gap-x-5 gap-y-6
            lg:grid-cols-[1.5fr_0.8fr_1fr_1fr]
          "
        >

          {/* BRAND */}
          <div className="col-span-2 lg:col-span-1">

            <Link
              href="/"
              aria-label="CASN Tracker 2026 - Home"
              className="inline-flex items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LOGO_URL}
                alt="Logo CASN Tracker"
                width={44}
                height={44}
                loading="lazy"
                className="
                  h-11 w-auto max-w-[150px]
                  object-contain
                "
              />
            </Link>

            <p
              className="
                mt-3 max-w-sm text-xs
                leading-relaxed text-muted
              "
            >
              Platform independen untuk mencari,
              memantau, dan memahami formasi CASN
              2026 khusus kualifikasi pendidikan
              S-1 Teknik Informatika.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="mt-4 flex items-center gap-2">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex h-9 w-9 items-center
                    justify-center rounded-lg
                    border border-neutral-200
                    text-sm text-neutral-500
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
            <h3 className="mb-3 text-sm font-bold">
              Navigasi
            </h3>

            <nav
              aria-label="Navigasi footer"
              className="flex flex-col gap-2.5"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    w-fit text-xs text-muted
                    transition-colors
                    hover:text-brand-ink
                  "
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* OFFICIAL RESOURCES */}
          <div>
            <h3 className="mb-3 text-sm font-bold">
              Tautan Resmi
            </h3>

            <div className="flex flex-col gap-2.5">
              {resources.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex w-fit items-start
                    gap-2 text-xs text-muted
                    transition-colors
                    hover:text-brand-ink
                  "
                >
                  <span>{item.label}</span>

                  <i
                    className="
                      bi bi-arrow-up-right
                      mt-0.5 shrink-0 text-[9px]
                    "
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-3 text-sm font-bold">
              Hubungi Kami
            </h3>

            <p className="text-xs leading-relaxed text-muted">
              Menemukan kesalahan data atau memiliki
              informasi formasi terbaru?
            </p>

            <a
              href="mailto:mastercamp436@gmail.com"
              className="
                mt-3 flex items-start gap-2
                break-all text-xs font-medium
                text-brand-ink hover:underline
              "
            >
              <i
                className="bi bi-envelope shrink-0"
                aria-hidden="true"
              />

              mastercamp436@gmail.com
            </a>

            <Link
              href="/contact"
              className="
                mt-3 inline-flex items-center
                gap-2 rounded-lg
                border border-brand/30
                bg-brand-soft px-3 py-2
                text-xs font-semibold text-brand-ink
                transition-colors
                hover:border-brand
                hover:bg-brand/20
              "
            >
              Kirim Masukan

              <i
                className="bi bi-arrow-up-right"
                aria-hidden="true"
              />
            </Link>
          </div>

        </div>

        {/* DISCLAIMER */}
        <div
          className="
            mt-6 flex items-start gap-3
            rounded-lg border border-neutral-200
            bg-neutral-50 p-3
          "
        >
          <div
            className="
              flex h-8 w-8 shrink-0
              items-center justify-center
              rounded-lg bg-brand-soft
              text-brand-ink
            "
          >
            <i
              className="bi bi-info-circle"
              aria-hidden="true"
            />
          </div>

          <div>
            <h4 className="text-xs font-semibold">
              Disclaimer
            </h4>

            <p
              className="
                mt-1 text-[11px]
                leading-relaxed text-muted
              "
            >
              CASN Tracker 2026 merupakan platform
              independen dan bukan situs resmi
              pemerintah. Informasi yang disajikan
              bersifat referensi dan dapat berubah
              sewaktu-waktu. Selalu verifikasi
              persyaratan, jadwal, dan formasi melalui{" "}

              <a
                href="https://sscasn.bkn.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  font-semibold text-brand-ink
                  hover:underline
                "
              >
                portal resmi SSCASN.
              </a>
            </p>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div
          className="
            mt-5 flex flex-col gap-3
            border-t border-neutral-200 pt-4
            text-[11px] text-muted
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >

          {/* COPYRIGHT */}
          <div>
            <p>
              © {new Date().getFullYear()} CASN Tracker.
              All rights reserved.
            </p>

            <p className="mt-1">
              Developed by{" "}

              <a
                href="https://www.instagram.com/kevsrk_/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  font-semibold text-brand-ink
                  hover:underline
                "
              >
                Kevin Simorangkir
              </a>
            </p>
          </div>

          {/* VERSION */}
          <div className="flex items-center gap-3">

            <span className="flex items-center gap-1.5">
              <i
                className="bi bi-code-slash text-brand-ink"
                aria-hidden="true"
              />

              Version {VERSION}
            </span>

            <span
              className="h-3 w-px bg-neutral-200"
              aria-hidden="true"
            />

            <span className="flex items-center gap-1.5">
              <i
                className="bi bi-geo-alt text-brand-ink"
                aria-hidden="true"
              />

              Indonesia
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
}
