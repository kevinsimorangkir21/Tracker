
"use client";

import { useEffect, useState } from "react";

const timeline = [
  {
    title: "Pengumuman Lowongan",
    date: "25 Nov – 9 Des 2026",
    start: "2026-11-25",
    end: "2026-12-09",
  },
  {
    title: "Pendaftaran",
    date: "27 Nov – 21 Des 2026",
    start: "2026-11-27",
    end: "2026-12-21",
  },
  {
    title: "Pengumuman Hasil Seleksi Administrasi",
    date: "5 – 8 Jan 2027",
    start: "2027-01-05",
    end: "2027-01-08",
  },
  {
    title: "Masa Sanggah Administrasi",
    date: "9 – 11 Jan 2027",
    start: "2027-01-09",
    end: "2027-01-11",
  },
  {
    title: "Pengumuman Pasca Sanggah Administrasi",
    date: "14 – 16 Jan 2027",
    start: "2027-01-14",
    end: "2027-01-16",
  },
  {
    title: "Pengumuman Jadwal SKD/Selkom",
    date: "27 Jan – 1 Feb 2027",
    start: "2027-01-27",
    end: "2027-02-01",
  },
  {
    title: "Pelaksanaan SKD/Selkom",
    date: "2 – 21 Feb 2027",
    start: "2027-02-02",
    end: "2027-02-21",
  },
  {
    title: "Pengumuman Hasil SKD/Selkom",
    date: "1 – 7 Mar 2027",
    start: "2027-03-01",
    end: "2027-03-07",
  },
  {
    title: "Pengumuman Jadwal SKB/SKT/SKTT",
    date: "24 – 29 Mar 2027",
    start: "2027-03-24",
    end: "2027-03-29",
  },
  {
    title: "Pelaksanaan SKB CAT/SKT CAT/SKTT CAT Metode CAT",
    date: "30 Mar – 6 Apr 2027",
    start: "2027-03-30",
    end: "2027-04-06",
  },
  {
    title: "Pelaksanaan SKB Tambahan/SKT non CAT/SKTT non CAT",
    date: "3 – 12 Apr 2027",
    start: "2027-04-03",
    end: "2027-04-12",
  },
  {
    title: "Pengumuman Pra Sanggah Hasil Integrasi Akhir",
    date: "15 – 20 Apr 2027",
    start: "2027-04-15",
    end: "2027-04-20",
  },
  {
    title: "Masa Sanggah Hasil Integrasi Akhir",
    date: "21 – 23 Apr 2027",
    start: "2027-04-21",
    end: "2027-04-23",
  },
  {
    title: "Pengumuman Pasca Sanggah Hasil Integrasi Akhir",
    date: "29 Apr – 2 Mei 2027",
    start: "2027-04-29",
    end: "2027-05-02",
  },
  {
    title: "Pengisian DRH",
    date: "3 – 17 Mei 2027",
    start: "2027-05-03",
    end: "2027-05-17",
  },
];

/* DATE FORMATTER */

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const calendarFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/* GET TODAY WIB */

function getToday(now) {
  const parts = calendarFormatter.formatToParts(now);

  const get = (type) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

/* CALCULATE DAYS */

function diffDays(from, to) {
  return Math.round(
    (Date.parse(to) - Date.parse(from)) / 86400000
  );
}

/* GET STATUS */

function getStatus(item, today) {
  if (!today) {
    return {
      type: "pending",
      label: "Memuat status...",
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

/* STATUS STYLES */

const statusStyles = {
  completed: {
    circle: "bg-green-100 text-green-600",
    text: "text-green-600",
    title: "text-neutral-500",
    background: "bg-white",
  },
  active: {
    circle: "bg-brand text-on-brand",
    text: "text-brand-ink",
    title: "text-foreground",
    background: "bg-brand-soft/40",
  },
  upcoming: {
    circle: "bg-neutral-100 text-neutral-500",
    text: "text-neutral-500",
    title: "text-foreground",
    background: "bg-white",
  },
  pending: {
    circle: "bg-neutral-100 text-neutral-400",
    text: "text-neutral-400",
    title: "text-foreground",
    background: "bg-white",
  },
};

/* MAIN COMPONENT */

export default function Timeline() {
  const [now, setNow] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const update = () => setNow(new Date());

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  const today = now ? getToday(now) : null;

  const items = timeline.map((item) => ({
    ...item,
    status: getStatus(item, today),
  }));

  const completed = items.filter(
    (item) => item.status.type === "completed"
  ).length;

  const active = items.filter(
    (item) => item.status.type === "active"
  ).length;

  const upcoming = items.filter(
    (item) => item.status.type === "upcoming"
  ).length;

  const progress = Math.round(
    (completed / timeline.length) * 100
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

  const filteredTimeline =
    filter === "all"
      ? items
      : items.filter((item) => item.status.type === filter);

  return (
    <section className="section-space bg-white">
      <div className="container-main">

        {/* HEADER */}
        <div className="mb-4">
          <h1 className="text-3xl font-bold tracking-tight">
            Timeline Seleksi CASN
          </h1>

          <p className="mt-2 text-sm text-muted">
            Jadwal dan tahapan pelaksanaan seleksi
            CASN 2026–2027.
          </p>
        </div>

        {/* REALTIME CLOCK */}
        <div className="
          mb-4 flex flex-wrap items-center
          justify-between gap-2
          rounded-lg border border-neutral-200
          px-4 py-3
        ">
          <div className="flex items-center gap-2">
            <span className="
              h-2 w-2 rounded-full bg-green-500
            " />

            <span className="text-xs font-semibold text-green-600">
              Real-time WIB
            </span>
          </div>

          <div className="text-xs text-muted">
            {now ? (
              <>
                {dateFormatter.format(now)}

                <span className="ml-2 font-semibold tabular-nums">
                  {timeFormatter.format(now)} WIB
                </span>
              </>
            ) : (
              "Memuat waktu..."
            )}
          </div>
        </div>

        {/* STATISTICS */}
        <div className="
          mb-4 grid grid-cols-2 gap-2
          lg:grid-cols-4
        ">
          <StatisticCard
            title="Total Tahapan"
            value={timeline.length}
            icon="bi-calendar3"
            color="text-foreground"
          />

          <StatisticCard
            title="Berlangsung"
            value={now ? active : "—"}
            icon="bi-hourglass-split"
            color="text-brand-ink"
          />

          <StatisticCard
            title="Akan Datang"
            value={now ? upcoming : "—"}
            icon="bi-clock"
            color="text-neutral-500"
          />

          <StatisticCard
            title="Sudah Berakhir"
            value={now ? completed : "—"}
            icon="bi-check-circle"
            color="text-green-600"
          />
        </div>

        {/* PROGRESS */}
        <div className="
          mb-5 rounded-lg
          border border-neutral-200 p-4
        ">
          <div className="
            mb-2 flex items-center
            justify-between gap-3
          ">
            <span className="text-sm font-semibold">
              Progres Seleksi
            </span>

            <span className="text-xs font-medium text-muted">
              {now
                ? `${completed} dari ${timeline.length} tahapan`
                : "Memuat..."}
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Progres seleksi CASN"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={now ? progress : undefined}
            className="
              h-2 overflow-hidden
              rounded-full bg-neutral-100
            "
          >
            <div
              className="
                h-full rounded-full bg-brand
                transition-all duration-300
              "
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-2 text-right text-xs font-semibold text-brand-ink">
            {now ? `${progress}% selesai` : "—"}
          </p>
        </div>

        {/* FILTER */}
        <div className="
          mb-3 overflow-x-auto
          border-b border-neutral-200
        ">
          <div className="flex min-w-max items-center gap-4">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`
                  flex items-center gap-2
                  whitespace-nowrap border-b-2
                  px-1 py-2.5 text-xs
                  font-medium transition-colors
                  ${
                    filter === item.id
                      ? "border-brand text-brand-ink"
                      : "border-transparent text-neutral-500 hover:text-brand-ink"
                  }
                `}
              >
                {item.label}

                <span className="
                  rounded-md bg-neutral-100
                  px-1.5 py-0.5 text-[10px]
                ">
                  {now || item.id === "all" ? item.count : "—"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* TIMELINE LIST */}
        {filteredTimeline.length > 0 ? (
          <ol className="
            m-0 list-none divide-y
            divide-neutral-200 rounded-lg
            border border-neutral-200 p-0
          ">
            {filteredTimeline.map((item) => {
              const styles = statusStyles[item.status.type];

              return (
                <li
                  key={item.title}
                  className={`
                    flex flex-col gap-3
                    px-4 py-3
                    first:rounded-t-lg
                    last:rounded-b-lg
                    sm:flex-row sm:items-center
                    sm:justify-between
                    ${styles.background}
                  `}
                >

                  {/* TITLE AND ICON */}
                  <div className="flex min-w-0 items-center gap-3">

                    <div
                      className={`
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        rounded-full text-sm
                        ${styles.circle}
                      `}
                    >
                      <i
                        className={`bi ${item.status.icon}`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h2
                        className={`
                          text-sm font-semibold
                          leading-relaxed
                          ${styles.title}
                        `}
                      >
                        {item.title}
                      </h2>

                      <p className="
                        mt-1 flex items-center
                        gap-2 text-xs text-muted
                      ">
                        <i
                          className="bi bi-calendar3"
                          aria-hidden="true"
                        />

                        {item.date}
                      </p>
                    </div>
                  </div>

                  {/* STATUS */}
                  <div className="
                    pl-12 text-left
                    sm:shrink-0 sm:pl-0 sm:text-right
                  ">
                    {item.status.type === "active" && (
                      <p className="
                        mb-1 text-[10px]
                        font-semibold uppercase
                        tracking-wide text-brand-ink
                      ">
                        Sedang berlangsung
                      </p>
                    )}

                    <p
                      className={`
                        text-xs font-semibold
                        ${styles.text}
                      `}
                    >
                      {item.status.label}
                    </p>
                  </div>

                </li>
              );
            })}
          </ol>
        ) : (
          <div className="
            rounded-lg border
            border-neutral-200 py-8
            text-center
          ">
            <i
              className="bi bi-calendar-x text-2xl text-neutral-300"
              aria-hidden="true"
            />

            <p className="mt-2 text-sm text-muted">
              Tidak ada tahapan pada kategori ini.
            </p>
          </div>
        )}

        {/* FOOTNOTE */}
        <div className="
          mt-4 flex items-start gap-2
          text-xs leading-relaxed text-muted
        ">
          <i
            className="bi bi-info-circle shrink-0 text-brand-ink"
            aria-hidden="true"
          />

          <p>
            Jadwal dapat berubah sewaktu-waktu.
            Pantau informasi terbaru melalui{" "}

            <a
              href="https://sscasn.bkn.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-ink hover:underline"
            >
              Portal SSCASN BKN.
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}

/* STATISTIC CARD */

function StatisticCard({ title, value, icon, color }) {
  return (
    <div className="
      rounded-lg border
      border-neutral-200 bg-white p-3
    ">
      <div className="
        flex items-center
        justify-between gap-2
      ">
        <span className="text-xs text-muted">
          {title}
        </span>

        <i
          className={`bi ${icon} ${color}`}
          aria-hidden="true"
        />
      </div>

      <p
        className={`
          mt-2 text-2xl font-bold
          tracking-tight tabular-nums
          ${color}
        `}
      >
        {value}
      </p>
    </div>
  );
}
