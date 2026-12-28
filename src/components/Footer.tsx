import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { SchoolProfile } from "@/types/cms";
import { VisitorStatsWidget } from "@/components/VisitorStatsWidget";

interface FooterProps {
  profile: SchoolProfile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-sdn.png"
                alt={`Logo ${profile.name}`}
                className="h-11 w-11 shrink-0 object-contain"
              />
              <div>
                <div className="text-lg font-bold text-white">
                  {profile.name}
                </div>
                <div className="text-xs text-slate-400">
                  NPSN {profile.npsn} • {profile.status}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {profile.motto}. Mewujudkan pendidikan dasar yang berkualitas,
              berkarakter, dan transparan bagi masyarakat {profile.district}.
            </p>
          </div>

          {/* Tautan Cepat */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Tautan Cepat
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/profil" className="hover:text-amber-300 transition">
                  Profil &amp; Visi Misi
                </Link>
              </li>
              <li>
                <Link href="/profil#gtk" className="hover:text-amber-300 transition">
                  Data Guru &amp; Tendik
                </Link>
              </li>
              <li>
                <Link href="/berita" className="hover:text-amber-300 transition">
                  Berita &amp; Artikel
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-amber-300 transition">
                  Galeri Foto &amp; Video
                </Link>
              </li>
              <li>
                <Link href="/database" className="hover:text-amber-300 transition">
                  Database Sekolah
                </Link>
              </li>
            </ul>
          </div>

          {/* Info Sekolah */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Info &amp; Layanan
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/ppdb"
                  className="hover:text-amber-300 transition font-semibold text-amber-200"
                >
                  PPDB Online
                </Link>
              </li>
              <li>
                <Link
                  href="/belajar"
                  className="hover:text-amber-300 transition"
                >
                  Pojok Belajar Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/info-sekolah#pengumuman"
                  className="hover:text-amber-300 transition"
                >
                  Pengumuman Resmi
                </Link>
              </li>
              <li>
                <Link
                  href="/info-sekolah#agenda"
                  className="hover:text-amber-300 transition"
                >
                  Agenda Kegiatan
                </Link>
              </li>
              <li>
                <Link
                  href="/info-sekolah#unduhan"
                  className="hover:text-amber-300 transition"
                >
                  Pusat Unduhan Berkas
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-amber-300 transition">
                  Hubungi Sekolah
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Kontak Sekolah
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  {profile.address}, {profile.district}, {profile.regency},{" "}
                  {profile.province} {profile.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{profile.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{profile.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{profile.operationalHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <VisitorStatsWidget />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {profile.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            Web Developer:{" "}
            <Link
              href="/developer"
              className="text-slate-300 underline decoration-slate-600 underline-offset-4 transition hover:text-amber-300 hover:decoration-amber-300"
            >
              D. Firmansyah
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
