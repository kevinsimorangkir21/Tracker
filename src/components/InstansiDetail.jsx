
"use client";

import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import InstansiLogo from "@/components/InstansiLogo";
import { getSkd2026 } from "@/data/skd";

/* =========================
   CONFIGURATION
========================= */

const tabs = [
  {
    id: "ringkasan",
    label: "Ringkasan",
    icon: "bi-grid",
  },
  {
    id: "lokasi",
    label: "Lokasi Kerja",
    icon: "bi-geo-alt",
  },
  {
    id: "dokumen",
    label: "Persyaratan & Dokumen",
    icon: "bi-folder2-open",
  },
  {
    id: "seleksi",
    label: "SKD & SKB",
    icon: "bi-journal-text",
  },
  {
    id: "timeline",
    label: "Timeline",
    icon: "bi-calendar3",
  },
];

const documentStages = [
  { id: "praSKD", label: "Pra-SKD" },
  { id: "praSKB", label: "Pra-SKB" },
  { id: "pascaSKB", label: "Pasca-SKB" },
];

const numberFormatter = new Intl.NumberFormat("id-ID");

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  day: "numeric",
  month: "short",
  year: "numeric",
});

const calendarFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/* =========================
   HELPER FUNCTIONS
========================= */

function formatNumber(value) {
  if (value == null || value === "") return "—";

  const number = Number(value);

  return Number.isFinite(number)
    ? numberFormatter.format(number)
    : String(value);
}

function formatDate(date) {
  if (!date) return "—";

  const value = new Date(`${date}T00:00:00+07:00`);

  return Number.isNaN(value.getTime())
    ? date
    : dateFormatter.format(value);
}

function getToday() {
  const parts = calendarFormatter.formatToParts(new Date());

  const get = (type) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function diffDays(from, to) {
  return Math.round(
    (Date.parse(to) - Date.parse(from)) / 86400000
  );
}

function getTimelineStatus(item, today) {
  if (!today) {
    return {
      type: "pending",
      label: "Memuat...",
      icon: "bi-clock",
    };
  }

  if (today > item.end) {
    return {
      type: "completed",
      label: "Sudah berakhir",
      icon: "bi-check-lg",
    };
  }

  if (today >= item.start) {
    const remaining = diffDays(today, item.end);

    return {
      type: "active",
      label:
        remaining === 0
          ? "Hari terakhir"
          : `${remaining} hari tersisa`,
      icon: "bi-hourglass-split",
    };
  }

  return {
    type: "upcoming",
    label: `${diffDays(today, item.start)} hari lagi`,
    icon: "bi-clock",
  };
}

function sumQuota(items, field) {
  if (
    items.some(
      (item) =>
        item[field] == null ||
        item[field] === "" ||
        !Number.isFinite(Number(item[field]))
    )
  ) {
    return null;
  }

  return items.reduce(
    (sum, item) => sum + Number(item[field]),
    0
  );
}

function formatLabel(key) {
  const labels = {
    twk: "TWK",
    tiu: "TIU",
    tkp: "TKP",
    umum: "Formasi Umum",
    disabilitas: "Formasi Disabilitas",
    kumulatif: "Nilai Kumulatif",
    total: "Nilai Total",
    totalMin: "Nilai Total Minimum",
    tiuMin: "TIU Minimum",
    nilaiKumulatif: "Nilai Kumulatif",
    minimum: "Minimum",
    cumLaude: "Formasi Cum Laude",
    papua: "Formasi Putra/Putri Papua",
    diaspora: "Formasi Diaspora",
    olahragawanBerprestasi: "Formasi Olahragawan Berprestasi",
  };

  return (
    labels[key] ||
    key
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replaceAll("_", " ")
      .replace(/^./, (char) => char.toUpperCase())
  );
}

/* =========================
   MAIN COMPONENT
========================= */

export default function InstansiDetail({ data }) {
  const [activeTab, setActiveTab] = useState("ringkasan");

  if (!data) {
    return (
      <section className="section-space bg-white">
        <div className="container-main">
          <EmptyState
            icon="bi-exclamation-circle"
            message="Data instansi tidak ditemukan."
          />

          <Link href="/jabatan" className="btn btn-secondary">
            <i className="bi bi-arrow-left" />
            Kembali
          </Link>
        </div>
      </section>
    );
  }

  const statistics = [
    {
      label: "Total Jabatan",
      value: data.posisi?.length ?? 0,
      icon: "bi-briefcase",
    },
    {
      label: "Formasi Umum",
      value: data.totalUmum,
      icon: "bi-person",
    },
    {
      label: "Disabilitas",
      value: data.totalDisabilitas,
      icon: "bi-universal-access",
    },
    ...((data.totalCumLaude ?? 0) > 0
      ? [
          {
            label: "Cum Laude",
            value: data.totalCumLaude,
            icon: "bi-mortarboard",
          },
        ]
      : []),
    ...((data.totalPapua ?? 0) > 0
      ? [
          {
            label: "Putra/Putri Papua",
            value: data.totalPapua,
            icon: "bi-people",
          },
        ]
      : []),
    {
      label: "Total Kebutuhan",
      value: data.totalKebutuhan,
      icon: "bi-people",
    },
  ];

  return (
    <section className="section-space bg-white">
      <div className="container-main">

        {/* BACK BUTTON */}
        <Link
          href="/jabatan"
          className="mb-3 inline-flex items-center gap-2 text-sm text-muted hover:text-brand-ink"
        >
          <i className="bi bi-arrow-left" />
          Kembali ke Daftar Jabatan
        </Link>

        {/* HEADER */}
        <div className="mb-4 flex items-center gap-3">
          <InstansiLogo
            nama={data.nama}
            logoUrl={data.logoUrl}
          />

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {data.nama}
            </h1>

            <p className="mt-1 text-xs text-muted">
              {data.seleksi} {data.tahun} · {data.pendidikan}
            </p>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-lg border border-neutral-200 p-3"
            >
              <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-lg text-brand-ink sm:flex">
                <i className={`bi ${item.icon}`} />
              </div>

              <div>
                <p className="text-xs text-muted">
                  {item.label}
                </p>

                <p className="mt-1 text-2xl font-bold tracking-tight text-brand-ink tabular-nums">
                  {formatNumber(item.value)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* QUOTA INFORMATION */}
        {data.catatanKuota && (
          <div className="mb-3 flex items-start gap-2 rounded-lg bg-neutral-50 p-3 text-xs leading-relaxed text-muted">
            <i className="bi bi-info-circle shrink-0 text-brand-ink" />
            <p>{data.catatanKuota}</p>
          </div>
        )}

        {/* NAVIGATION TABS */}
        <nav
          aria-label="Informasi instansi"
          className="mb-4 overflow-x-auto border-b border-neutral-200"
        >
          <div className="flex min-w-max items-center gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-1 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "border-brand text-brand-ink"
                    : "border-transparent text-neutral-500 hover:text-brand-ink"
                }`}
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

        {/* PAGE CONTENT */}
        {activeTab === "ringkasan" && (
          <Ringkasan data={data} />
        )}

        {activeTab === "lokasi" && (
          <LokasiKerja data={data} />
        )}

        {activeTab === "dokumen" && (
          <PersyaratanDokumen
            key={data.slug}
            data={data}
          />
        )}

        {activeTab === "seleksi" && (
          <Seleksi data={data} />
        )}

        {activeTab === "timeline" && (
          <TimelineInstansi data={data} />
        )}

        {/* OFFICIAL DOCUMENTS */}
        <div className="mt-5 border-t border-neutral-200 pt-4">
          <h2 className="mb-3 text-lg font-bold">
            Dokumen & Tautan Resmi
          </h2>

          {data.dokumen?.length > 0 ? (
            <div className="grid gap-2 md:grid-cols-2">
              {data.dokumen.map((doc, index) => (
                <a
                  key={`${doc.url}-${index}`}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-neutral-200 p-3 transition-colors hover:border-brand"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-lg text-brand-ink">
                    <i
                      className={`bi ${
                        doc.type?.toLowerCase() === "portal"
                          ? "bi-globe2"
                          : "bi-file-earmark-text"
                      }`}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold leading-relaxed">
                      {doc.title}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {doc.type || "Dokumen"}
                    </p>
                  </div>

                  <i className="bi bi-box-arrow-up-right shrink-0 text-brand-ink" />
                </a>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="bi-folder2-open"
              message="Dokumen belum tersedia."
            />
          )}
        </div>

        {/* SOURCE INFORMATION */}
        <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <i className="bi bi-info-circle shrink-0" />

          <p>
            {data.sumber?.nomor && (
              <>
                Sumber: Pengumuman Nomor{" "}
                <strong>{data.sumber.nomor}</strong>
                {data.sumber.tanggal &&
                  ` tanggal ${data.sumber.tanggal}`}
                .{" "}
              </>
            )}

            Informasi dapat berubah mengikuti ketentuan resmi
            instansi.

            {data.sumber?.url && (
              <>
                {" "}
                <a
                  href={data.sumber.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-ink hover:underline"
                >
                  Lihat Sumber
                  <i className="bi bi-arrow-up-right ml-1" />
                </a>
              </>
            )}
          </p>
        </div>

      </div>
    </section>
  );
}

/* =========================
   RINGKASAN
========================= */

function Ringkasan({ data }) {
  return (
    <div className="space-y-3">

      {/* POSITION LIST */}
      {(data.posisi ?? []).map((position) => (
        <article
          key={position.id}
          className="rounded-xl border border-neutral-200 p-4"
        >
          {position.kode && (
            <span className="badge-gold">
              {position.kode}
            </span>
          )}

          <h2 className="mt-2 text-lg font-bold">
            {position.nama}
          </h2>

          {/* DESCRIPTION */}
          {(position.deskripsi || position.deskripsiPekerjaan) && (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {position.deskripsi || position.deskripsiPekerjaan}
            </p>
          )}

          {/* POSITION INFORMATION */}
          <div className="mt-3 divide-y divide-neutral-100">
            <InfoRow
              label="Jenis Seleksi"
              value={data.seleksi}
            />

            <InfoRow
              label="IPK Minimum"
              value={
                position.ipkMin == null
                  ? "—"
                  : Number(position.ipkMin).toLocaleString(
                      "id-ID",
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )
              }
            />

            <InfoRow
              label="Usia"
              value={
                position.usiaMin != null &&
                position.usiaMax != null
                  ? `${position.usiaMin}–${position.usiaMax} tahun`
                  : "—"
              }
            />

            <InfoRow
              label="Formasi Umum"
              value={formatNumber(position.umum)}
            />

            {(position.cumLaude ?? 0) > 0 && (
              <InfoRow
                label="Formasi Cum Laude"
                value={formatNumber(position.cumLaude)}
              />
            )}

            <InfoRow
              label="Formasi Disabilitas"
              value={formatNumber(position.disabilitas)}
            />

            {position.papua > 0 && (
              <InfoRow
                label="Formasi Papua"
                value={formatNumber(position.papua)}
              />
            )}

            <InfoRow
              label="Total Kebutuhan"
              value={`${formatNumber(position.jumlah)} orang`}
              highlight
            />
          </div>

          {/* SALARY */}
          {position.penghasilanMin != null &&
            position.penghasilanMax != null && (
              <div className="mt-3 flex items-center gap-3 rounded-lg bg-brand-soft p-3">
                <div className="text-2xl text-brand-ink">
                  <i className="bi bi-wallet2" />
                </div>

                <div>
                  <p className="text-xs text-brand-ink">
                    Kisaran Penghasilan
                  </p>

                  <p className="mt-1 text-base font-bold text-brand-ink">
                    Rp{formatNumber(position.penghasilanMin)}
                    {" – "}
                    Rp{formatNumber(position.penghasilanMax)}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Berdasarkan pengumuman instansi.
                  </p>
                </div>
              </div>
            )}

          {/* EDUCATION */}
          {position.pendidikan?.length > 0 && (
            <div className="mt-3 border-t border-neutral-200 pt-3">
              <h3 className="mb-2 text-sm font-semibold">
                Kualifikasi Pendidikan
              </h3>

              <div className="flex flex-wrap gap-2">
                {position.pendidikan.map((item) => {
                  const selected =
                    item.toLowerCase().trim() ===
                    "s-1 teknik informatika";

                  return (
                    <span
                      key={item}
                      className={`rounded-md px-2.5 py-1.5 text-xs ${
                        selected
                          ? "bg-brand-soft font-semibold text-brand-ink"
                          : "border border-neutral-200 text-muted"
                      }`}
                    >
                      {selected && (
                        <i className="bi bi-check-circle-fill mr-1.5" />
                      )}

                      {item}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* LOCATION COUNT */}
          {position.lokasi?.length > 0 && (
            <div className="mt-3 flex items-center gap-2 text-xs text-muted">
              <i className="bi bi-geo-alt text-brand-ink" />

              {position.lokasi.length} entri lokasi
              penempatan tersedia
            </div>
          )}

        </article>
      ))}

      {/* IMPORTANT RULES */}
      {data.ketentuan?.length > 0 && (
        <Panel title="Ketentuan Penting" icon="bi-info-circle">
          <BulletList items={data.ketentuan} />
        </Panel>
      )}

      {/* HELPDESK */}
      {data.helpdesk && (
        <Panel title="Helpdesk Instansi" icon="bi-headset">
          <div className="divide-y divide-neutral-100">
            {[
              ["Email", data.helpdesk.email],
              ["WhatsApp", data.helpdesk.whatsapp],
              ["Telepon", data.helpdesk.telepon],
              ["Jam Layanan", data.helpdesk.jamLayanan],
              [
                "Instagram",
                data.helpdesk.instagram
                  ? `@${data.helpdesk.instagram.replace(/^@/, "")}`
                  : null,
              ],
              [
                "X",
                data.helpdesk.twitter
                  ? `@${data.helpdesk.twitter.replace(/^@/, "")}`
                  : null,
              ],
            ]
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <InfoRow
                  key={label}
                  label={label}
                  value={value}
                />
              ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {data.website && (
              <ExternalButton
                url={data.website}
                label="Website Resmi"
              />
            )}

            {data.rekrutmen && (
              <ExternalButton
                url={data.rekrutmen}
                label="Portal Rekrutmen"
              />
            )}

            {data.helpdesk.pengaduan && (
              <ExternalButton
                url={data.helpdesk.pengaduan}
                label="Kanal Pengaduan"
              />
            )}
          </div>
        </Panel>
      )}

    </div>
  );
}

/* =========================
   LOKASI KERJA
========================= */

function LokasiKerja({ data }) {
  const [query, setQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("all");
  const [sort, setSort] = useState("default");

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return (data.posisi ?? [])
      .filter(
        (position) =>
          selectedPosition === "all" ||
          position.id === selectedPosition
      )
      .map((position) => {
        const locations = (position.lokasi ?? []).filter(
          (location) =>
            (location.nama ?? "")
              .toLowerCase()
              .includes(keyword) ||
            (location.wilayah ?? "")
              .toLowerCase()
              .includes(keyword)
        );

        if (sort !== "default") {
          locations.sort((a, b) => {
            if (sort === "name") {
              return a.nama.localeCompare(b.nama, "id");
            }

            if (a.jumlah == null) {
              return b.jumlah == null ? 0 : 1;
            }

            if (b.jumlah == null) return -1;

            return sort === "highest"
              ? Number(b.jumlah) - Number(a.jumlah)
              : Number(a.jumlah) - Number(b.jumlah);
          });
        }

        return {
          ...position,
          lokasi: locations,
        };
      })
      .filter((position) => position.lokasi.length > 0);
  }, [data.posisi, query, selectedPosition, sort]);

  const allLocations = results.flatMap(
    (position) => position.lokasi
  );

  return (
    <div className="space-y-3">

      {/* HEADER */}
      <div>
        <h2 className="text-lg font-bold">
          Lokasi Penempatan
        </h2>

        <p className="mt-1 text-xs text-muted">
          Rincian lokasi kerja dan kebutuhan setiap jabatan.
        </p>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="grid gap-2 md:grid-cols-[1fr_1fr_200px]">
        <div className="relative">
          <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari lokasi atau provinsi..."
            aria-label="Cari lokasi penempatan"
            className="h-11 w-full rounded-lg border border-neutral-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>

        <select
          value={selectedPosition}
          onChange={(event) =>
            setSelectedPosition(event.target.value)
          }
          aria-label="Filter jabatan"
          className="form-select min-w-0"
        >
          <option value="all">Semua Jabatan</option>

          {(data.posisi ?? []).map((position) => (
            <option key={position.id} value={position.id}>
              {position.nama}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          aria-label="Urutkan lokasi"
          className="form-select"
        >
          <option value="default">Urutan Pengumuman</option>
          <option value="name">Nama Lokasi (A–Z)</option>
          <option value="highest">Kuota Terbanyak</option>
          <option value="lowest">Kuota Tersedikit</option>
        </select>
      </div>

      {/* SEARCH STATISTICS */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ["Entri Lokasi", allLocations.length],
          ["Kuota Umum", sumQuota(allLocations, "umum")],
          [
            "Kuota Disabilitas",
            sumQuota(allLocations, "disabilitas"),
          ],
          ["Total Kebutuhan", sumQuota(allLocations, "jumlah")],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg border border-neutral-200 p-3"
          >
            <p className="text-xs text-muted">{label}</p>

            <p className="mt-1 text-xl font-bold text-brand-ink">
              {formatNumber(value)}
            </p>
          </div>
        ))}
      </div>

      {/* LOCATION TABLE */}
      {results.map((position) => (
        <article
          key={position.id}
          className="overflow-hidden rounded-lg border border-neutral-200"
        >
          <div className="border-b border-neutral-200 p-3">
            <h3 className="text-sm font-bold">
              {position.nama}
            </h3>

            <p className="mt-1 text-xs text-muted">
              {position.lokasi.length} entri lokasi ditampilkan
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="table table-hover min-w-162.5">
              <thead>
                <tr>
                  <th className="w-12">No.</th>
                  <th>Unit Kerja Penempatan</th>
                  <th className="text-end">Umum</th>
                  <th className="text-end">Disabilitas</th>
                  {(data.totalCumLaude ?? 0) > 0 && (
                    <th className="text-end">
                      Cum Laude
                    </th>
                  )}
                  {(data.totalPapua ?? 0) > 0 && (
                    <th className="text-end">
                      Papua
                    </th>
                  )}
                  <th className="text-end">Total</th>
                </tr>
              </thead>

              <tbody>
                {position.lokasi.map((location, index) => (
                  <tr key={`${location.nama}-${index}`}>
                    <td>{index + 1}</td>

                    <td>
                      <p className="text-xs font-semibold leading-relaxed">
                        {location.nama}
                      </p>

                      {location.wilayah && (
                        <p className="mt-1 text-xs text-muted">
                          <i className="bi bi-geo-alt mr-1" />
                          {location.wilayah}
                        </p>
                      )}

                      {location.rincianTersedia === false && (
                        <p className="mt-1 text-[11px] text-muted">
                          Rincian satuan kerja belum tersedia.
                        </p>
                      )}
                    </td>

                    <td className="text-end tabular-nums">
                      {formatNumber(location.umum)}
                    </td>

                    <td className="text-end tabular-nums">
                      {formatNumber(location.disabilitas)}
                    </td>

                    {(data.totalCumLaude ?? 0) > 0 && (
                      <td className="text-end">
                        {formatNumber(location.cumLaude)}
                      </td>
                    )}

                    {(data.totalPapua ?? 0) > 0 && (
                      <td className="text-end">
                        {formatNumber(location.papua)}
                      </td>
                    )}

                    <td className="text-end font-bold text-brand-ink tabular-nums">
                      {formatNumber(location.jumlah)}
                    </td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr className="font-semibold">
                  <td colSpan={2}>
                    Total Ditampilkan
                  </td>

                  <td className="text-end">
                    {formatNumber(
                      sumQuota(position.lokasi, "umum")
                    )}
                  </td>

                  <td className="text-end">
                    {formatNumber(
                      sumQuota(position.lokasi, "disabilitas")
                    )}
                  </td>

                  {(data.totalCumLaude ?? 0) > 0 && (
                    <td className="text-end">
                      {formatNumber(
                        sumQuota(position.lokasi, "cumLaude")
                      )}
                    </td>
                  )}

                  {(data.totalPapua ?? 0) > 0 && (
                    <td className="text-end">
                      {formatNumber(
                        sumQuota(position.lokasi, "papua")
                      )}
                    </td>
                  )}

                  <td className="text-end text-brand-ink">
                    {formatNumber(
                      sumQuota(position.lokasi, "jumlah")
                    )}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </article>
      ))}

      {/* EMPTY STATE */}
      {results.length === 0 && (
        <EmptyState
          icon="bi-geo-alt"
          message="Lokasi penempatan tidak ditemukan."
        />
      )}

      {/* NOTE */}
      {data.catatanLokasi && (
        <Note>{data.catatanLokasi}</Note>
      )}

    </div>
  );
}

/* =========================
   PERSYARATAN & DOKUMEN
========================= */

function PersyaratanDokumen({ data }) {
  const [stage, setStage] = useState("praSKD");

  return (
    <div className="space-y-3">

      {/* GENERAL REQUIREMENTS */}
      {data.persyaratan?.length > 0 && (
        <Panel
          title="Persyaratan Umum"
          icon="bi-person-check"
        >
          <BulletList items={data.persyaratan} />
        </Panel>
      )}

      {/* DOCUMENT STAGES */}
      <div>
        <h2 className="mb-3 text-lg font-bold">
          Dokumen Persyaratan
        </h2>

        <div className="mb-3 grid grid-cols-3 gap-2">
          {documentStages.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={stage === item.id}
              onClick={() => setStage(item.id)}
              className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                stage === item.id
                  ? "border-brand bg-brand-soft text-brand-ink"
                  : "border-neutral-200 text-neutral-500 hover:border-brand"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* STAGE DESCRIPTION */}
        <div className="mb-3 rounded-lg bg-neutral-50 p-3 text-xs leading-relaxed text-muted">
          {stage === "praSKD" &&
            "Dokumen untuk registrasi, pendaftaran, seleksi administrasi, dan persiapan mengikuti SKD."}

          {stage === "praSKB" &&
            "Dokumen yang perlu dipersiapkan setelah dinyatakan lulus SKD dan sebelum mengikuti SKB."}

          {stage === "pascaSKB" &&
            "Dokumen persiapan pemberkasan setelah dinyatakan lulus seleksi akhir."}
        </div>

        <DocumentChecklist
          key={`${data.slug}-${stage}`}
          storageKey={`${data.slug}-${stage}`}
          items={data[stage] ?? []}
        />

        {stage === "pascaSKB" &&
          data.catatanPemberkasan && (
            <div className="mt-3">
              <Note>{data.catatanPemberkasan}</Note>
            </div>
          )}
      </div>

      {/* CONDITIONAL DOCUMENTS */}
      {stage === "praSKD" &&
        data.dokumenTambahan?.length > 0 && (
          <Panel
            title="Dokumen Tambahan"
            icon="bi-file-earmark-plus"
          >
            <div className="divide-y divide-neutral-100">
              {data.dokumenTambahan.map((item, index) => (
                <div
                  key={`${item.nama}-${index}`}
                  className="py-3 first:pt-0 last:pb-0"
                >
                  {item.kategori && (
                    <p className="text-[11px] font-semibold text-brand-ink">
                      {item.kategori}
                    </p>
                  )}

                  <h3 className="mt-1 text-sm font-semibold">
                    {item.nama}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.keterangan}
                  </p>
                </div>
              ))}
            </div>
          </Panel>
        )}

      {/* ENGLISH REQUIREMENTS */}
      <EnglishRequirement data={data.bahasaInggris} />

    </div>
  );
}

/* =========================
   DOCUMENT CHECKLIST
========================= */

function DocumentChecklist({ items, storageKey }) {
  const key = `casn-tracker-checklist-${storageKey}`;

  const [checked, setChecked] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(key) || "[]"
      );

      setChecked(Array.isArray(saved) ? saved : []);
    } catch {
      setChecked([]);
    }

    setReady(true);
  }, [key]);

  useEffect(() => {
    if (!ready) return;

    try {
      localStorage.setItem(
        key,
        JSON.stringify(checked)
      );
    } catch {
      // Checklist tetap bekerja jika storage tidak tersedia.
    }
  }, [checked, key, ready]);

  function toggleDocument(name) {
    setChecked((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name]
    );
  }

  const completed = items.filter((item) =>
    checked.includes(item.nama)
  ).length;

  const progress = items.length
    ? Math.round((completed / items.length) * 100)
    : 0;

  if (!items.length) {
    return (
      <EmptyState
        icon="bi-folder2-open"
        message="Informasi dokumen belum tersedia."
      />
    );
  }

  return (
    <div className="rounded-xl border border-neutral-200 p-3">

      {/* PROGRESS */}
      <div className="mb-3">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold">
            Checklist Persiapan
          </span>

          <span className="font-medium text-brand-ink">
            {ready
              ? `${completed}/${items.length} siap`
              : "Memuat..."}
          </span>
        </div>

        <ProgressBar
          value={progress}
          label="Progres persiapan dokumen"
        />
      </div>

      {/* DOCUMENT ITEMS */}
      <div className="divide-y divide-neutral-100">
        {items.map((item, index) => {
          const isChecked = checked.includes(item.nama);

          const statusLabel =
            item.status === "confirmed"
              ? "Dalam Pengumuman"
              : item.status === "prepare"
              ? "Persiapan"
              : item.status === "pending"
              ? "Menunggu Ketentuan"
              : "Informasi";

          return (
            <div
              key={`${item.nama}-${index}`}
              className="flex items-start gap-3 py-3"
            >
              <input
                id={`${storageKey}-${index}`}
                type="checkbox"
                checked={isChecked}
                disabled={!ready}
                onChange={() => toggleDocument(item.nama)}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#B88A24]"
              />

              <div className="min-w-0 flex-1">
                <label
                  htmlFor={`${storageKey}-${index}`}
                  className={`cursor-pointer text-sm font-semibold ${
                    isChecked
                      ? "text-neutral-400 line-through"
                      : "text-foreground"
                  }`}
                >
                  {item.nama}
                </label>

                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span
                    className={`rounded-md px-2 py-1 text-[10px] font-medium ${
                      item.status === "confirmed"
                        ? "bg-brand-soft text-brand-ink"
                        : "bg-neutral-100 text-neutral-500"
                    }`}
                  >
                    {statusLabel}
                  </span>

                  {item.wajib === true && (
                    <span className="rounded-md bg-neutral-100 px-2 py-1 text-[10px] font-medium text-neutral-600">
                      Wajib
                    </span>
                  )}
                </div>

                {item.keterangan && (
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {item.keterangan}
                  </p>
                )}

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-brand-ink hover:underline"
                  >
                    Buka Dokumen / Portal
                    <i className="bi bi-box-arrow-up-right" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* CHECKLIST FOOTER */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-3">
        <p className="text-[11px] text-muted">
          Checklist disimpan di browser perangkat ini.
        </p>

        <button
          type="button"
          disabled={!ready}
          onClick={() => setChecked([])}
          className="text-xs font-medium text-muted hover:text-brand-ink"
        >
          <i className="bi bi-arrow-counterclockwise mr-1" />
          Reset Checklist
        </button>
      </div>

    </div>
  );
}

/* =========================
   ENGLISH REQUIREMENT
========================= */

function EnglishRequirement({ data }) {
  if (!data?.wajib) {
    return (
      <Panel
        title="Persyaratan Bahasa Inggris"
        icon="bi-translate"
      >
        <div className="flex items-start gap-2">
          <i className="bi bi-info-circle text-brand-ink" />

          <p className="text-xs leading-relaxed text-muted">
            {data?.catatan ||
              "Persyaratan TOEFL atau IELTS belum tercantum dalam informasi yang dihimpun."}
          </p>
        </div>
      </Panel>
    );
  }

  return (
    <Panel
      title="Persyaratan Bahasa Inggris"
      icon="bi-translate"
    >
      <div className="mb-3 rounded-lg bg-brand-soft p-3">
        <p className="text-sm font-semibold text-brand-ink">
          {data.tahap || "Sertifikat Bahasa Inggris"}
        </p>

        {data.jenisSertifikat && (
          <p className="mt-1 text-xs text-brand-ink">
            {data.jenisSertifikat}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(data.scores ?? []).map((item) => (
          <div
            key={item.nama}
            className="rounded-lg border border-neutral-200 p-3"
          >
            <p className="text-xs text-muted">
              {item.nama}
            </p>

            <p className="mt-1 text-xl font-bold text-brand-ink">
              {item.minimum}
            </p>
          </div>
        ))}
      </div>

      {data.masaPenerbitan && (
        <p className="mt-3 text-xs text-muted">
          {data.masaPenerbitan}
        </p>
      )}

      {data.catatan && (
        <p className="mt-2 text-xs leading-relaxed text-muted">
          {data.catatan}
        </p>
      )}
    </Panel>
  );
}

/* =========================
   SKD & SKB
========================= */

function Seleksi({ data }) {
  const skd = getSkd2026(data.skd);
  const skb = data.skb;

  return (
    <div className="space-y-3">

      {/* INTEGRATION WEIGHT */}
      {skd?.bobot != null && skb?.bobot != null && (
        <Panel
          title="Komposisi Nilai Akhir"
          icon="bi-pie-chart"
        >
          <div className="mb-3 flex items-center justify-between text-sm font-semibold">
            <span>SKD {skd.bobot}%</span>
            <span>SKB {skb.bobot}%</span>
          </div>

          <div className="flex h-3 overflow-hidden rounded-full bg-neutral-100">
            <div
              className="bg-brand"
              style={{ width: `${skd.bobot}%` }}
            />

            <div
              className="bg-brand-ink"
              style={{ width: `${skb.bobot}%` }}
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-neutral-200 p-3">
              <p className="text-xs text-muted">
                Bobot SKD
              </p>

              <p className="mt-1 text-2xl font-bold text-brand-ink">
                {skd.bobot}%
              </p>
            </div>

            <div className="rounded-lg border border-neutral-200 p-3">
              <p className="text-xs text-muted">
                Bobot SKB
              </p>

              <p className="mt-1 text-2xl font-bold text-brand-ink">
                {skb.bobot}%
              </p>
            </div>
          </div>
        </Panel>
      )}

      {/* SKD INFORMATION */}
      {skd && (
        <Panel
          title="Seleksi Kompetensi Dasar (SKD)"
          icon="bi-clipboard-list"
        >
          <div className="mb-3">
            <Note>Acuan nasional: {skd.sumber.nomor}. Jadwal dan bobot instansi mengikuti pengumuman masing-masing. Materi nasional bukan konfirmasi pembukaan formasi.</Note>
          </div>
          <div className="divide-y divide-neutral-100">
            <InfoRow label="Jumlah Soal" value={`${skd.jumlahSoal} soal`} />
            <InfoRow label="Durasi Ujian" value={`${skd.durasiMenit} menit`} />
            <InfoRow label="Nilai Maksimal" value={skd.nilaiMaksimal} />
            <InfoRow label="Durasi Khusus Disabilitas Sensorik Netra" value={`${skd.durasiDisabilitasNetra} menit (formasi khusus disabilitas)`} />
            <InfoRow
              label="Metode Ujian"
              value={skd.metode}
            />

            <InfoRow
              label="Bobot Nilai Akhir"
              value={
                skd.bobot != null
                  ? `${skd.bobot}%`
                  : "—"
              }
            />

            <InfoRow
              label="Pelaksanaan"
              value={skd.jadwal}
            />

            <InfoRow
              label="Pengumuman Hasil"
              value={skd.pengumuman}
            />
          </div>

          <div className="mt-3 border-t border-neutral-200 pt-3">
            <h3 className="mb-2 text-sm font-semibold">Materi SKD 2026</h3>
            <div className="space-y-2">
              {skd.detailMateri.map((materi) => (
                <details key={materi.id} className="group rounded-lg border border-neutral-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3 [&::-webkit-details-marker]:hidden">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-brand-ink">{materi.id}</p>
                      <p className="mt-1 text-xs text-muted">{materi.nama}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 text-xs font-semibold text-brand-ink">
                      {materi.jumlahSoal} soal
                      <i className="bi bi-chevron-down transition-transform group-open:rotate-180" aria-hidden="true" />
                    </div>
                  </summary>
                  <div className="space-y-3 border-t border-neutral-100 p-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-neutral-50 p-3">
                        <p className="text-xs text-muted">Nilai maksimal</p>
                        <p className="mt-1 text-xl font-bold text-brand-ink">{materi.nilaiMaksimal}</p>
                      </div>
                      <div className="rounded-lg bg-brand-soft p-3">
                        <p className="text-xs text-brand-ink">Passing grade umum</p>
                        <p className="mt-1 text-xl font-bold text-brand-ink">{materi.passingGrade}</p>
                      </div>
                    </div>
                    {materi.kelompok.map((kelompok, index) => (
                      <div key={kelompok.nama ?? index} className="space-y-2">
                        {kelompok.nama && <h4 className="text-xs font-bold">{kelompok.nama}</h4>}
                        {kelompok.items.map((item) => (
                          <div key={item.nama} className="flex gap-2 rounded-lg border border-neutral-100 p-3">
                            <i className="bi bi-book text-brand-ink" aria-hidden="true" />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold">{item.nama}</p>
                              <p className="mt-1 text-xs leading-relaxed text-muted">{item.deskripsi}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
            <div className="mt-3">
              <Note>TWK dan TIU: benar 5, salah atau kosong 0. TKP: bobot pilihan 1–5, kosong 0. Pembagian jumlah soal per submateri tidak dirinci dalam Kepmen.</Note>
            </div>
          </div>

          {skd.maksimalPesertaSKB && (
            <div className="mt-3">
              <Note>{skd.maksimalPesertaSKB}</Note>
            </div>
          )}

          <a
            href="https://cat.bkn.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary mt-3"
          >
            <i className="bi bi-pc-display" />
            Portal CAT BKN
            <i className="bi bi-arrow-up-right" />
          </a>
        </Panel>
      )}

      {/* PASSING GRADE */}
      {skd && (
        <PassingGrade
          data={skd.passingGrade}
        />
      )}

      {/* SKD 2024 */}
      {skd?.nilaiSKD2024?.diperbolehkan && (
        <Panel
          title="Penggunaan Nilai SKD 2024"
          icon="bi-arrow-repeat"
        >
          <p className="mb-3 text-xs leading-relaxed text-muted">
            Penggunaan nilai SKD periode sebelumnya mengikuti
            ketentuan resmi yang berlaku.
          </p>

          <BulletList
            items={skd.nilaiSKD2024.ketentuan ?? []}
          />
        </Panel>
      )}

      {/* SKB INFORMATION */}
      {skb && (
        <Panel
          title="Seleksi Kompetensi Bidang (SKB)"
          icon="bi-journal-check"
        >
          {skb.bobot != null && (
            <p className="mb-3 text-xs text-muted">
              Bobot SKB terhadap nilai akhir: {skb.bobot}%.
            </p>
          )}

          {skb.komponen?.length > 0 && (
            <div className="overflow-hidden rounded-lg border border-neutral-200">
              <div className="overflow-x-auto">
                <table className="table min-w-125">
                  <thead>
                    <tr>
                      <th>Jenis Ujian</th>
                      <th className="text-end">Bobot SKB</th>
                      <th className="text-end">Bobot Akhir</th>
                    </tr>
                  </thead>

                  <tbody>
                    {skb.komponen.map((item) => (
                      <tr key={item.nama}>
                        <td>
                          <p className="text-xs font-semibold">
                            {item.nama}
                          </p>

                          {item.jadwal && (
                            <p className="mt-1 text-xs text-muted">
                              {item.jadwal}
                            </p>
                          )}
                        </td>

                        <td className="text-end">
                          {item.bobot == null
                            ? "—"
                            : `${item.bobot}%`}
                        </td>

                        <td className="text-end font-bold text-brand-ink">
                          {item.bobotAkhir == null
                            ? "—"
                            : `${item.bobotAkhir}%`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {skb.jadwalNonCAT && (
            <p className="mt-3 text-xs text-muted">
              <i className="bi bi-calendar3 mr-1" />
              Jadwal SKB Non-CAT: {skb.jadwalNonCAT}
            </p>
          )}
        </Panel>
      )}

      {skb?.praktikKerja && (
        <Panel
          title="Tes Praktik Kerja"
          icon="bi-pc-display"
        >
          <p className="text-xs text-muted">
            Bobot terhadap SKB
          </p>

          <p className="mt-1 text-2xl font-bold text-brand-ink">
            {skb.praktikKerja.bobot}%
          </p>

          <div className="mt-3 border-t border-neutral-200 pt-3">
            <h3 className="text-sm font-semibold">
              Bentuk Pengujian
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              {skb.praktikKerja.bentuk}
            </p>
          </div>

          <div className="mt-3">
            <h3 className="mb-2 text-sm font-semibold">
              Hasil yang Diharapkan
            </h3>

            <BulletList
              items={skb.praktikKerja.output ?? []}
            />
          </div>
        </Panel>
      )}

      {skb?.kesehatan && (
        <Panel
          title="Tes Kesehatan"
          icon="bi-heart-pulse"
        >
          {skb.kesehatan.menggugurkan && (
            <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="text-sm font-semibold text-amber-800">
                <i className="bi bi-exclamation-circle mr-2" />
                Sistem Gugur
              </p>

              <p className="mt-1 text-xs text-amber-700">
                Peserta yang dinyatakan Tidak Memenuhi
                Syarat tidak dapat mengikuti proses
                penentuan kelulusan akhir.
              </p>
            </div>
          )}

          <div className="space-y-3">
            {skb.kesehatan.komponen?.map((item) => (
              <div
                key={item.nama}
                className="rounded-lg border border-neutral-200 p-3"
              >
                <h3 className="mb-3 text-sm font-semibold">
                  {item.nama}
                </h3>

                <BulletList
                  items={item.pemeriksaan ?? []}
                />
              </div>
            ))}
          </div>
        </Panel>
      )}

      {/* PSYCHOTEST */}
      {skb?.passingGradePsikotes != null && (
        <Panel
          title="Nilai Ambang Batas Psikotes"
          icon="bi-clipboard-check"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-3xl font-bold text-brand-ink">
              {skb.passingGradePsikotes}
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                Nilai Minimum Psikotes
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-muted">
                Nilai ambang batas berdasarkan pengumuman
                resmi instansi.
              </p>
            </div>
          </div>
        </Panel>
      )}

      {/* STUDY REFERENCES */}
      {skb && (
        <div className="grid gap-3 md:grid-cols-2">
          {skb.materiTeknis?.length > 0 && (
            <Panel
              title="Referensi Belajar SKB Teknis"
              icon="bi-pc-display"
            >
              <BulletList items={skb.materiTeknis} />
            </Panel>
          )}

          {skb.materiAkademik?.length > 0 && (
            <Panel
              title="Referensi Potensi Akademik"
              icon="bi-book"
            >
              <BulletList items={skb.materiAkademik} />
            </Panel>
          )}

          {skb.materiPsikotes?.length > 0 && (
            <Panel
              title="Referensi Persiapan Psikotes"
              icon="bi-lightbulb"
            >
              <BulletList items={skb.materiPsikotes} />
            </Panel>
          )}

          {skb.materiWawancara?.length > 0 && (
            <Panel
              title="Referensi Persiapan Wawancara"
              icon="bi-chat-dots"
            >
              <BulletList items={skb.materiWawancara} />
            </Panel>
          )}
        </div>
      )}

      {skb?.catatan && (
        <Note>{skb.catatan}</Note>
      )}

    </div>
  );
}

/* =========================
   PASSING GRADE
========================= */

function PassingGrade({ data }) {
  return (
    <Panel
      title="Nilai Ambang Batas SKD"
      icon="bi-bar-chart"
    >
      <p className="mb-3 text-xs leading-relaxed text-muted">Acuan nasional; jenis kebutuhan yang tersedia tetap mengikuti formasi instansi. Formasi umum wajib memenuhi TWK, TIU, dan TKP secara terpisah.</p>
      {data == null ? (
        <p className="text-xs leading-relaxed text-muted">
          Informasi passing grade belum tersedia dalam data
          instansi. Mengikuti ketentuan resmi pemerintah.
        </p>
      ) : (
        <>
          <PassingGradeContent data={Object.fromEntries(Object.entries(data).filter(([key]) => key !== "olahragawanBerprestasi"))} />
          {data.olahragawanBerprestasi && (
            <div className="mt-3">
              <Note><strong>Olahragawan berprestasi:</strong> {data.olahragawanBerprestasi}</Note>
            </div>
          )}
        </>
      )}
    </Panel>
  );
}

function PassingGradeContent({ data }) {
  if (typeof data !== "object" || data === null) {
    return (
      <p className="text-sm leading-relaxed">
        {String(data)}
      </p>
    );
  }

  if (Array.isArray(data)) {
    return (
      <div className="space-y-2">
        {data.map((item, index) => (
          <PassingGradeContent
            key={index}
            data={item}
          />
        ))}
      </div>
    );
  }

  const entries = Object.entries(data).filter(
    ([, value]) => value != null
  );

  const scores = entries.filter(
    ([, value]) =>
      typeof value === "number" ||
      typeof value === "string"
  );

  const groups = entries.filter(
    ([, value]) => typeof value === "object"
  );

  return (
    <div className="space-y-3">
      {scores.length > 0 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {scores.map(([key, value]) => (
            <div
              key={key}
              className="rounded-lg border border-neutral-200 p-3"
            >
              <p className="text-xs text-muted">
                {formatLabel(key)}
              </p>

              <p className="mt-1 break-words text-lg font-bold text-brand-ink">
                {value}
              </p>
            </div>
          ))}
        </div>
      )}

      {groups.map(([key, value]) => (
        <div key={key}>
          <h3 className="mb-2 text-sm font-semibold">
            {formatLabel(key)}
          </h3>

          <PassingGradeContent data={value} />
        </div>
      ))}
    </div>
  );
}

/* =========================
   TIMELINE INSTANSI
========================= */

function TimelineInstansi({ data }) {
  const [today, setToday] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const update = () => setToday(getToday());

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeline = (data.timeline ?? []).map((item) => ({
    ...item,
    status: getTimelineStatus(item, today),
  }));

  const completed = timeline.filter(
    (item) => item.status.type === "completed"
  ).length;

  const active = timeline.filter(
    (item) => item.status.type === "active"
  ).length;

  const upcoming = timeline.filter(
    (item) => item.status.type === "upcoming"
  ).length;

  const progress = timeline.length
    ? Math.round((completed / timeline.length) * 100)
    : 0;

  const filtered =
    filter === "all"
      ? timeline
      : timeline.filter(
          (item) => item.status.type === filter
        );

  const filters = [
    {
      id: "all",
      label: "Semua",
      count: timeline.length,
    },
    {
      id: "active",
      label: "Berlangsung",
      count: active,
    },
    {
      id: "upcoming",
      label: "Akan Datang",
      count: upcoming,
    },
    {
      id: "completed",
      label: "Selesai",
      count: completed,
    },
  ];

  return (
    <div className="space-y-3">

      {/* HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold">
            Timeline Seleksi {data.singkatan || ""}
          </h2>

          <p className="mt-1 text-xs text-muted">
            Jadwal khusus instansi berdasarkan pengumuman.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-medium text-green-600">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Real-time WIB
        </span>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ["Total Tahapan", timeline.length, "text-foreground"],
          ["Berlangsung", active, "text-brand-ink"],
          ["Akan Datang", upcoming, "text-neutral-500"],
          ["Selesai", completed, "text-green-600"],
        ].map(([label, value, color], index) => (
          <div
            key={label}
            className="rounded-lg border border-neutral-200 p-3"
          >
            <p className="text-xs text-muted">
              {label}
            </p>

            <p className={`mt-1 text-xl font-bold ${color}`}>
              {today || index === 0 ? value : "—"}
            </p>
          </div>
        ))}
      </div>

      {/* PROGRESS */}
      <div className="rounded-lg border border-neutral-200 p-3">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold">
            Progres Seleksi
          </span>

          <span className="text-muted">
            {today
              ? `${completed}/${timeline.length} tahapan`
              : "Memuat..."}
          </span>
        </div>

        <ProgressBar
          value={progress}
          label="Progres tahapan seleksi"
        />

        <p className="mt-2 text-right text-xs font-semibold text-brand-ink">
          {today ? `${progress}% selesai` : "—"}
        </p>
      </div>

      {/* FILTER */}
      <div className="overflow-x-auto border-b border-neutral-200">
        <div className="flex min-w-max gap-4">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-1 py-2.5 text-xs font-medium ${
                filter === item.id
                  ? "border-brand text-brand-ink"
                  : "border-transparent text-neutral-500"
              }`}
            >
              {item.label}

              <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[10px]">
                {today || item.id === "all"
                  ? item.count
                  : "—"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* TIMELINE ITEMS */}
      {filtered.length > 0 ? (
        <div className="divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200">
          {filtered.map((item, index) => {
            const done = item.status.type === "completed";
            const ongoing = item.status.type === "active";

            return (
              <div
                key={`${item.title}-${index}`}
                className={`flex items-start gap-3 p-3 sm:items-center ${
                  ongoing ? "bg-brand-soft/40" : "bg-white"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    done
                      ? "bg-green-50 text-green-600"
                      : ongoing
                      ? "bg-brand text-on-brand"
                      : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  <i className={`bi ${item.status.icon}`} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-semibold leading-relaxed sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    <i className="bi bi-calendar3 mr-1.5" />

                    {formatDate(item.start)}

                    {item.start !== item.end && (
                      <>
                        {" – "}
                        {formatDate(item.end)}
                      </>
                    )}
                  </p>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-ink"
                    >
                      Selengkapnya
                      <i className="bi bi-arrow-up-right" />
                    </a>
                  )}
                </div>

                <div
                  className={`max-w-27.5 shrink-0 wrap-break-word text-right text-xs font-medium sm:max-w-none ${
                    done
                      ? "text-green-600"
                      : ongoing
                      ? "text-brand-ink"
                      : "text-neutral-500"
                  }`}
                >
                  {ongoing && (
                    <p className="mb-1 text-[10px]">
                      Berlangsung
                    </p>
                  )}

                  {item.status.label}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon="bi-calendar-x"
          message="Tidak ada tahapan pada kategori ini."
        />
      )}

      <Note>
        Jadwal dapat berubah sewaktu-waktu. Selalu pantau
        pengumuman terbaru melalui portal resmi instansi.
      </Note>

    </div>
  );
}

/* =========================
   REUSABLE COMPONENTS
========================= */

function Panel({ title, icon, children }) {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4">
      <div className="mb-3 flex items-center gap-2">
        {icon && (
          <i className={`bi ${icon} text-brand-ink`} />
        )}

        <h2 className="text-sm font-bold">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

function InfoRow({ label, value, highlight = false }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 text-xs">
      <span className="text-muted">
        {label}
      </span>

      <span
        className={`min-w-0 break-words text-right ${
          highlight
            ? "font-bold text-brand-ink"
            : "font-medium"
        }`}
      >
        {value ?? "—"}
      </span>
    </div>
  );
}

function BulletList({ items = [] }) {
  if (!items.length) {
    return (
      <p className="text-xs text-muted">
        Informasi belum tersedia.
      </p>
    );
  }

  return (
    <ul className="m-0 list-none space-y-2 p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2 text-xs leading-relaxed"
        >
          <i className="bi bi-check2 shrink-0 text-brand-ink" />

          <span>
            {typeof item === "string"
              ? item
              : item.nama || item.title || item.keterangan}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ProgressBar({ value, label }) {
  const percentage = Math.max(
    0,
    Math.min(100, Number(value) || 0)
  );

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
      className="h-2 overflow-hidden rounded-full bg-neutral-100"
    >
      <div
        className="h-full rounded-full bg-brand transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

function ExternalButton({ url, label }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-secondary"
    >
      {label}

      <i className="bi bi-box-arrow-up-right" />
    </a>
  );
}

function EmptyState({ icon, message }) {
  return (
    <div className="rounded-lg border border-neutral-200 py-8 text-center">
      <i className={`bi ${icon} text-3xl text-neutral-300`} />

      <p className="mt-2 text-xs text-muted">
        {message}
      </p>
    </div>
  );
}

function Note({ children }) {
  return (
    <div className="flex items-start gap-2 rounded-lg bg-neutral-50 p-3 text-xs leading-relaxed text-muted">
      <i className="bi bi-info-circle shrink-0 text-brand-ink" />

      <div className="min-w-0">
        {children}
      </div>
    </div>
  );
}
