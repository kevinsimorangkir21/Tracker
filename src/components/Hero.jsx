
export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-white font-sans"
    >
      <div className="
        container-main mx-auto
        flex flex-col items-center
        pb-20 pt-32 text-center
        lg:pb-24 lg:pt-40
      ">

        {/* LABEL */}
        <div className="
          mb-6 inline-flex items-center gap-2
          text-xs font-semibold uppercase
          tracking-widest text-brand-ink
        ">
          <i className="bi bi-mortarboard" />
          Khusus S-1 Teknik Informatika
        </div>

        {/* TITLE */}
        <h1
          id="hero-title"
          className="
            max-w-4xl
            text-[clamp(2.5rem,5vw,4.5rem)]
            font-bold leading-[1.15]
            tracking-[-0.045em]
            text-foreground
          "
        >
          Temukan Formasi CASN 2026
          <br />

          <span className="text-brand-hover">
            Teknik Informatika.
          </span>
        </h1>

        {/* DESCRIPTION */}
        <p className="
          mt-6 max-w-2xl
          text-base leading-relaxed
          text-muted
        ">
          Cari dan eksplorasi formasi CASN berdasarkan
          instansi, jabatan, kuota, dan lokasi penempatan
          dalam satu platform.
        </p>

        {/* BUTTONS */}
        <div className="
          mt-8 flex flex-wrap
          justify-center gap-3
        ">
          <a
            href="#formasi"
            className="
              inline-flex items-center gap-2
              rounded-lg bg-brand
              px-6 py-3 text-sm
              font-semibold text-on-brand
              transition-colors hover:bg-brand-hover
            "
          >
            <i className="bi bi-search" />
            Cari Formasi
          </a>

          <a
            href="https://sscasn.bkn.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2
              rounded-lg border border-neutral-200
              px-6 py-3 text-sm font-medium
              text-foreground transition-colors
              hover:bg-neutral-50
            "
          >
            Portal SSCASN
            <i className="bi bi-arrow-up-right" />
          </a>
        </div>

        {/* DISCLAIMER */}
        <p className="
          mt-8 flex flex-wrap
          items-center justify-center gap-2
          text-xs text-muted
        ">
          <i className="bi bi-info-circle" />
          Platform independen, bukan situs resmi pemerintah.
        </p>

      </div>
    </section>
  );
}
