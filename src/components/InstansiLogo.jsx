
"use client";

import { useState } from "react";

const logos = {
  "mahkamah agung":
    "Logo Mahkamah Agung RI.png",

  "kementerian keuangan":
    "Seal of the Ministry of Finance of the Republic of Indonesia.svg",

  "kementerian dalam negeri":
    "Seal of the Ministry of Internal Affairs of the Republic of Indonesia (2020 version).svg",

  "kementerian luar negeri":
    "Seal of the Ministry of Foreign Affairs of the Republic of Indonesia.svg",

  "kementerian komunikasi dan digital":
    "Logo of Ministry of Communication and Digital Affairs of Indonesia (2024) (logo only).svg",

  "kementerian kesehatan":
    "Logo Kementerian Kesehatan Republik Indonesia (2024 rev).svg",

  "kementerian ketenagakerjaan":
    "Logo Kementerian Ketenagakerjaan (2016).png",

  "kementerian kehutanan":
    "Logo Kementerian Kehutanan RI (2024) (cropped).png",
};

function getLogo(nama) {
  const normalized = (nama || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\s+(republik indonesia|ri)$/, "")
    .trim();

  const file = logos[normalized];

  if (!file) return null;

  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    file.replaceAll(" ", "_")
  )}`;
}

function LogoImage({ nama, src }) {
  const [error, setError] = useState(false);

  return (
    <div className="
      flex h-14 w-14 shrink-0
      items-center justify-center
      overflow-hidden rounded-lg
      border border-neutral-200
      bg-white p-2
    ">
      {src && !error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`Logo ${nama}`}
          loading="lazy"
          decoding="async"
          onError={() => setError(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <i
          className="bi bi-bank2 text-2xl text-brand-ink"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export default function InstansiLogo({ nama, logoUrl }) {
  const src = logoUrl || getLogo(nama);

  return (
    <LogoImage
      key={`${nama}-${src}`}
      nama={nama}
      src={src}
    />
  );
}
