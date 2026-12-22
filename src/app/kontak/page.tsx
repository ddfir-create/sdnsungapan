import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { getSchoolProfile } from "@/lib/cms";

export const dynamic = "force-dynamic";

const SCHOOL_LAT = -6.867719;
const SCHOOL_LNG = 106.911664;
const GOOGLE_MAPS_URL = `https://www.google.com/maps?q=${SCHOOL_LAT},${SCHOOL_LNG}`;
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${SCHOOL_LAT},${SCHOOL_LNG}&z=16&output=embed`;

export const metadata: Metadata = {
  title: "Kontak Kami",
  description:
    "Alamat, nomor telepon, email, jam operasional, dan formulir layanan informasi SDN Sungapan Kadudampit Sukabumi.",
};

export default async function KontakPage() {
  const profile = await getSchoolProfile();

  return (
    <div className="pb-16">
      <PageHeader
        title="Hubungi Kami"
        subtitle={`Saluran komunikasi resmi ${profile.name} untuk orang tua/wali murid, calon peserta didik, dan masyarakat.`}
        breadcrumb="Kontak"
      />

      <div className="mx-auto mt-10 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <h2 className="text-lg font-extrabold text-slate-900">
              Informasi Alamat &amp; Layanan
            </h2>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">
                  Alamat Sekolah
                </div>
                <p className="mt-0.5 text-sm font-medium text-slate-800">
                  {profile.address}, {profile.district}, {profile.regency},{" "}
                  {profile.province} {profile.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">
                  Telepon
                </div>
                <p className="mt-0.5 text-sm font-medium text-slate-800">
                  {profile.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">
                  Email Resmi
                </div>
                <p className="mt-0.5 text-sm font-medium text-slate-800">
                  {profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">
                  Jam Operasional
                </div>
                <p className="mt-0.5 text-sm font-medium text-slate-800">
                  {profile.operationalHours}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="mb-1 text-xl font-extrabold text-slate-900">
            Kirim Pesan atau Pertanyaan
          </h2>
          <p className="mb-6 text-sm text-slate-500">
            Silakan isi formulir di bawah ini untuk menghubungi tata usaha
            atau operator sekolah.
          </p>
          <ContactForm />
        </div>
      </div>

      {/* Peta Lokasi Google Maps */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Peta Lokasi {profile.name}
              </h2>
              <p className="text-xs text-slate-500">
                Koordinat: Lintang {SCHOOL_LAT}, Bujur {SCHOOL_LNG} •{" "}
                {profile.address}, {profile.district}, {profile.regency}
              </p>
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
            >
              <span>Buka di Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="aspect-[16/9] w-full bg-slate-100 sm:aspect-[21/9]">
            <iframe
              title={`Lokasi ${profile.name} di Google Maps`}
              src={GOOGLE_MAPS_EMBED_URL}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
