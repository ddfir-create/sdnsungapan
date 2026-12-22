import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { LearningHub } from "@/components/LearningHub";
import { getLearningResources, getSchoolProfile } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pojok Belajar Digital",
  description:
    "Kumpulan video pembelajaran YouTube Kelas 1-6 SD serta buku pelajaran dan literasi anak SDN Sungapan.",
};

export default async function BelajarPage() {
  const [profile, resources] = await Promise.all([
    getSchoolProfile(),
    getLearningResources(),
  ]);

  return (
    <div className="pb-16">
      <PageHeader
        title={`Pojok Belajar ${profile.name}`}
        subtitle="Kumpulan video pembelajaran anak SD Kelas 1–6 serta buku pelajaran dan bacaan literasi yang dapat dibaca online maupun diunduh."
        breadcrumb="Pojok Belajar"
      />

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <LearningHub items={resources} />
      </div>
    </div>
  );
}
