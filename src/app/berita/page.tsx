import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import { PageHeader } from "@/components/PageHeader";
import { NewsFilterGrid } from "@/components/NewsFilterGrid";
import { getNewsList } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Berita & Publikasi",
  description:
    "Berita kegiatan sekolah, prestasi siswa, dan artikel edukasi SDN Sungapan.",
};

export default async function BeritaPage() {
  const articles = await getNewsList();

  return (
    <div className="pb-16">
      <PageHeader
        title="Berita & Publikasi"
        subtitle="Kumpulan liputan kegiatan siswa, prestasi akademik maupun non-akademik, serta informasi terbaru SDN Sungapan."
        breadcrumb="Berita"
      />

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <NewsFilterGrid articles={articles} />
      </div>
    </div>
  );
}
