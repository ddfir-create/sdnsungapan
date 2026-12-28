import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Code2,
  Cpu,
  Globe,
  Info,
  Layers,
  Mail,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { isDemoMode } from "@/lib/app-mode";

export const metadata: Metadata = {
  title: "Informasi Developer",
  description:
    "Informasi pengembang website demo dan arsitektur sistem portal sekolah SDN Sungapan.",
};

const TECH_STACK = [
  { name: "Next.js 16 (App Router)", category: "Framework" },
  { name: "React 19 & TypeScript", category: "Frontend" },
  { name: "Tailwind CSS v4", category: "Styling" },
  { name: "Prisma ORM", category: "Database" },
];

const DEMO_FEATURES = [
  "Portal Profil Sekolah, Visi Misi, & Data GTK",
  "Sistem PPDB Online & Cek Status Pendaftaran",
  "Berita, Pengumuman, Agenda, & Galeri Kegiatan",
  "Pojok Belajar Digital & Pusat Unduhan Berkas",
  "Dashboard Admin CMS Terintegrasi",
];

export default function DeveloperPage() {
  return (
    <div className="pb-16">
      <PageHeader
        title="Informasi Developer"
        subtitle="Halaman informasi pengembang dan keterangan versi demo portal website SDN Sungapan."
        breadcrumb="Informasi Developer"
      />

      <div className="mx-auto mt-10 max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Demo Notice Banner */}
        {isDemoMode && (
          <div className="rounded-2xl border border-amber-300/80 bg-amber-50 p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                <Info className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-200/70 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-amber-900">
                  <Sparkles className="h-3.5 w-3.5" />
                  Versi Demo / Prototype
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                  Website Ini Saya buat GRATIS untuk kemajuan SDN Sungapan.
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  Seluruh tampilan, alur sistem, dan sebagian data pada website
                  ini ditampilkan sebagai simulasi/demonstrasi portal resmi
                  sekolah. Untuk implementasi penuh, penyesuaian fitur, atau
                  pengembangan lebih lanjut, silakan hubungi pengembang di bawah
                  ini.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Developer Profile & Tech Stack */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 to-blue-700 text-white shadow-sm">
                <Code2 className="h-8 w-8 text-amber-300" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Web Developer
                </p>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  D. Firmansyah
                </h2>
                <p className="text-sm text-slate-600">
                  MayFa Group | 0818670988<br />
                  ddfirmansyahzen@gmail.com
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">
              Merancang dan membangun sistem informasi sekolah berbasis web yang
              cepat, responsif, mudah dikelola melalui CMS admin, serta siap
              digunakan untuk kebutuhan publikasi sekolah maupun layanan
              PPDB online.
            </p>

            <div className="space-y-3 border-t border-slate-100 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Modul yang Tersedia di Demo Ini
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {DEMO_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Beranda
              </Link>
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <MessageSquare className="h-4 w-4 text-blue-700" />
                Halaman Kontak Sekolah
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {/* Tech Stack */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-blue-700" />
                <h3 className="text-base font-extrabold text-slate-900">
                  Teknologi yang Digunakan
                </h3>
              </div>
              <div className="grid gap-2.5">
                {TECH_STACK.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5"
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      {tech.name}
                    </span>
                    <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                      {tech.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info Layanan Pengembangan */}
            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-200 shadow-xs space-y-3">
              <div className="flex items-center gap-2.5 text-white">
                <Layers className="h-5 w-5 text-amber-400" />
                <h3 className="text-base font-extrabold">
                  Layanan Pengembangan
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                Tertarik menggunakan sistem portal sekolah ini untuk instansi
                Anda? Tersedia opsi kustomisasi domain, desain, dan integrasi
                database sesuai kebutuhan sekolah.
              </p>
              <div className="space-y-2 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-amber-400" />
                  <span>Status: Demo Preview (2026)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-amber-400" />
                  <span>Pengembang: D. Firmansyah</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
