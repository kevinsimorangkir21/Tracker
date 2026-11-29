
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/timeline", label: "Timeline" },
  { href: "/jabatan", label: "Jabatan" },
  { href: "/information", label: "Information" },
  { href: "/dasar-web", label: "Dasar Web" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return <Header key={pathname} pathname={pathname} />;
}

function Header({ pathname }) {
  const [open, setOpen] = useState(false);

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
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="
        container-main flex h-16
        items-center justify-between gap-4
      ">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="CASN Tracker 2026 - Home"
          className="flex shrink-0 items-center gap-2"
        >
          <div className="
            flex h-9 w-9 items-center
            justify-center rounded-lg
            bg-brand-soft text-lg text-brand-ink
          ">
            <i className="bi bi-bank2" aria-hidden="true" />
          </div>

          <span className="
            text-base font-bold
            tracking-tight text-foreground
          ">
            CASN Tracker{" "}
            <span className="text-brand-ink">
              2026
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 lg:flex"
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
                  <span className="
                    absolute inset-x-0 bottom-0
                    h-0.5 rounded-full bg-brand
                  " />
                )}
              </Link>
            );
          })}
        </nav>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((previous) => !previous)}
          className="
            flex h-10 w-10 items-center
            justify-center rounded-lg
            border border-neutral-200
            text-xl text-foreground
            transition-colors
            hover:bg-neutral-50 lg:hidden
          "
        >
          <i
            className={open ? "bi bi-x-lg" : "bi bi-list"}
            aria-hidden="true"
          />
        </button>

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
          bg-white lg:hidden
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
                  rounded-lg px-3 py-2.5
                  text-sm font-medium transition-colors
                  ${
                    active
                      ? "bg-brand-soft text-brand-ink"
                      : "text-foreground hover:bg-neutral-50"
                  }
                `}
              >
                {label}
              </Link>
            );
          })}

        </div>
      </nav>

    </header>
  );
}
