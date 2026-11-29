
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

/* GET CURRENT DATE WIB */
function getToday(now) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const get = (type) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

/* CALCULATE CALENDAR DAYS */
function diffDays(from, to) {
  return Math.round(
    (Date.parse(to) - Date.parse(from)) / 86400000
  );
}

/* GET EVENT STATUS */
function getStatus(item, today) {
  if (!today) {
    return {
      type: "pending",
      label: "",
      icon: "bi-clock",
    };
  }

  // Completed
  if (today > item.end) {
    return {
      type: "completed",
      label: "Sudah berakhir",
      icon: "bi-check-lg",
    };
  }

  // Ongoing
  if (today >= item.start && today <= item.end) {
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

  // Upcoming
  const remaining = diffDays(today, item.start);

  return {
    type: "upcoming",
    label: `${remaining} hari lagi`,
    icon: "bi-clock",
  };
}

/* STATUS STYLES */
const statusStyles = {
  completed: {
    icon: "bg-green-50 text-green-600",
    text: "text-green-600",
    title: "text-neutral-500",
  },

  active: {
    icon: "bg-brand text-on-brand",
    text: "text-brand-ink",
    title: "text-foreground",
  },

  upcoming: {
    icon: "bg-neutral-100 text-neutral-500",
    text: "text-neutral-500",
    title: "text-foreground",
  },

  pending: {
    icon: "bg-neutral-100 text-neutral-400",
    text: "text-neutral-400",
    title: "text-foreground",
  },
};

export default function Information() {
  const [now, setNow] = useState(null);

  /* REALTIME UPDATE */
  useEffect(() => {
    const update = () => setNow(new Date());

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  const today = now ? getToday(now) : null;

  const completed = today
    ? timeline.filter((item) => today > item.end).length
    : 0;

  const active = today
    ? timeline.filter(
        (item) => today >= item.start && today <= item.end
      ).length
    : 0;

  const progress = (completed / timeline.length) * 100;

  return (
    <section
      id="timeline"
      className="section-space scroll-mt-24 bg-white"
    >
      <div className="container-main">

        {/* HEADER */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">
            Timeline Seleksi CASN 2026
          </h2>

          <p className="mt-2 text-sm text-muted">
            Jadwal dan tahapan pelaksanaan seleksi CASN 2026–2027.
          </p>
        </div>

        {/* REALTIME DATE */}
        <div className="
          mb-8 flex flex-wrap items-center
          justify-between gap-3
          border-b border-neutral-200 pb-5
        ">
          <div className="flex items-center gap-2 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="
                absolute inline-flex h-full w-full
                animate-ping rounded-full
                bg-green-500 opacity-50
              " />

              <span className="
                relative inline-flex h-2 w-2
                rounded-full bg-green-500
              " />
            </span>

            <span className="font-medium text-green-600">
              Real-time
            </span>
          </div>

          <div className="text-right text-xs text-muted">
            {now ? (
              <>
                {dateFormatter.format(now)}

                <span className="ml-2 font-medium tabular-nums">
                  {timeFormatter.format(now)} WIB
                </span>
              </>
            ) : (
              "Memuat waktu..."
            )}
          </div>
        </div>

        {/* PROGRESS */}
        <div className="mb-10">
          <div className="
            mb-3 flex flex-wrap items-center
            justify-between gap-2 text-sm
          ">
            <span className="font-semibold">
              Progres Seleksi
            </span>

            <span className="text-muted">
              {completed}/{timeline.length} tahapan selesai
            </span>
          </div>

          <div
            className="
              h-2 w-full overflow-hidden
              rounded-full bg-neutral-100
            "
            role="progressbar"
            aria-label="Progres seleksi CASN"
            aria-valuenow={completed}
            aria-valuemin={0}
            aria-valuemax={timeline.length}
          >
            <div
              className="
                h-full rounded-full bg-brand
                transition-all duration-500
              "
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <div className="
            mt-3 flex flex-wrap items-center
            justify-between gap-2 text-xs
          ">
            <span className="text-muted">
              {active} tahapan sedang berlangsung
            </span>

            <span className="font-semibold text-brand-ink">
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* TIMELINE */}
        <ol className="
          relative ml-4 list-none
          border-l border-neutral-200 pl-0
        ">
          {timeline.map((item) => {
            const status = getStatus(item, today);
            const styles = statusStyles[status.type];

            return (
              <li
                key={item.title}
                className="relative pb-8 pl-8 last:pb-0"
              >

                {/* STATUS ICON */}
                <span
                  className={`
                    absolute -left-4 top-0
                    flex h-8 w-8 items-center
                    justify-center rounded-full
                    text-sm ring-4 ring-white
                    ${styles.icon}
                  `}
                >
                  <i
                    className={`bi ${status.icon}`}
                    aria-hidden="true"
                  />
                </span>

                {/* CONTENT */}
                <div className="pt-1">

                  <div className="
                    flex flex-wrap items-center gap-2
                  ">
                    <h3
                      className={`
                        text-base font-semibold
                        ${styles.title}
                      `}
                    >
                      {item.title}
                    </h3>

                    {status.type === "active" && (
                      <span className="
                        rounded-md bg-brand-soft
                        px-2 py-1 text-[10px]
                        font-semibold text-brand-ink
                      ">
                        Sedang berlangsung
                      </span>
                    )}
                  </div>

                  {/* DATE */}
                  <p className="
                    mt-2 flex items-center gap-2
                    text-sm text-muted
                  ">
                    <i
                      className="bi bi-calendar3"
                      aria-hidden="true"
                    />

                    {item.date}
                  </p>

                  {/* COUNTDOWN */}
                  {status.label && (
                    <p
                      className={`
                        mt-1 text-xs font-medium
                        ${styles.text}
                      `}
                    >
                      {status.label}
                    </p>
                  )}

                </div>

              </li>
            );
          })}
        </ol>

        {/* FOOTNOTE */}
        <div className="
          mt-10 flex items-start gap-2
          border-t border-neutral-200
          pt-5 text-xs leading-relaxed text-muted
        ">
          <i className="bi bi-info-circle shrink-0" />

          <p>
            Jadwal dapat berubah sewaktu-waktu.
            Pantau informasi resmi melalui{" "}

            <a
              href="https://sscasn.bkn.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="
                font-semibold text-brand-ink
                hover:underline
              "
            >
              SSCASN BKN
              <i className="bi bi-arrow-up-right ml-1" />
            </a>.
          </p>
        </div>

      </div>
    </section>
  );
}
