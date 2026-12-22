import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import { PageHeader } from "@/components/PageHeader";
import { GalleryFilterGrid } from "@/components/GalleryFilterGrid";
import { getGalleryItems } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Galeri Foto & Video",
  description:
    "Dokumentasi foto dan video kegiatan belajar mengajar serta acara sekolah SDN Sungapan.",
};

export default async function GaleriPage() {
  const items = await getGalleryItems();

  return (
    <div className="pb-16">
      <PageHeader
        title="Galeri Foto & Video"
        subtitle="Dokumentasi aktivitas belajar, ekstrakurikuler, prestasi, dan lingkungan asri SDN Sungapan."
        breadcrumb="Galeri"
      />

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <GalleryFilterGrid items={items} />
      </div>
    </div>
  );
}
