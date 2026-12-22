import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export const metadata: Metadata = {
  title: "Login Admin CMS",
  description: "Halaman masuk Administrator CMS SDN Sungapan.",
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <img
            src="/images/logo-sdn.png"
            alt="Logo SDN Sungapan"
            className="h-14 w-14 object-contain"
          />
          <h1 className="mt-4 text-xl font-extrabold text-slate-900">
            CMS SDN Sungapan
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Masuk untuk mengelola berita, pengumuman, agenda, dan profil sekolah
          </p>
        </div>

        <AdminLoginForm />

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            ← Kembali ke Beranda Sekolah
          </Link>
        </div>
      </div>
    </div>
  );
}
