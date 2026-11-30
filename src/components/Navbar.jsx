
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/* ========================================
   EXTERNAL LOGO
======================================== */

const LOGO_URL =
  process.env.NEXT_PUBLIC_LOGO_URL ||
  "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/bank2.svg";

/* ========================================
   NAVIGATION
======================================== */

const links = [
  { href: "/", label: "Home" },
  { href: "/timeline", label: "Timeline" },
  { href: "/jabatan", label: "Jabatan" },
  { href: "/information", label: "Information" },
  { href: "/dasar-web", label: "Dasar Web" },
  { href: "/contact", label: "Contact" },
];

/* ========================================
   DATE & TIME FORMATTER
======================================== */

const timeFormatter = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  weekday: "long",
  day: "numeric",
  month: "short",
  year: "numeric",
});

const shortDateFormatter = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  day: "numeric",
  month: "short",
  year: "numeric",
});

/* ========================================
   MAIN NAVBAR
======================================== */

export default function Navbar() {
  const pathname = usePathname();

  return (
    <Header
      key={pathname}
      pathname={pathname}
    />
  );
}

/* ========================================
   HEADER
======================================== */

function Header({ pathname }) {
  const [open, setOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  function isActive(href) {
    return (
      pathname === href ||
      (href !== "/" && pathname?.startsWith(`${href}/`))
    );
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-neutral-200
        bg-white font-sans
      "
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMenu();
        }
      }}
    >
      <div
        className="
          container-main flex h-16
          items-center justify-between
          gap-3 lg:gap-5
        "
      >

        {/* EXTERNAL LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="CASN Tracker 2026 - Home"
          className="flex shrink-0 items-center"
        >
          {!logoError ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={LOGO_URL}
              alt="Logo CASN Tracker"
              width={40}
              height={40}
              onError={() => setLogoError(true)}
              className="
                h-10 w-auto max-w-[140px]
                object-contain
              "
            />
          ) : (
            <div
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-lg bg-brand-soft
                text-xl text-brand-ink
              "
            >
              <i
                className="bi bi-bank2"
                aria-hidden="true"
              />
            </div>
          )}
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Navigasi utama"
          className="
            hidden flex-1 items-center
            justify-center gap-5 xl:flex
          "
        >
          {links.map(({ href, label }) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`
                  relative whitespace-nowrap py-2
                  text-sm font-medium transition-colors
                  ${
                    active
                      ? "text-brand-ink"
                      : "text-neutral-500 hover:text-brand-ink"
                  }
                `}
              >
                {label}

                {active && (
                  <span
                    className="
                      absolute inset-x-0 bottom-0
                      h-0.5 rounded-full bg-brand
                    "
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT SIDE */}
        <div
          className="
            ml-auto flex shrink-0
            items-center gap-3
          "
        >

          {/* REALTIME CLOCK */}
          <RealtimeClock />

          {/* SEPARATOR */}
          <div
            className="
              hidden h-7 w-px
              bg-neutral-200 sm:block xl:hidden
            "
            aria-hidden="true"
          />

          {/* MOBILE HAMBURGER */}
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() =>
              setOpen((previous) => !previous)
            }
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-lg border border-neutral-200
              text-xl text-foreground
              transition-colors
              hover:border-brand
              hover:bg-brand-soft
              xl:hidden
            "
          >
            <i
              className={
                open ? "bi bi-x-lg" : "bi bi-list"
              }
              aria-hidden="true"
            />
          </button>

        </div>

      </div>

      {/* MOBILE NAVIGATION */}
      <nav
        id="mobile-navigation"
        aria-label="Navigasi seluler"
        className={`
          absolute inset-x-0 top-full
          max-h-[calc(100dvh-4rem)]
          overflow-y-auto
          border-b border-neutral-200
          bg-white shadow-sm xl:hidden
          ${open ? "block" : "hidden"}
        `}
      >
        <div className="container-main flex flex-col gap-1 py-3">

          {links.map(({ href, label }) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={`
                  flex items-center justify-between
                  rounded-lg px-3 py-3
                  text-sm font-medium
                  transition-colors
                  ${
                    active
                      ? "bg-brand-soft text-brand-ink"
                      : "text-foreground hover:bg-neutral-50"
                  }
                `}
              >
                {label}

                {active && (
                  <i
                    className="bi bi-chevron-right text-xs"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}

        </div>
      </nav>

    </header>
  );
}

/* ========================================
   REALTIME CLOCK COMPONENT
======================================== */

function RealtimeClock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    function updateClock() {
      setNow(new Date());
    }

    updateClock();

    const timer = setInterval(
      updateClock,
      1000
    );

    return () => clearInterval(timer);
  }, []);

  const time = now
    ? timeFormatter.format(now).replace(/\./g, ":")
    : "--:--:--";

  const fullDate = now
    ? dateFormatter.format(now)
    : "Memuat tanggal...";

  const shortDate = now
    ? shortDateFormatter.format(now)
    : "—";

  return (
    <div
      className="
        flex shrink-0 items-center
        gap-2.5 whitespace-nowrap
      "
      title="Waktu Indonesia Barat (UTC+7)"
    >

      {/* CLOCK ICON */}
      <div
        className="
          hidden h-9 w-9 shrink-0
          items-center justify-center
          rounded-lg bg-brand-soft
          text-brand-ink sm:flex
        "
      >
        <i
          className="bi bi-clock text-base"
          aria-hidden="true"
        />
      </div>

      {/* DATE AND TIME */}
      <div className="flex flex-col gap-0.5">

        <div className="flex items-center gap-1.5">

          {/* LIVE INDICATOR */}
          <span
            className="
              relative flex h-1.5 w-1.5
            "
            aria-hidden="true"
          >
            <span
              className="
                absolute inline-flex h-full w-full
                animate-ping rounded-full
                bg-green-400 opacity-75
                motion-reduce:animate-none
              "
            />

            <span
              className="
                relative inline-flex h-1.5 w-1.5
                rounded-full bg-green-500
              "
            />
          </span>

          {/* REALTIME TIME */}
          <time
            dateTime={now?.toISOString()}
            className="
              text-xs font-bold tabular-nums
              text-brand-ink sm:text-sm
            "
          >
            {time}
          </time>

          <span
            className="
              text-[10px] font-semibold
              text-muted
            "
          >
            WIB
          </span>

        </div>

        {/* DESKTOP DATE */}
        <span
          className="
            hidden text-[10px]
            text-muted sm:block
          "
        >
          {fullDate}
        </span>

        {/* MOBILE DATE */}
        <span
          className="
            text-[10px] text-muted
            sm:hidden
          "
        >
          {shortDate}
        </span>

      </div>

    </div>
  );
}
