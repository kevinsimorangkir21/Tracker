
"use client";

import { useState } from "react";

const initialFilters = {
  jenisFormasi: "",
  instansi: "",
  jabatan: "",
  lokasi: "",
};

const inputClass = `
  w-full rounded-lg border border-neutral-200
  bg-white px-4 py-3 text-sm
  outline-none transition-colors
  focus:border-brand
  focus:ring-2 focus:ring-brand/10
`;

const labelClass = "mb-2 block text-sm font-medium";

const fields = [
  {
    name: "instansi",
    label: "Instansi",
    placeholder: "Cari instansi...",
  },
  {
    name: "jabatan",
    label: "Jabatan",
    placeholder: "Cari jabatan...",
  },
  {
    name: "lokasi",
    label: "Lokasi Penempatan",
    placeholder: "Cari lokasi...",
  },
];

export default function SearchFormasi() {
  const [filters, setFilters] = useState(initialFilters);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleReset() {
    setFilters({ ...initialFilters });
    setResults([]);
    setSearched(false);
    setError("");
  }

  async function handleSearch(e) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSearched(true);
    setResults([]);

    try {
      const params = new URLSearchParams({
        pendidikan: "S-1 Teknik Informatika",
        ...filters,
      });

      const response = await fetch(
        `/api/formasi?${params.toString()}`,
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Gagal mengambil data formasi.");
      }

      const data = await response.json();

      if (data.success === false || !Array.isArray(data.result)) {
        throw new Error("Data formasi tidak valid.");
      }

      setResults(data.result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="formasi"
      className="section-space scroll-mt-24 bg-white"
    >
      <div className="container-main">

        {/* HEADER */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">
            Cari Formasi CASN
          </h2>

          <p className="mt-2 text-sm text-muted">
            Khusus kualifikasi pendidikan S-1 Teknik Informatika.
          </p>
        </div>

        {/* FILTER */}
        <form onSubmit={handleSearch}>

          <fieldset
            disabled={loading}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >

            <div>
              <label
                htmlFor="jenisFormasi"
                className={labelClass}
              >
                Jenis Seleksi
              </label>

              <select
                id="jenisFormasi"
                name="jenisFormasi"
                value={filters.jenisFormasi}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Semua seleksi</option>
                <option value="CPNS">CPNS</option>
                <option value="PPPK">PPPK</option>
              </select>
            </div>

            {fields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className={labelClass}
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type="text"
                  value={filters[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              </div>
            ))}

          </fieldset>

          {/* BUTTONS */}
          <div className="mt-5 flex justify-end gap-3">

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="
                rounded-lg border border-neutral-200
                px-5 py-3 text-sm font-medium
                hover:bg-neutral-50
                disabled:opacity-50
              "
            >
              <i className="bi bi-arrow-counterclockwise mr-2" />
              Reset
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                rounded-lg bg-brand
                px-5 py-3 text-sm font-semibold
                text-on-brand
                transition-colors hover:bg-brand-hover
                disabled:opacity-50
              "
            >
              <i className="bi bi-search mr-2" />
              Cari Formasi
            </button>

          </div>
        </form>

        {/* RESULTS */}
        <div
          className="mt-8 border-t border-neutral-200 pt-6"
          aria-live="polite"
          aria-busy={loading}
        >

          {loading ? (

            /* LOADING */
            <div className="flex justify-center py-20">
              <div
                className="spinner-border text-brand"
                role="status"
                aria-label="Memuat"
              />
            </div>

          ) : error ? (

            /* ERROR */
            <div className="py-12 text-center">
              <i className="bi bi-exclamation-circle text-3xl text-red-500" />
              <p className="mt-3 text-sm text-red-600">
                {error}
              </p>
            </div>

          ) : results.length === 0 ? (

            /* EMPTY STATE */
            <div className="py-16 text-center">
              <i className="bi bi-search text-4xl text-neutral-300" />

              <p className="mt-4 font-medium">
                {searched
                  ? "Formasi tidak ditemukan"
                  : "Belum ada hasil pencarian"}
              </p>

              <p className="mt-1 text-sm text-muted">
                {searched
                  ? "Coba gunakan kriteria pencarian lainnya."
                  : "Gunakan filter untuk mencari formasi."}
              </p>
            </div>

          ) : (

            /* RESULT TABLE */
            <>
              <p className="mb-4 text-sm text-muted">
                Menampilkan {results.length} formasi
              </p>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">

                  <thead className="bg-neutral-50">
                    <tr>
                      <th className="p-4">No.</th>
                      <th className="p-4">Instansi</th>
                      <th className="p-4">Jabatan</th>
                      <th className="p-4">Lokasi</th>
                      <th className="p-4 text-center">Kuota</th>
                      <th className="p-4 text-center">IPK Min.</th>
                    </tr>
                  </thead>

                  <tbody>
                    {results.map((item, index) => (
                      <tr
                        key={item.id ?? index}
                        className="
                          border-b border-neutral-100
                          hover:bg-neutral-50
                        "
                      >
                        <td className="p-4 text-muted">
                          {index + 1}
                        </td>

                        <td className="p-4 font-medium">
                          {item.instansi ?? "-"}
                        </td>

                        <td className="p-4">
                          {item.jabatan ?? "-"}
                        </td>

                        <td className="p-4">
                          {item.lokasi ?? "-"}
                        </td>

                        <td className="p-4 text-center font-semibold text-brand-ink">
                          {item.jumlah ?? "-"}
                        </td>

                        <td className="p-4 text-center">
                          {item.ipkMin ?? "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            </>

          )}

        </div>
      </div>
    </section>
  );
}
