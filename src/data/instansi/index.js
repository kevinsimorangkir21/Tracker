
import mahkamahAgung from "./mahkamah-agung";
import bpkp from "./bpkp";
import bpk from "./bpk";
import bssn from "./bssn";
import kejaksaanAgung from "./kejaksaan-agung";
import kemenham from "./kemenham";
import kemenhut from "./kemenhut";
import kemenkeu from "./kemenkeu";
import kemenkop from "./kemenkop";
import kemenkum from "./kemenkum";
import kemenlu from "./kemenlu";
import bgn from "./bgn";
import polri from "./polri";
import kemenkes from "./kemenkes";

export const allInstansi = [
  mahkamahAgung,
  bpkp,
  bpk,
  bssn,
  kejaksaanAgung,
  kemenham,
  kemenhut,
  kemenkeu,
  kemenkop,
  kemenkum,
  kemenlu,
  bgn,
  polri,
  kemenkes,
];

// Seluruh instansi tetap ditampilkan
export const instansi = allInstansi;

// Instansi dengan formasi sesuai
export const availableInstansi = allInstansi.filter(
  (item) =>
    item.eligible !== false &&
    item.status !== "pending-verification" &&
    (item.posisi?.length ?? 0) > 0
);

// Instansi tanpa formasi sesuai
export const unavailableInstansi = allInstansi.filter(
  (item) => item.eligible === false
);

// Instansi menunggu verifikasi
export const pendingInstansi = allInstansi.filter(
  (item) => item.status === "pending-verification"
);

// Detail instansi berdasarkan slug
export function getInstansiBySlug(slug) {
  return allInstansi.find(
    (item) => item.slug === slug
  );
}

export default instansi;
