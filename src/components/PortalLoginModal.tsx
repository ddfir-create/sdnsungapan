"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, Lock, ShieldCheck, UserCheck, Users, X } from "lucide-react";

interface PortalLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  schoolName: string;
}

type RoleOption = "gtk" | "ortu" | "siswa" | "admin";

const roleDetails: Record<
  RoleOption,
  { label: string; desc: string; placeholder: string }
> = {
  gtk: {
    label: "Guru & Tendik (GTK)",
    desc: "Akses perangkat ajar, presensi, dan manajemen nilai siswa.",
    placeholder: "Masukkan NIP / NUPTK atau Email",
  },
  ortu: {
    label: "Orang Tua / Wali",
    desc: "Pantau kehadiran, pengumuman kelas, dan perkembangan belajar anak.",
    placeholder: "Masukkan Nomor HP / NIK Wali",
  },
  siswa: {
    label: "Peserta Didik",
    desc: "Akses materi belajar, tugas sekolah, dan jadwal pelajaran.",
    placeholder: "Masukkan NISN Peserta Didik",
  },
  admin: {
    label: "Admin CMS",
    desc: "Kelola berita, pengumuman, agenda, galeri, dan data sekolah.",
    placeholder: "Username Administrator",
  },
};

export function PortalLoginModal({
  isOpen,
  onClose,
  schoolName,
}: PortalLoginModalProps) {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<RoleOption>("admin");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const currentRole = roleDetails[selectedRole];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    if (selectedRole === "admin") {
      setLoading(true);
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: identifier, password }),
        });
        const data = (await res.json()) as { error?: string };
        if (!res.ok) {
          setError(data.error ?? "Login gagal.");
          setLoading(false);
          return;
        }
        setLoading(false);
        onClose();
        router.push("/admin");
        router.refresh();
      } catch {
        setError("Gagal terhubung ke server.");
        setLoading(false);
      }
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-login-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Tutup modal login"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2
              id="portal-login-title"
              className="text-lg font-bold text-slate-900"
            >
              Portal Login {schoolName}
            </h2>
            <p className="text-xs text-slate-500">
              Pilih peran akun untuk masuk ke sistem
            </p>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2">
          {(
            [
              { id: "gtk", label: "Guru / GTK", icon: UserCheck },
              { id: "ortu", label: "Orang Tua", icon: Users },
              { id: "siswa", label: "Siswa", icon: GraduationCap },
              { id: "admin", label: "Admin CMS", icon: ShieldCheck },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = selectedRole === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedRole(item.id);
                  setSubmitted(false);
                }}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-blue-700 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mb-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 border border-slate-200/80">
          <span className="font-semibold text-slate-800">
            {currentRole.label}:{" "}
          </span>
          {currentRole.desc}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              ID Pengguna
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={currentRole.placeholder}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Kata Sandi
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {error}
            </div>
          )}

          {submitted && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              Portal GTK, Orang Tua, dan Siswa akan diaktifkan pada tahap
              berikutnya. Untuk mengelola konten website, silakan pilih peran{" "}
              <strong>Admin CMS</strong>.
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk ke Portal"}
          </button>
        </form>
      </div>
    </div>
  );
}
