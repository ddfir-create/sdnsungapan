import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import {
  Bell,
  Calendar,
  Download,
  FileText,
  MapPin,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  getAgendaEvents,
  getAnnouncements,
  getDownloads,
} from "@/lib/cms";

export const metadata: Metadata = {
  title: "Info Sekolah",
  description:
    "Pengumuman resmi, agenda kegiatan, dan pusat unduhan dokumen SDN Sungapan.",
};

function formatDateId(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function InfoSekolahPage() {
  const [announcements, agendaEvents, downloads] = await Promise.all([
    getAnnouncements(),
    getAgendaEvents(),
    getDownloads(),
  ]);

  return (
    <div className="pb-16">
      <PageHeader
        title="Informasi Sekolah"
        subtitle="Pusat pengumuman resmi, kalender agenda kegiatan, serta unduhan dokumen dan formulir sekolah."
        breadcrumb="Info Sekolah"
      />

      <div className="mx-auto mt-10 max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        {/* Pengumuman */}
        <section id="pengumuman" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Pengumuman Resmi
              </h2>
              <p className="text-sm text-slate-500">
                Informasi terbaru untuk orang tua/wali murid dan peserta didik
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {announcements.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      {item.category}
                    </span>
                    {item.urgent && (
                      <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
                        Penting
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  Diterbitkan: {formatDateId(item.date)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Agenda */}
        <section id="agenda" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Agenda Kegiatan Sekolah
              </h2>
              <p className="text-sm text-slate-500">
                Jadwal kegiatan akademik, kesiswaan, dan rapat komite
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {agendaEvents.map((ag) => (
              <div
                key={ag.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-blue-700 text-white">
                  <span className="text-xl font-extrabold leading-none">
                    {ag.dayNumber}
                  </span>
                  <span className="mt-1 text-[11px] font-bold uppercase text-amber-300">
                    {ag.monthShort}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-blue-700">
                    {ag.category} • {ag.time}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    {ag.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {ag.description}
                  </p>
                  <div className="flex items-center gap-1 pt-1 text-xs font-medium text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    <span>{ag.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pusat Unduhan */}
        <section id="unduhan" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Pusat Unduhan Berkas
              </h2>
              <p className="text-sm text-slate-500">
                Dokumen resmi, formulir administrasi, dan kalender pendidikan
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {downloads.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-blue-700">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                        {doc.category}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {doc.fileFormat} • {doc.fileSize}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                      {doc.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {doc.description}
                    </p>
                  </div>
                </div>
                <a
                  href={doc.fileUrl}
                  download={doc.fileUrl.startsWith("/") ? true : undefined}
                  target={doc.fileUrl.startsWith("http") ? "_blank" : undefined}
                  rel={
                    doc.fileUrl.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-700 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-700 hover:text-white"
                >
                  <Download className="h-4 w-4" />
                  <span>Unduh Berkas</span>
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
