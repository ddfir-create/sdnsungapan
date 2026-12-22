import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import { Award, BookOpen, CheckCircle2, MapPin, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { getSchoolProfile, getStaffMembers } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Profil Sekolah & GTK",
  description:
    "Profil lengkap, visi, misi, sejarah, dan data Guru & Tenaga Kependidikan SDN Sungapan Kadudampit Sukabumi.",
};

export default async function ProfilPage() {
  const [profile, staffList] = await Promise.all([
    getSchoolProfile(),
    getStaffMembers(),
  ]);

  return (
    <div className="pb-16">
      <PageHeader
        title={`Profil ${profile.name}`}
        subtitle={`${profile.tagline} — ${profile.address}, ${profile.district}, ${profile.regency}.`}
        breadcrumb="Profil Sekolah"
      />

      <div className="mx-auto mt-10 max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Identitas & Sejarah */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="mb-4 text-lg font-extrabold text-slate-900">
              Identitas Satuan Pendidikan
            </h2>
            <dl className="divide-y divide-slate-100 text-sm">
              {[
                { label: "Nama Sekolah", value: profile.name },
                { label: "NPSN", value: profile.npsn },
                { label: "NSS", value: profile.nss },
                { label: "Status", value: profile.status },
                {
                  label: "SK Pendirian Sekolah",
                  value: `${profile.skPendirian} (Tgl: ${profile.tglPendirian})`,
                },
                { label: "Akreditasi", value: profile.accreditation },
                {
                  label: "SK Akreditasi",
                  value: `${profile.skAkreditasi} (Tgl: ${profile.tglAkreditasi})`,
                },
                { label: "Kurikulum", value: profile.curriculum },
                {
                  label: "Alamat",
                  value: `${profile.address}, ${profile.district}, ${profile.regency}, ${profile.province} ${profile.postalCode}`,
                },
                { label: "Email", value: profile.email },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 py-2.5 sm:flex-row sm:justify-between sm:gap-4"
                >
                  <dt className="font-semibold text-slate-500">{row.label}</dt>
                  <dd className="font-semibold text-slate-900 sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="mb-3 flex items-center gap-2 text-blue-700">
                <BookOpen className="h-5 w-5" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Tentang &amp; Sejarah Singkat
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-slate-600">
                {profile.history.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-blue-50 p-3.5 text-xs font-medium text-blue-900">
                <MapPin className="h-4 w-4 shrink-0 text-blue-700" />
                <span>
                  Lokasi: {profile.address}, {profile.district},{" "}
                  {profile.regency}, {profile.province}
                </span>
              </div>
            </div>

            {/* Visi & Misi */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="mb-3 flex items-center gap-2 text-amber-600">
                <Award className="h-5 w-5" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Visi &amp; Misi Sekolah
                </h2>
              </div>
              <div className="mb-4 rounded-xl border-l-4 border-blue-700 bg-blue-50/70 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Visi
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  &ldquo;{profile.vision}&rdquo;
                </p>
              </div>
              <div>
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Misi
                </div>
                <ul className="space-y-2">
                  {profile.missions.map((mission, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Direktori Guru & Tendik */}
        <section id="gtk" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Guru &amp; Tenaga Kependidikan (GTK)
              </h2>
              <p className="text-sm text-slate-500">
                Daftar pendidik dan staf administrasi aktif {profile.name}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {staffList.map((staff) => (
              <div
                key={staff.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <img
                  src={staff.photoUrl}
                  alt={staff.name}
                  className="h-16 w-16 shrink-0 rounded-full border border-slate-200 bg-slate-50 object-cover"
                />
                <div className="min-w-0">
                  <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-700">
                    {staff.category === "pimpinan"
                      ? "Pimpinan"
                      : staff.category === "guru"
                      ? "Pendidik"
                      : "Tenaga Kependidikan"}
                  </span>
                  <h3 className="mt-1 truncate text-sm font-bold text-slate-900">
                    {staff.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-700">
                    {staff.position} • {staff.subjectOrClass}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    NIP: {staff.nip} • {staff.education}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
