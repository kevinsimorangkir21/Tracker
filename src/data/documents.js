import { allInstansi } from "./instansi";

export const documents = allInstansi.map((item) => ({
  id: item.id,
  nama: item.nama,
  logoUrl: item.logoUrl,
  eligible: item.eligible !== false,
  dokumen: item.dokumen ?? [],
}));