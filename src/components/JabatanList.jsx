"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { instansi as initialInstansi } from "@/data/instansi";
import InstansiLogo from "@/components/InstansiLogo";
import UpdateToast from "@/components/UpdateToast";
import useInstansiSync from "@/hooks/useInstansiSync";

const formatNumber = (value) =>
  value == null
    ? "—"
    : new Intl.NumberFormat("id-ID").format(value);

export default function JabatanList() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name");

  const {
    data: instansi,
    notification,
    setNotification,
    isSyncing,
    lastSync,
    syncError,
  } = useInstansiSync(initialInstansi, 15000);

  /* ========================================
     FILTER & SORT
  ======================================== */

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return instansi
      .filter((item) => {
        if (
          typeof item?.nama !== "string" ||
          !Array.isArray(item.posisi)
        ) {
          console.warn(
            "Struktur data instansi tidak valid:",
            item
          );

          return false;
        }

        const namaInstansi = item.nama.toLowerCase();

        const matchPosition = item.posisi.some(
          (position) =>
            String(position?.nama ?? "")
              .toLowerCase()
              .includes(keyword)
        );

        return (
          namaInstansi.includes(keyword) ||
          matchPosition
        );
      })
      .sort((a, b) => {
        if (sort === "highest") {
          return (
            (b.totalKebutuhan ?? 0) -
            (a.totalKebutuhan ?? 0)
          );
        }

        if (sort === "lowest") {
          return (
            (a.totalKebutuhan ?? 0) -
            (b.totalKebutuhan ?? 0)
          );
        }

        return a.nama.localeCompare(b.nama, "id");
      });
  }, [query, sort, instansi]);

  /* ========================================
     STATISTICS
  ======================================== */

  const totalPosisi = instansi.reduce(
    (sum, item) => sum + (item?.posisi?.length ?? 0),
    0
  );

  const totalKebutuhan = instansi.reduce(
    (sum, item) => sum + (item?.totalKebutuhan ?? 0),
    0
  );

  /* ========================================
     INSTANSI KEBUTUHAN TERBANYAK
  ======================================== */

  const highestInstansi = useMemo(() => {
    return instansi.reduce((highest, item) => {
      if (
        typeof item?.nama !== "string" ||
        !Array.isArray(item.posisi) ||
        item.posisi.length === 0 ||
        item.eligible === false ||
        item.status === "pending-verification" ||
        !Number.isFinite(item.totalKebutuhan) ||
        item.totalKebutuhan <= 0
      ) {
        return highest;
      }

      if (
        !highest ||
        item.totalKebutuhan > highest.totalKebutuhan
      ) {
        return item;
      }

      return highest;
    }, null);
  }, [instansi]);

  const statistics = [
    {
      label: "Total Instansi",
      value: instansi.length,
      icon: "bi-building",
    },
    {
      label: "Total Jabatan",
      value: totalPosisi,
      icon: "bi-briefcase",
    },
    {
      label: "Total Kebutuhan",
      value: totalKebutuhan,
      icon: "bi-people",
    },
  ];

  return (
    <section className="section-space bg-white">
      <div className="container-main">

        {/* HEADER */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Daftar Jabatan
            </h1>

            <p className="mt-2 text-sm text-muted">
              Formasi CASN 2026 khusus S-1 Teknik Informatika.
            </p>
          </div>

          {/* AUTO SYNC STATUS */}
          <div className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                syncError
                  ? "bg-red-500"
                  : isSyncing
                    ? "animate-pulse bg-amber-500"
                    : lastSync
                      ? "bg-green-500"
                      : "bg-neutral-400"
              }`}
            />

            <div>
              <p className="text-[11px] font-semibold">
                {syncError
                  ? "Sync Failed"
                  : isSyncing
                    ? "Syncing..."
                    : lastSync
                      ? "Auto Sync Active"
                      : "Initializing..."}
              </p>
              <p className="mt-0.5 text-[10px] text-muted">
                {lastSync
                  ? `Last sync: ${lastSync.toLocaleTimeString("id-ID")}`
                  : "Checking updates"}
              </p>
            </div>

            <i
              aria-hidden="true"
              className={`bi bi-arrow-repeat text-sm text-muted ${
                isSyncing ? "animate-spin" : ""
              }`}
            />
          </div>
        </div>

        {/* STATISTICS */}
        <div className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">

          {statistics.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-neutral-200 bg-white p-3"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs text-muted">
                  {item.label}
                </p>

                <i
                  className={`bi ${item.icon} text-sm text-neutral-400`}
                />
              </div>

              <p className="text-2xl font-bold text-brand-ink">
                {formatNumber(item.value)}
              </p>
            </div>
          ))}

          {/* HIGHEST QUOTA CARD */}
          <div className="rounded-lg border border-brand/40 bg-brand-soft p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-brand-ink">
                Kebutuhan Terbanyak
              </p>

              <i className="bi bi-trophy-fill text-sm text-brand-ink" />
            </div>

            <p className="text-2xl font-bold text-brand-ink">
              {formatNumber(
                highestInstansi?.totalKebutuhan
              )}
            </p>

            {highestInstansi ? (
              <Link
                href={`/jabatan/${highestInstansi.slug}`}
                className="mt-2 flex items-start justify-between gap-2 text-xs font-semibold text-brand-ink hover:underline"
              >
                <span className="leading-relaxed">
                  {highestInstansi.nama}
                </span>

                <i className="bi bi-arrow-up-right shrink-0" />
              </Link>
            ) : (
              <p className="mt-2 text-xs text-muted">
                Belum ada data kebutuhan.
              </p>
            )}
          </div>

        </div>

        {/* SEARCH & SORT */}
        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />

            <input
              type="search"
              aria-label="Cari instansi atau jabatan"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari instansi atau jabatan..."
              className="h-11 w-full rounded-lg border border-neutral-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-brand"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Urutkan instansi"
            className="h-11 rounded-lg border border-neutral-200 bg-white px-3 text-sm outline-none focus:border-brand"
          >
            <option value="name">
              Nama Instansi (A–Z)
            </option>

            <option value="highest">
              Kebutuhan Terbanyak
            </option>

            <option value="lowest">
              Kebutuhan Tersedikit
            </option>
          </select>
        </div>

        <p className="mb-3 text-xs text-muted">
          Menampilkan {filtered.length} dari{" "}
          {instansi.length} instansi
        </p>

        {/* CARD GRID */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const isHighest =
              highestInstansi?.id === item.id;

            return (
              <article
                key={item.id}
                className={`flex flex-col rounded-xl border bg-white p-4 transition-colors hover:border-brand ${
                  isHighest
                    ? "border-brand"
                    : "border-neutral-200"
                }`}
              >

                {/* HIGHEST LABEL */}
                {isHighest && (
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-soft px-2.5 py-1 text-[10px] font-semibold text-brand-ink">
                      <i className="bi bi-trophy-fill" />
                      Kebutuhan Terbanyak
                    </span>
                  </div>
                )}

                {/* LOGO & NAME */}
                <div className="mb-3 flex items-center gap-3">
                  <InstansiLogo
                    nama={item.nama}
                    logoUrl={item.logoUrl}
                  />

                  <div className="min-w-0">
                    <h2 className="text-sm font-bold">
                      {item.nama}
                    </h2>

                    <p className="mt-1 text-xs text-muted">
                      {item.seleksi} ·{" "}
                      {item.posisi.length} posisi
                    </p>
                  </div>
                </div>

                {/* POSITIONS */}
                <div className="flex-1 border-y border-neutral-200 py-3">
                  <p className="mb-2 text-xs font-semibold text-muted">
                    POSISI TERSEDIA
                  </p>

                  {item.status === "pending-verification" ? (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                      <p className="text-xs font-semibold text-amber-800">
                        <i className="bi bi-hourglass-split mr-1" />
                        Menunggu Verifikasi
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-amber-700">
                        Rincian kualifikasi pendidikan dan
                        lokasi penempatan belum tersedia.
                      </p>
                    </div>
                  ) : item.posisi.length > 0 ? (
                    <div className="space-y-2">
                      {item.posisi.map((position) => (
                        <div
                          key={position.id}
                          className="flex items-start justify-between gap-3"
                        >
                          <span className="text-xs leading-relaxed">
                            {position.nama}
                          </span>

                          <span className="shrink-0 text-sm font-bold text-brand-ink">
                            {formatNumber(position.jumlah)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-lg bg-neutral-50 p-3">
                      <p className="text-xs font-semibold text-neutral-600">
                        <i className="bi bi-info-circle mr-1" />
                        Formasi Tidak Tersedia
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        Tidak terdapat formasi yang
                        menerima S-1 Teknik Informatika.
                      </p>
                    </div>
                  )}
                </div>

                {/* QUOTA */}
                <div className="space-y-2 py-3">

                  <div className="flex justify-between text-xs">
                    <span className="text-muted">
                      Umum
                    </span>

                    <span className="font-semibold">
                      {formatNumber(item.totalUmum)}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs">
                    <span className="text-muted">
                      Disabilitas
                    </span>

                    <span className="font-semibold">
                      {formatNumber(
                        item.totalDisabilitas
                      )}
                    </span>
                  </div>

                  {(item.totalCumLaude == null ||
                    item.totalCumLaude > 0) && (
                    <div className="flex justify-between text-xs">
                      <span className="text-muted">
                        Cum Laude
                      </span>

                      <span className="font-semibold">
                        {formatNumber(
                          item.totalCumLaude
                        )}
                      </span>
                    </div>
                  )}

                  {(item.totalPapua == null ||
                    item.totalPapua > 0) && (
                    <div className="flex justify-between text-xs">
                      <span className="text-muted">
                        Putra/Putri Papua
                      </span>

                      <span className="font-semibold">
                        {formatNumber(item.totalPapua)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between border-t border-neutral-100 pt-2">
                    <span className="text-xs text-muted">
                      Total Kebutuhan
                    </span>

                    <span className="text-xl font-bold text-brand-ink">
                      {formatNumber(
                        item.totalKebutuhan
                      )}
                    </span>
                  </div>

                </div>

                {/* DETAIL */}
                <Link
                  href={`/jabatan/${item.slug}`}
                  className="flex items-center justify-between rounded-lg bg-brand-soft px-3 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand/20"
                >
                  Lihat Detail

                  <i className="bi bi-arrow-right" />
                </Link>

              </article>
            );
          })}
        </div>

        {/* EMPTY STATE */}
        {filtered.length === 0 && (
          <div className="py-8 text-center">
            <i className="bi bi-search text-3xl text-neutral-300" />

            <p className="mt-2 text-sm text-muted">
              Instansi atau jabatan tidak ditemukan.
            </p>
          </div>
        )}

        {/* DISCLAIMER */}
        <p className="mt-4 text-xs text-muted">
          <i className="bi bi-info-circle mr-1" />
          Data mencakup instansi yang sudah dihimpun.
          Kuota jabatan dapat mencakup beberapa
          kualifikasi pendidikan.
          Selalu verifikasi melalui SSCASN.
        </p>

      </div>

      <UpdateToast
        notification={notification}
        onClose={() => setNotification(null)}
      />
    </section>
  );
}
