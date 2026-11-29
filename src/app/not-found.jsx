"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-svh items-center justify-center bg-white px-4">
      <div className="w-full max-w-md text-center">

        {/* ICON */}
        <div className="
          mx-auto mb-4 flex h-12 w-12
          items-center justify-center
          rounded-xl bg-brand-soft
          text-2xl text-brand-ink
        ">
          <i className="bi bi-exclamation-circle" />
        </div>

        {/* ERROR CODE */}
        <h1 className="
          text-[96px] font-bold leading-none
          tracking-[-0.06em] text-brand
          md:text-[120px]
        ">
          404
        </h1>

        {/* TITLE */}
        <h2 className="mt-3 text-2xl font-bold tracking-tight">
          Halaman Tidak Ditemukan
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Halaman yang Anda cari tidak tersedia,
          telah dipindahkan, atau tidak ditemukan.
        </p>

        {/* ACTION */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">

          <button
            type="button"
            onClick={() => router.back()}
            className="btn btn-secondary"
          >
            <i className="bi bi-arrow-left" />
            Kembali
          </button>

          <Link href="/" className="btn btn-primary">
            <i className="bi bi-house-door" />
            Beranda
          </Link>

        </div>

        {/* FOOTNOTE */}
        <p className="mt-6 text-xs text-neutral-400">
          CASN Tracker 2026 · Error 404
        </p>

      </div>
    </div>
  );
}