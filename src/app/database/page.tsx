import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import { BookOpen, GraduationCap, School, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { getAcademicDatabaseSummary, getSchoolProfile } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Database Sekolah",
  description:
    "Transparansi rekap data peserta didik, rombongan belajar, guru, dan tenaga kependidikan SDN Sungapan.",
};

export default async function DatabasePage() {
  const [profile, db] = await Promise.all([
    getSchoolProfile(),
    getAcademicDatabaseSummary(),
  ]);

  return (
    <div className="pb-16">
      <PageHeader
        title="Database Sekolah"
        subtitle={`Rekapitulasi data peserta didik, rombongan belajar, dan pendidik ${profile.name} Tahun Ajaran ${db.academicYear}.`}
        breadcrumb="Database"
      />

      <div className="mx-auto mt-10 max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Ringkasan */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Peserta Didik",
              value: db.totalStudents,
              icon: Users,
              color: "bg-blue-50 text-blue-700",
            },
            {
              label: "Jumlah Rombel",
              value: db.totalRombel,
              icon: School,
              color: "bg-amber-50 text-amber-700",
            },
            {
              label: "Jumlah Pendidik (Guru)",
              value: db.totalTeachers,
              icon: GraduationCap,
              color: "bg-emerald-50 text-emerald-700",
            },
            {
              label: "Tenaga Kependidikan",
              value: db.totalStaff,
              icon: BookOpen,
              color: "bg-violet-50 text-violet-700",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {card.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-600">
                    {card.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabel Rombel & Siswa */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Rekap Peserta Didik per Tingkat Kelas
            </h2>
            <p className="text-xs text-slate-500">
              Data ringkasan Tahun Ajaran {db.academicYear} (siap disinkronkan
              dengan CMS/DAPODIK)
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
                <tr>
                  <th className="px-6 py-3.5">Tingkat Kelas</th>
                  <th className="px-6 py-3.5 text-center">Jumlah Rombel</th>
                  <th className="px-6 py-3.5 text-center">Laki-laki</th>
                  <th className="px-6 py-3.5 text-center">Perempuan</th>
                  <th className="px-6 py-3.5 text-center">Total Siswa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {db.classes.map((row) => (
                  <tr key={row.grade} className="hover:bg-slate-50/80">
                    <td className="px-6 py-3.5 font-bold text-slate-900">
                      {row.grade}
                    </td>
                    <td className="px-6 py-3.5 text-center text-slate-700">
                      {row.rombel}
                    </td>
                    <td className="px-6 py-3.5 text-center text-slate-700">
                      {row.male}
                    </td>
                    <td className="px-6 py-3.5 text-center text-slate-700">
                      {row.female}
                    </td>
                    <td className="px-6 py-3.5 text-center font-bold text-blue-700">
                      {row.total}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-blue-50/70 font-extrabold text-slate-900">
                <tr>
                  <td className="px-6 py-3.5">Total Keseluruhan</td>
                  <td className="px-6 py-3.5 text-center">{db.totalRombel}</td>
                  <td className="px-6 py-3.5 text-center">
                    {db.classes.reduce((acc, c) => acc + c.male, 0)}
                  </td>
                  <td className="px-6 py-3.5 text-center">
                    {db.classes.reduce((acc, c) => acc + c.female, 0)}
                  </td>
                  <td className="px-6 py-3.5 text-center text-blue-800">
                    {db.totalStudents}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
