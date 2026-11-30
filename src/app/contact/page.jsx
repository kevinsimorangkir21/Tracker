
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CONTACT_EMAIL = "mastercamp436@gmail.com";

const initialForm = {
  name: "",
  email: "",
  category: "",
  subject: "",
  message: "",
};

const categories = [
  "Pertanyaan Umum",
  "Koreksi Data Formasi",
  "Pembaruan Dokumen Instansi",
  "Informasi SKD dan SKB",
  "Laporan Bug Website",
  "Saran dan Masukan",
  "Lainnya",
];

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `[CASN Tracker 2026] ${form.category} - ${form.subject}`
    );

    const body = encodeURIComponent(
      [
        "Halo Pengelola CASN Tracker 2026,",
        "",
        `Nama: ${form.name}`,
        `Email: ${form.email}`,
        `Kategori: ${form.category}`,
        "",
        "Pesan:",
        form.message,
        "",
        "Terima kasih.",
      ].join("\n")
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setSuccess(true);
  };

  const inputClass = `
    h-11 w-full rounded-lg
    border border-neutral-200
    bg-white px-3 text-sm
    outline-none transition-colors
    placeholder:text-neutral-400
    focus:border-brand
    focus:ring-2 focus:ring-brand/10
  `;

  return (
    <section className="section-space bg-white">
      <div className="container-main">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-5"
        >
          <h1 className="text-3xl font-bold tracking-tight">
            Hubungi Kami
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Punya pertanyaan, saran, atau menemukan
            informasi formasi yang kurang tepat?
            Sampaikan kepada pengelola CASN Tracker 2026.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="grid items-start gap-4 lg:grid-cols-[0.8fr_1.2fr]">

          {/* CONTACT INFORMATION */}
          <div className="space-y-3">

            <InfoCard
              icon="bi-envelope"
              title="Email Pengelola"
              description="Pertanyaan, informasi, dan masukan mengenai website."
            >
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="break-all text-sm font-semibold text-brand-ink hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </InfoCard>

            <InfoCard
              icon="bi-database-check"
              title="Koreksi Data Formasi"
              description="Laporkan apabila terdapat kesalahan jumlah kebutuhan, kualifikasi pendidikan, lokasi penempatan, atau persyaratan instansi."
            />

            <InfoCard
              icon="bi-file-earmark-text"
              title="Pembaruan Dokumen"
              description="Bantu kami melengkapi informasi dengan menyertakan tautan pengumuman resmi terbaru dari instansi terkait."
            />

            <InfoCard
              icon="bi-bug"
              title="Laporan Kendala Website"
              description="Sampaikan apabila menemukan halaman yang tidak dapat diakses, kesalahan tampilan, atau fitur yang tidak berfungsi."
            />

            {/* INDEPENDENT PLATFORM */}
            <div className="rounded-xl border border-neutral-200 p-4">

              <div className="flex items-center gap-2">
                <i className="bi bi-info-circle text-brand-ink" />

                <h3 className="text-sm font-semibold">
                  Platform Independen
                </h3>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                CASN Tracker 2026 merupakan platform
                informasi independen yang berfokus pada
                penghimpunan formasi CASN khusus
                S-1 Teknik Informatika.
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                Website ini bukan bagian resmi dari
                BKN, SSCASN, maupun instansi pemerintah.
              </p>

              <a
                href="https://sscasn.bkn.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-brand-ink hover:underline"
              >
                Kunjungi Portal SSCASN

                <i className="bi bi-box-arrow-up-right" />
              </a>
            </div>

          </div>

          {/* CONTACT FORM */}
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"
          >

            {/* FORM HEADER */}
            <div className="mb-5">
              <h2 className="text-lg font-bold">
                Kirim Pesan
              </h2>

              <p className="mt-1 text-xs leading-relaxed text-muted">
                Lengkapi formulir berikut untuk
                menyampaikan pesan kepada pengelola.
              </p>
            </div>

            {/* NOTIFICATION */}
            {success && (
              <div
                role="status"
                className="mb-4 flex items-start gap-3 rounded-lg border border-amber-200 bg-brand-soft p-3"
              >
                <i className="bi bi-envelope-check text-lg text-brand-ink" />

                <div className="flex-1">
                  <p className="text-sm font-semibold text-brand-ink">
                    Draf Pesan Disiapkan
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Lanjutkan pengiriman melalui aplikasi
                    email Anda. Pesan belum dikirim
                    secara otomatis.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  aria-label="Tutup notifikasi"
                  className="text-muted hover:text-brand-ink"
                >
                  <i className="bi bi-x-lg" />
                </button>
              </div>
            )}

            <div className="space-y-4">

              {/* NAME & EMAIL */}
              <div className="grid gap-4 sm:grid-cols-2">

                <Field
                  label="Nama"
                  htmlFor="name"
                  required
                >
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Nama Anda"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                    maxLength={100}
                    required
                  />
                </Field>

                <Field
                  label="Alamat Email"
                  htmlFor="email"
                  required
                >
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    maxLength={254}
                    required
                  />
                </Field>

              </div>

              {/* CATEGORY */}
              <Field
                label="Kategori Pesan"
                htmlFor="category"
                required
              >
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="" disabled>
                    Pilih kategori pesan
                  </option>

                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </Field>

              {/* SUBJECT */}
              <Field
                label="Subjek"
                htmlFor="subject"
                required
              >
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Contoh: Koreksi jumlah formasi BGN"
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass}
                  maxLength={150}
                  required
                />
              </Field>

              {/* MESSAGE */}
              <Field
                label="Pesan"
                htmlFor="message"
                required
              >
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tuliskan pesan, saran, atau informasi yang ingin disampaikan..."
                  value={form.message}
                  onChange={handleChange}
                  maxLength={2000}
                  required
                  className="
                    w-full resize-y
                    rounded-lg border border-neutral-200
                    bg-white p-3 text-sm leading-relaxed
                    outline-none transition-colors
                    placeholder:text-neutral-400
                    focus:border-brand
                    focus:ring-2 focus:ring-brand/10
                  "
                />

                <div className="mt-1 flex justify-end text-xs text-muted">
                  {form.message.length}/2000 karakter
                </div>
              </Field>

              {/* PRIVACY NOTICE */}
              <div className="flex items-start gap-2 rounded-lg bg-neutral-50 p-3">
                <i className="bi bi-shield-check shrink-0 text-brand-ink" />

                <p className="text-xs leading-relaxed text-muted">
                  Jangan menyertakan NIK, nomor KK,
                  kata sandi, atau dokumen pribadi
                  yang bersifat rahasia.
                </p>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-2">
                <button
                  type="reset"
                  onClick={() => {
                    setForm(initialForm);
                    setSuccess(false);
                  }}
                  className="
                    inline-flex h-11 items-center
                    justify-center gap-2
                    rounded-lg border border-neutral-200
                    px-4 text-sm font-medium
                    transition-colors hover:bg-neutral-50
                  "
                >
                  <i className="bi bi-arrow-counterclockwise" />

                  Reset
                </button>

                <button
                  type="submit"
                  className="
                    flex h-11 flex-1 items-center
                    justify-center gap-2 rounded-lg
                    bg-brand px-4 text-sm
                    font-semibold text-neutral-950
                    transition-colors
                    hover:bg-brand-hover
                  "
                >
                  Lanjutkan ke Email

                  <i className="bi bi-send" />
                </button>
              </div>

            </div>

          </motion.form>

        </div>

        {/* FOOTNOTE */}
        <div className="mt-5 flex items-start gap-2 border-t border-neutral-200 pt-4">
          <i className="bi bi-info-circle shrink-0 text-muted" />

          <p className="text-xs leading-relaxed text-muted">
            Untuk pertanyaan resmi mengenai pendaftaran,
            seleksi administrasi, SKD, SKB, dan pengumuman
            kelulusan, silakan menghubungi helpdesk
            instansi terkait atau SSCASN BKN.
          </p>
        </div>

      </div>
    </section>
  );
}

/* ========================================
   FORM FIELD
======================================== */

function Field({
  label,
  htmlFor,
  required,
  children,
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      {children}
    </div>
  );
}

/* ========================================
   INFORMATION CARD
======================================== */

function InfoCard({
  icon,
  title,
  description,
  children,
}) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white p-4 transition-colors hover:border-brand">

      <div className="flex items-start gap-3">

        <div className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-lg bg-brand-soft
          text-lg text-brand-ink
        ">
          <i
            className={`bi ${icon}`}
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold">
            {title}
          </h3>

          <p className="mt-1 text-xs leading-relaxed text-muted">
            {description}
          </p>

          {children && (
            <div className="mt-2">
              {children}
            </div>
          )}
        </div>

      </div>

    </article>
  );
}
