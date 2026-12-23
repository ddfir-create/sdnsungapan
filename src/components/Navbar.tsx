"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogIn,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import type { SchoolProfile } from "@/types/cms";
import { PortalLoginModal } from "@/components/PortalLoginModal";

interface NavbarProps {
  profile: SchoolProfile;
}

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/info-sekolah", label: "Info Sekolah" },
  { href: "/ppdb", label: "PPDB" },
  { href: "/belajar", label: "Pojok Belajar" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/database", label: "Database" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar({ profile }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 print:hidden">
        {/* Top Utility Bar */}
        <div className="bg-blue-950 text-slate-200 text-[11px] sm:text-xs">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 sm:py-2 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-4">
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex min-w-0 items-center gap-1.5 sm:hidden"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span className="truncate">{profile.phone}</span>
              </a>
              <span className="hidden sm:inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>
                  {profile.address}, {profile.district}, {profile.regency}
                </span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-amber-400" />
                <span>{profile.phone}</span>
              </span>
              <span className="hidden lg:inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-amber-400" />
                <span>{profile.email}</span>
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="rounded bg-blue-900 px-2 py-0.5 font-medium text-amber-300">
                NPSN: {profile.npsn}
              </span>
              <span className="hidden sm:inline text-slate-300">
                Akreditasi {profile.accreditation}
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/images/logo-sdn.png"
              alt={`Logo ${profile.name}`}
              className="h-11 w-11 shrink-0 object-contain transition group-hover:scale-105"
            />
            <div>
              <div className="text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
                {profile.name}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                {profile.district}, {profile.regency}
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Menu utama">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-50 text-blue-800"
                      : "text-slate-700 hover:bg-slate-100 hover:text-blue-800"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-800"
            >
              <LogIn className="h-4 w-4" />
              <span>Portal Login</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden hover:bg-slate-100"
              aria-label="Buka menu navigasi"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                      isActive
                        ? "bg-blue-50 text-blue-800"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setLoginOpen(true);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <LogIn className="h-4 w-4" />
                <span>Portal Login</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <PortalLoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        schoolName={profile.name}
      />
    </>
  );
}
