import Link from "next/link";

export const dynamic = "force-dynamic";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  ClipboardList,
  Download,
  GraduationCap,
  MapPin,
  Phone,
  PlayCircle,
  Users,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import {
  getAgendaEvents,
  getAnnouncements,
  getGalleryItems,
  getHeroSlides,
  getNewsList,
  getQuickServices,
  getSchoolProfile,
  getSchoolStats,
  getStaffMembers,
} from "@/lib/cms";

function formatDateId(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const statIcons = {
  users: Users,
  graduation: GraduationCap,
  book: BookOpen,
  award: Award,
};

const serviceIcons = {
  clipboard: ClipboardList,
  book: BookOpen,
  calendar: Calendar,
  download: Download,
  users: Users,
  phone: Phone,
};

export default async function HomePage() {
  const [
    profile,
    heroSlides,
    stats,
    quickServices,
    newsList,
    announcements,
    agendaEvents,
    staffMembers,
    galleryItems,
  ] = await Promise.all([
    getSchoolProfile(),
    getHeroSlides(),
    getSchoolStats(),
    getQuickServices(),
    getNewsList(3),
    getAnnouncements(3),
    getAgendaEvents(4),
    getStaffMembers(),
    getGalleryItems(),
  ]);

  const previewStaff = staffMembers.slice(0, 4);
  const previewGallery = galleryItems.slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Slider */}
      <HeroSlider slides={heroSlides} />

      {/* 2. Statistik Sekolah */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = statIcons[stat.icon];
            return (
              <div
                key={stat.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold text-slate-900">
                      {stat.value}
                    </span>
                    {stat.suffix && (
                      <span className="text-xs font-semibold text-blue-700">
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-800">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500">{stat.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Layanan Cepat / Akses Informasi */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickServices.map((srv) => {
            const Icon = serviceIcons[srv.icon];
            return (
              <Link
                key={srv.id}
                href={srv.href}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    {srv.badge && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                        {srv.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-700">
                    {srv.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {srv.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                  <span>Buka layanan</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Sambutan Kepala Sekolah */}
      <section className="bg-white py-14 border-y border-slate-200/80">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
              <img
                src={profile.principal.photoUrl}
                alt={profile.principal.name}
                className="w-full rounded-xl object-cover"
              />
              <div className="mt-3 px-2 pb-1 text-center">
                <div className="text-base font-bold text-slate-900">
                  {profile.principal.name}
                </div>
                <div className="text-xs font-medium text-blue-700">
                  {profile.principal.title}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Sambutan Pimpinan
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {profile.principal.greetingTitle}
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {profile.principal.greetingParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="rounded-xl border-l-4 border-amber-400 bg-amber-50/70 p-4 text-sm text-slate-700">
              <span className="font-bold text-slate-900">Visi Sekolah: </span>
              {profile.vision}
            </div>
            <div className="pt-2">
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                <span>Selengkapnya Tentang Sekolah</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Berita & Publikasi Terbaru */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Kabar Sekolah
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Berita &amp; Publikasi Terbaru
            </h2>
          </div>
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            <span>Lihat semua berita</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {newsList.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-blue-700 px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                  {article.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    {formatDateId(article.publishedAt)} • {article.author}
                  </div>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                    <Link href={`/berita/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <Link
                    href={`/berita/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700"
                  >
                    <span>Baca selengkapnya</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Pengumuman & Agenda Sekolah */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Pengumuman */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Bell className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Pengumuman Resmi
                </h2>
              </div>
              <Link
                href="/info-sekolah#pengumuman"
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Semua
              </Link>
            </div>
            <div className="space-y-4">
              {announcements.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                >
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                      {item.category}
                    </span>
                    {item.urgent && (
                      <span className="rounded bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-700">
                        Penting
                      </span>
                    )}
                    <span className="text-xs text-slate-500">
                      {formatDateId(item.date)}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Agenda */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Calendar className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Agenda Kegiatan
                </h2>
              </div>
              <Link
                href="/info-sekolah#agenda"
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Semua
              </Link>
            </div>
            <div className="space-y-3">
              {agendaEvents.map((ag) => (
                <div
                  key={ag.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-100 p-3.5 transition hover:bg-slate-50"
                >
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-blue-700 text-white">
                    <span className="text-lg font-extrabold leading-none">
                      {ag.dayNumber}
                    </span>
                    <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {ag.monthShort}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-blue-700">
                      {ag.category} • {ag.time}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {ag.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{ag.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Guru & Tenaga Kependidikan Preview */}
      <section className="bg-white py-14 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Pendidik &amp; Staf
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Guru &amp; Tenaga Kependidikan
              </h2>
            </div>
            <Link
              href="/profil#gtk"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>Lihat seluruh GTK</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {previewStaff.map((staff) => (
              <div
                key={staff.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-center transition hover:bg-white hover:shadow-sm"
              >
                <img
                  src={staff.photoUrl}
                  alt={staff.name}
                  className="mx-auto h-24 w-24 rounded-full border-2 border-blue-100 bg-white object-cover"
                />
                <h3 className="mt-4 text-sm font-bold text-slate-900">
                  {staff.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-blue-700">
                  {staff.position}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {staff.subjectOrClass}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Galeri Kegiatan Terbaru */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Dokumentasi
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Galeri Foto &amp; Video
            </h2>
          </div>
          <Link
            href="/galeri"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            <span>Lihat semua galeri</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewGallery.map((item) => (
            <Link
              key={item.id}
              href="/galeri"
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/30">
                    <PlayCircle className="h-12 w-12 text-white drop-shadow" />
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                  {item.type}
                </span>
              </div>
              <div className="p-4">
                <div className="text-[11px] font-semibold text-blue-700">
                  {item.category}
                </div>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. CTA Kontak & Layanan */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-900 to-blue-700 p-8 text-white shadow-lg md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Butuh Informasi Pendaftaran atau Layanan Sekolah?
            </h2>
            <p className="text-sm text-blue-100 sm:text-base">
              Kunjungi {profile.name} di {profile.address}, {profile.district},{" "}
              {profile.regency} atau hubungi kami pada jam operasional{" "}
              {profile.operationalHours}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/kontak"
              className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Hubungi Kami
            </Link>
            <Link
              href="/info-sekolah"
              className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Info Sekolah
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
