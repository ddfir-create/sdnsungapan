import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DemoTimerBanner } from "@/components/DemoTimerBanner";
import { isDemoMode } from "@/lib/app-mode";
import { getSchoolProfile } from "@/lib/cms";

export const metadata: Metadata = {
  title: {
    default: "SDN Sungapan | Portal Resmi Sekolah Dasar Negeri",
    template: "%s | SDN Sungapan",
  },
  description:
    "Website resmi SDN Sungapan, Kp. Sungapan RT.17/04 Kadudampit, Sukabumi, Jawa Barat. Informasi profil sekolah, berita kegiatan, pengumuman, agenda, galeri, dan database sekolah.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getSchoolProfile();

  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Navbar profile={profile} />
        <main className="flex-1">{children}</main>
        <Footer profile={profile} />
        {isDemoMode && <DemoTimerBanner />}
      </body>
    </html>
  );
}
