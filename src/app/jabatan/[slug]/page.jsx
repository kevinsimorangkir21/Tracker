
import { notFound } from "next/navigation";
import InstansiDetail from "@/components/InstansiDetail";

import {
  instansi,
  getInstansiBySlug,
} from "@/data/instansi";

export function generateStaticParams() {
  return instansi.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = getInstansiBySlug(slug);

  if (!data) {
    return {
      title: "Instansi Tidak Ditemukan",
    };
  }

  return {
    title: data.nama,
    description: `Informasi formasi, persyaratan, dokumen, SKD dan SKB ${data.nama} khusus S-1 Teknik Informatika.`,
  };
}

export default async function DetailPage({ params }) {
  const { slug } = await params;

  const data = getInstansiBySlug(slug);

  if (!data) {
    notFound();
  }

  return <InstansiDetail data={data} />;
}
