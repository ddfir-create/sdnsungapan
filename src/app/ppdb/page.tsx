import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PpdbPortal } from "@/components/PpdbPortal";
import { getSchoolProfile } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "PPDB Online",
  description:
    "Formulir Pendaftaran Peserta Didik Baru (PPDB) Online, cek status seleksi, dan cetak bukti pendaftaran SDN Sungapan.",
};

export default async function PpdbPage() {
  const profile = await getSchoolProfile();

  return (
    <div className="pb-16 print:pb-0">
      <PageHeader
        title={`PPDB Online ${profile.name}`}
        subtitle="Penerimaan Peserta Didik Baru Tahun Ajaran 2026/2027 — Daftar online, cek status verifikasi, dan cetak bukti pendaftaran."
        breadcrumb="PPDB Online"
      />

      <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 lg:px-8 print:mt-0 print:max-w-none print:px-0">
        <PpdbPortal profile={profile} />
      </div>
    </div>
  );
}
