
"use client";

import { useMemo, useState } from "react";

/* ========================================
   CONFIGURATION
======================================== */

const PAGE_SIZE = 10;

const PENDIDIKAN = "S-1 Teknik Informatika";

const initialFilters = {
  jenisFormasi: "",
  instansi: "",
  jabatan: "",
  lokasi: "",
};

const fields = [
  {
    name: "instansi",
    label: "Instansi",
    icon: "bi-building",
    placeholder: "Cari instansi...",
  },
  {
    name: "jabatan",
    label: "Jabatan",
    icon: "bi-briefcase",
    placeholder: "Cari jabatan...",
  },
  {
    name: "lokasi",
    label: "Lokasi Penempatan",
    icon: "bi-geo-alt",
    placeholder: "Cari lokasi...",
  },
];

const inputClass = `
  h-11 w-full rounded-lg
  border border-neutral-200
  bg-white pl-10 pr-3 text-sm
  outline-none transition-colors
  placeholder:text-neutral-400
  focus:border-brand
  focus:ring-2 focus:ring-brand/10
  disabled:opacity-60
`;

const labelClass =
  "mb-1.5 block text-xs font-semibold";

/* ========================================
   FORMATTER
======================================== */

const formatNumber = (value) =>
  value == null
    ? "—"
    : new Intl.NumberFormat("id-ID").format(value);

function formatIPK(value) {
  if (value == null || value === "") return "—";

  const number = Number(value);

  return Number.isFinite(number)
    ? number.toLocaleString("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : String(value);
}

/* ========================================
   MAIN COMPONENT
======================================== */

export default function SearchFormasi() {
  const [filters, setFilters] =
    useState(initialFilters);

  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(false);

  const [searched, setSearched] = useState(false);

  const [error, setError] = useState("");

  const [page, setPage] = useState(1);

  const [sort, setSort] = useState("default");

  /* ========================================
     FILTER HANDLER
  ======================================== */

  function handleChange(event) {
    const { name, value } = event.target;

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleReset() {
    if (loading) return;

    setFilters({ ...initialFilters });
    setResults([]);
    setSearched(false);
    setError("");
    setPage(1);
    setSort("default");
  }

  /* ========================================
     SEARCH API
  ======================================== */

  async function handleSearch(event) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSearched(true);
    setResults([]);
    setPage(1);

    try {
      const params = new URLSearchParams({
        pendidikan: PENDIDIKAN,
      });

      Object.entries(filters).forEach(
        ([key, value]) => {
          if (value.trim()) {
            params.set(key, value.trim());
          }
        }
      );

      const response = await fetch(
        `/api/formasi?${params.toString()}`,
        {
          method: "GET",
          cache: "no-store",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          "Gagal mengambil data formasi. Silakan coba kembali."
        );
      }

      const data = await response.json();

      if (
        data.success === false ||
        !Array.isArray(data.result)
      ) {
        throw new Error(
          "Format data formasi tidak valid."
        );
      }

      setResults(
        data.result.filter(
          (item) =>
            item &&
            typeof item === "object"
        )
      );

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat mencari formasi."
      );

    } finally {
      setLoading(false);
    }
  }

  /* ========================================
     SORTING
  ======================================== */

  const sortedResults = useMemo(() => {
    const items = [...results];

    if (sort === "highest") {
      return items.sort(
        (a, b) =>
          Number(b.jumlah ?? 0) -
          Number(a.jumlah ?? 0)
      );
    }

    if (sort === "lowest") {
      return items.sort(
        (a, b) =>
          Number(a.jumlah ?? 0) -
          Number(b.jumlah ?? 0)
      );
    }

    if (sort === "name") {
      return items.sort((a, b) =>
        String(a.instansi ?? "").localeCompare(
          String(b.instansi ?? ""),
          "id"
        )
      );
    }

    return items;
  }, [results, sort]);

  /* ========================================
     PAGINATION
  ======================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(sortedResults.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex =
    (currentPage - 1) * PAGE_SIZE;

  const displayedResults = sortedResults.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const totalInstansi = new Set(
    results
      .map((item) => item.instansi)
      .filter(Boolean)
  ).size;

  /* ========================================
     ACTIVE FILTERS
  ======================================== */

  const activeFilters = Object.values(
    filters
  ).filter((value) => value.trim()).length;

  return (
    <section
      id="formasi"
      className="section-space scroll-mt-24 bg-white"
    >
      <div className="container-main">

        {/* HEADER */}
        <div className="mb-5 flex items-start justify-between gap-3">

          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Cari Formasi CASN
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Temukan formasi berdasarkan instansi,
              jabatan, dan lokasi penempatan.
            </p>
          </div>

          <div className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-lg bg-brand-soft
            text-xl text-brand-ink
          ">
            <i
              className="bi bi-search"
              aria-hidden="true"
            />
          </div>

        </div>

        {/* EDUCATION */}
        <div className="
          mb-3 flex items-center gap-2
          rounded-lg border border-brand/20
          bg-brand-soft px-3 py-2.5
        ">
          <i
            className="bi bi-mortarboard text-brand-ink"
            aria-hidden="true"
          />

          <span className="text-xs font-semibold text-brand-ink">
            {PENDIDIKAN}
          </span>

          <span className="ml-auto text-[10px] text-brand-ink">
            Kualifikasi Tetap
          </span>
        </div>

        {/* FILTER CARD */}
        <form
          onSubmit={handleSearch}
          className="rounded-xl border border-neutral-200 bg-white p-4"
        >

          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold">
              <i className="bi bi-sliders text-brand-ink" />
              Filter Pencarian
            </h3>

            <span className="text-xs text-muted">
              {activeFilters} filter aktif
            </span>
          </div>

          <fieldset
            disabled={loading}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >

            {/* JENIS SELEKSI */}
            <div>
              <label
                htmlFor="jenisFormasi"
                className={labelClass}
              >
                Jenis Seleksi
              </label>

              <div className="relative">
                <i
                  className="
                    bi bi-person-badge absolute
                    left-3 top-1/2
                    -translate-y-1/2
                    text-neutral-400
                  "
                  aria-hidden="true"
                />

                <select
                  id="jenisFormasi"
                  name="jenisFormasi"
                  value={filters.jenisFormasi}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">
                    Semua seleksi
                  </option>

                  <option value="CPNS">
                    CPNS
                  </option>

                  <option value="PPPK">
                    PPPK
                  </option>
                </select>
              </div>
            </div>

            {/* OTHER FILTERS */}
            {fields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className={labelClass}
                >
                  {field.label}
                </label>

                <div className="relative">
                  <i
                    className={`
                      bi ${field.icon}
                      absolute left-3 top-1/2
                      -translate-y-1/2
                      text-neutral-400
                    `}
                    aria-hidden="true"
                  />

                  <input
                    id={field.name}
                    name={field.name}
                    type="text"
                    autoComplete="off"
                    value={filters[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={inputClass}
                  />
                </div>
              </div>
            ))}

          </fieldset>

          {/* ACTION BUTTONS */}
          <div className="
            mt-4 flex flex-wrap items-center
            justify-between gap-3
            border-t border-neutral-100 pt-4
          ">

            <p className="text-xs text-muted">
              Filter dapat dikosongkan untuk
              menampilkan semua hasil yang tersedia.
            </p>

            <div className="flex w-full gap-2 sm:w-auto">

              <button
                type="button"
                onClick={handleReset}
                disabled={loading}
                className="
                  inline-flex h-10 flex-1
                  items-center justify-center
                  gap-2 rounded-lg
                  border border-neutral-200
                  px-4 text-xs font-semibold
                  transition-colors
                  hover:bg-neutral-50
                  disabled:opacity-50
                  sm:flex-none
                "
              >
                <i className="bi bi-arrow-counterclockwise" />
                Reset
              </button>

              <button
                type="submit"
                disabled={loading}
                className="
                  inline-flex h-10 flex-1
                  items-center justify-center
                  gap-2 rounded-lg bg-brand
                  px-5 text-xs font-semibold
                  text-on-brand
                  transition-colors
                  hover:bg-brand-hover
                  disabled:opacity-50
                  sm:flex-none
                "
              >
                {loading ? (
                  <>
                    <span
                      className="
                        h-3.5 w-3.5 animate-spin
                        rounded-full border-2
                        border-current border-r-transparent
                        motion-reduce:animate-none
                      "
                      aria-hidden="true"
                    />
                    Mencari...
                  </>
                ) : (
                  <>
                    <i className="bi bi-search" />
                    Cari Formasi
                  </>
                )}
              </button>

            </div>
          </div>

        </form>

        {/* RESULTS SECTION */}
        <div
          className="mt-5"
          aria-busy={loading}
        >

          {loading ? (

            <LoadingState />

          ) : error ? (

            <div
              role="alert"
              className="
                rounded-xl border border-red-200
                bg-red-50 p-6 text-center
              "
            >
              <i className="bi bi-exclamation-circle text-3xl text-red-500" />

              <h3 className="mt-3 text-sm font-semibold text-red-800">
                Pencarian Gagal
              </h3>

              <p className="mt-1 text-xs text-red-700">
                {error}
              </p>

              <button
                type="button"
                onClick={handleSearch}
                className="
                  mt-4 rounded-lg border
                  border-red-200 bg-white
                  px-4 py-2 text-xs
                  font-semibold text-red-700
                  hover:bg-red-100
                "
              >
                <i className="bi bi-arrow-repeat mr-1" />
                Coba Lagi
              </button>
            </div>

          ) : results.length === 0 ? (

            <EmptyState
              searched={searched}
              onReset={handleReset}
            />

          ) : (

            <>
              {/* RESULT STATISTICS */}
              <div className="mb-4 grid grid-cols-2 gap-2">

                <StatisticCard
                  label="Hasil Formasi"
                  value={formatNumber(results.length)}
                  icon="bi-briefcase"
                />

                <StatisticCard
                  label="Instansi Ditemukan"
                  value={formatNumber(totalInstansi)}
                  icon="bi-building"
                />

              </div>

              {/* RESULT TOOLBAR */}
              <div className="
                mb-3 flex flex-wrap items-center
                justify-between gap-3
              ">

                <div>
                  <h3 className="text-sm font-bold">
                    Hasil Pencarian
                  </h3>

                  <p
                    aria-live="polite"
                    className="mt-1 text-xs text-muted"
                  >
                    Menampilkan {startIndex + 1}–
                    {Math.min(
                      startIndex + PAGE_SIZE,
                      results.length
                    )}{" "}
                    dari {formatNumber(results.length)} hasil
                  </p>
                </div>

                <select
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value);
                    setPage(1);
                  }}
                  aria-label="Urutkan hasil pencarian"
                  className="
                    h-9 rounded-lg border
                    border-neutral-200 bg-white
                    px-3 text-xs outline-none
                    focus:border-brand
                  "
                >
                  <option value="default">
                    Urutan Default
                  </option>

                  <option value="highest">
                    Kuota Terbanyak
                  </option>

                  <option value="lowest">
                    Kuota Tersedikit
                  </option>

                  <option value="name">
                    Instansi A–Z
                  </option>
                </select>

              </div>

              {/* DESKTOP TABLE */}
              <div className="
                hidden overflow-x-auto rounded-xl
                border border-neutral-200 md:block
              ">
                <table className="
                  w-full min-w-[760px]
                  text-left text-xs
                ">

                  <thead className="border-b border-neutral-200 bg-neutral-50">
                    <tr>
                      {[
                        "No.",
                        "Instansi",
                        "Jabatan",
                        "Lokasi",
                        "Kuota",
                        "IPK Min.",
                      ].map((label, index) => (
                        <th
                          key={label}
                          scope="col"
                          className={`
                            px-3 py-3 font-semibold
                            ${index >= 4 ? "text-center" : ""}
                          `}
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-neutral-100">

                    {displayedResults.map((item, index) => (
                      <tr
                        key={`${item.id ?? "formasi"}-${startIndex + index}`}
                        className="transition-colors hover:bg-neutral-50"
                      >
                        <td className="px-3 py-4 text-muted">
                          {startIndex + index + 1}
                        </td>

                        <td className="px-3 py-4 font-semibold">
                          {item.instansi ?? "—"}
                        </td>

                        <td className="px-3 py-4 leading-relaxed">
                          {item.jabatan ?? "—"}
                        </td>

                        <td className="px-3 py-4 text-muted">
                          {item.lokasi ?? "—"}
                        </td>

                        <td className="px-3 py-4 text-center">
                          <span className="
                            inline-flex rounded-md
                            bg-brand-soft px-2.5 py-1
                            font-bold text-brand-ink
                          ">
                            {formatNumber(item.jumlah)}
                          </span>
                        </td>

                        <td className="px-3 py-4 text-center">
                          {formatIPK(item.ipkMin)}
                        </td>
                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>

              {/* MOBILE CARDS */}
              <div className="space-y-2 md:hidden">
                {displayedResults.map((item, index) => (
                  <FormasiCard
                    key={`${item.id ?? "formasi"}-${startIndex + index}`}
                    item={item}
                    number={startIndex + index + 1}
                  />
                ))}
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <Pagination
                  page={currentPage}
                  totalPages={totalPages}
                  onChange={setPage}
                />
              )}

            </>

          )}

        </div>

        {/* DISCLAIMER */}
        <div className="
          mt-4 flex items-start gap-2
          border-t border-neutral-200 pt-3
        ">
          <i
            className="bi bi-info-circle shrink-0 text-brand-ink"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-muted">
            Kuota formasi dapat mencakup beberapa
            kualifikasi pendidikan. Selalu verifikasi
            informasi melalui{" "}

            <a
              href="https://sscasn.bkn.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-ink hover:underline"
            >
              portal resmi SSCASN.
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}

/* ========================================
   STATISTIC CARD
======================================== */

function StatisticCard({
  label,
  value,
  icon,
}) {
  return (
    <div className="rounded-lg border border-neutral-200 p-3">

      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-muted">
          {label}
        </p>

        <i
          className={`bi ${icon} text-neutral-400`}
          aria-hidden="true"
        />
      </div>

      <p className="mt-1 text-2xl font-bold tabular-nums text-brand-ink">
        {value}
      </p>

    </div>
  );
}

/* ========================================
   MOBILE FORMASI CARD
======================================== */

function FormasiCard({ item, number }) {
  return (
    <article className="
      rounded-xl border border-neutral-200
      bg-white p-3 transition-colors
      hover:border-brand
    ">

      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0 flex-1">

          <p className="mb-1 text-[10px] text-muted">
            Formasi #{number}
          </p>

          <h4 className="text-sm font-bold leading-relaxed">
            {item.instansi ?? "—"}
          </h4>

          <p className="mt-1 text-xs font-medium leading-relaxed text-brand-ink">
            {item.jabatan ?? "—"}
          </p>

        </div>

        <div className="
          min-w-[58px] shrink-0 rounded-lg
          bg-brand-soft px-3 py-2 text-center
        ">
          <p className="text-lg font-bold text-brand-ink">
            {formatNumber(item.jumlah)}
          </p>

          <p className="text-[10px] text-brand-ink">
            Kuota
          </p>
        </div>

      </div>

      <div className="
        mt-3 space-y-2 border-t
        border-neutral-100 pt-3
      ">

        <div className="flex items-start gap-2 text-xs text-muted">
          <i className="bi bi-geo-alt shrink-0 text-brand-ink" />

          <span>
            {item.lokasi ?? "Lokasi belum tersedia"}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted">
          <i className="bi bi-mortarboard text-brand-ink" />

          <span>
            IPK minimal{" "}

            <strong className="text-foreground">
              {formatIPK(item.ipkMin)}
            </strong>
          </span>
        </div>

      </div>

    </article>
  );
}

/* ========================================
   LOADING SKELETON
======================================== */

function LoadingState() {
  return (
    <div
      role="status"
      className="space-y-3"
    >
      <div className="flex items-center gap-2 text-xs text-muted">
        <i className="
          bi bi-arrow-repeat animate-spin
          text-brand-ink motion-reduce:animate-none
        " />

        Mengambil data formasi...
      </div>

      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="
            animate-pulse rounded-xl
            border border-neutral-200 p-4
            motion-reduce:animate-none
          "
        >
          <div className="flex justify-between gap-4">

            <div className="flex-1 space-y-3">
              <div className="h-3 w-1/2 rounded bg-neutral-200" />

              <div className="h-3 w-3/4 rounded bg-neutral-100" />

              <div className="h-2 w-1/3 rounded bg-neutral-100" />
            </div>

            <div className="h-12 w-14 rounded-lg bg-brand-soft" />

          </div>
        </div>
      ))}
    </div>
  );
}

/* ========================================
   EMPTY STATE
======================================== */

function EmptyState({
  searched,
  onReset,
}) {
  return (
    <div className="
      rounded-xl border border-dashed
      border-neutral-200 px-4 py-10
      text-center
    ">

      <div className="
        mx-auto flex h-14 w-14
        items-center justify-center
        rounded-xl bg-brand-soft
        text-2xl text-brand-ink
      ">
        <i
          className={
            searched
              ? "bi bi-folder2-open"
              : "bi bi-search"
          }
          aria-hidden="true"
        />
      </div>

      <h3 className="mt-4 text-sm font-bold">
        {searched
          ? "Formasi Tidak Ditemukan"
          : "Temukan Formasi Pilihan Anda"}
      </h3>

      <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-muted">
        {searched
          ? "Tidak ada formasi yang sesuai dengan filter pencarian. Coba gunakan kata kunci lainnya."
          : "Gunakan filter instansi, jabatan, atau lokasi untuk mencari formasi S-1 Teknik Informatika."}
      </p>

      {searched && (
        <button
          type="button"
          onClick={onReset}
          className="
            mt-4 rounded-lg bg-brand-soft
            px-4 py-2 text-xs font-semibold
            text-brand-ink hover:bg-brand/20
          "
        >
          <i className="bi bi-arrow-counterclockwise mr-1" />
          Reset Pencarian
        </button>
      )}

    </div>
  );
}

/* ========================================
   PAGINATION
======================================== */

function Pagination({
  page,
  totalPages,
  onChange,
}) {
  const pages = [...new Set([
    1,
    page - 1,
    page,
    page + 1,
    totalPages,
  ])]
    .filter(
      (number) =>
        number >= 1 && number <= totalPages
    )
    .sort((a, b) => a - b);

  return (
    <nav
      aria-label="Navigasi halaman hasil"
      className="
        mt-4 flex flex-wrap items-center
        justify-between gap-3
      "
    >

      <p className="text-xs text-muted">
        Halaman {page} dari {totalPages}
      </p>

      <div className="flex flex-wrap items-center gap-1">

        <button
          type="button"
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
          aria-label="Halaman sebelumnya"
          className="
            flex h-8 w-8 items-center
            justify-center rounded-md
            border border-neutral-200
            text-xs hover:bg-brand-soft
            disabled:opacity-40
          "
        >
          <i className="bi bi-chevron-left" />
        </button>

        {pages.map((number, index) => (
          <div
            key={number}
            className="flex items-center gap-1"
          >

            {index > 0 &&
              number - pages[index - 1] > 1 && (
                <span className="px-1 text-xs text-muted">
                  ...
                </span>
              )}

            <button
              type="button"
              onClick={() => onChange(number)}
              aria-label={`Halaman ${number}`}
              aria-current={
                page === number ? "page" : undefined
              }
              className={`
                flex h-8 min-w-8 items-center
                justify-center rounded-md px-2
                text-xs font-semibold transition-colors
                ${
                  page === number
                    ? "bg-brand text-on-brand"
                    : "border border-neutral-200 hover:bg-brand-soft"
                }
              `}
            >
              {number}
            </button>

          </div>
        ))}

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Halaman berikutnya"
          className="
            flex h-8 w-8 items-center
            justify-center rounded-md
            border border-neutral-200
            text-xs hover:bg-brand-soft
            disabled:opacity-40
          "
        >
          <i className="bi bi-chevron-right" />
        </button>

      </div>
    </nav>
  );
}
