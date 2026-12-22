"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Info,
  Printer,
  Search,
  Send,
  UserPlus,
} from "lucide-react";
import type { PpdbRegistrationItem, SchoolProfile } from "@/types/cms";

interface PpdbPortalProps {
  profile: SchoolProfile;
}

type PpdbTab = "daftar" | "cek" | "info";

function RegistrationProofCard({
  reg,
  profile,
}: {
  reg: PpdbRegistrationItem;
  profile: SchoolProfile;
}) {
  const statusColor =
    reg.status === "Diterima"
      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
      : reg.status === "Terverifikasi"
      ? "bg-blue-100 text-blue-800 border-blue-300"
      : reg.status === "Tidak Diterima"
      ? "bg-red-100 text-red-800 border-red-300"
      : "bg-amber-100 text-amber-800 border-amber-300";

  const rows = [
    { label: "Nomor Pendaftaran", value: reg.registrationNumber, bold: true },
    { label: "Jalur Pendaftaran", value: `Jalur ${reg.pathway}` },
    { label: "Nama Calon Siswa", value: reg.studentName, bold: true },
    { label: "NIK", value: reg.nik },
    {
      label: "Tempat, Tanggal Lahir",
      value: `${reg.birthPlace}, ${reg.birthDate}`,
    },
    { label: "Jenis Kelamin", value: reg.gender },
    { label: "Agama", value: reg.religion },
    { label: "Asal TK / RA", value: reg.previousSchool || "-" },
    {
      label: "Alamat Domisili",
      value: `${reg.address}, RT/RW ${reg.rtRw}, ${reg.village}, Kec. ${reg.district}`,
    },
    { label: "Nama Ayah / Ibu", value: `${reg.fatherName} / ${reg.motherName}` },
    { label: "Pekerjaan Ortu", value: reg.parentOccupation || "-" },
    { label: "No. HP / WhatsApp", value: reg.parentPhone },
  ];

  return (
    <div className="mx-auto w-full max-w-[148mm] rounded-2xl border-2 border-blue-200 bg-white p-5 shadow-sm print:max-w-none print:rounded-none print:border print:border-slate-800 print:p-3 print:shadow-none">
      {/* Kop Sekolah */}
      <div className="flex items-center gap-3 border-b-2 border-slate-800 pb-3">
        <img
          src="/images/logo-sdn.png"
          alt={`Logo ${profile.name}`}
          className="h-12 w-12 shrink-0 object-contain print:h-11 print:w-11"
        />
        <div className="min-w-0 flex-1 text-center">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
            Pemerintah {profile.regency} • Dinas Pendidikan
          </div>
          <h3 className="text-base font-extrabold uppercase tracking-tight text-slate-900 print:text-sm">
            {profile.name}
          </h3>
          <p className="text-[10px] text-slate-600">
            {profile.address}, {profile.district}, {profile.regency},{" "}
            {profile.province} • NPSN: {profile.npsn}
          </p>
        </div>
      </div>

      {/* Judul & Status */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 border border-slate-200 print:rounded-none print:bg-slate-100">
        <div>
          <div className="text-xs font-extrabold uppercase text-slate-900">
            Bukti Pendaftaran PPDB Online
          </div>
          <div className="text-[10px] text-slate-500">
            Tahun Ajaran 2026/2027
          </div>
        </div>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${statusColor}`}
        >
          {reg.status}
        </span>
      </div>

      {/* Tabel Data Rapi (1 halaman A5) */}
      <table className="mt-3 w-full border-collapse text-xs print:text-[10.5px]">
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-slate-200">
              <td className="w-[38%] py-1.5 pr-2 font-semibold text-slate-600 align-top">
                {row.label}
              </td>
              <td className="w-[4%] py-1.5 text-slate-500 align-top">:</td>
              <td
                className={`py-1.5 text-slate-900 align-top ${
                  row.bold ? "font-extrabold" : "font-medium"
                }`}
              >
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {reg.notes && (
        <div className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50 p-2 text-[10px] text-amber-900">
          <strong>Catatan Panitia: </strong>
          {reg.notes}
        </div>
      )}

      {/* Tanda Tangan & Tanggal Cetak */}
      <div className="mt-4 grid grid-cols-2 gap-4 pt-1 text-[10px] text-slate-700">
        <div>
          <div className="font-bold text-slate-900">Persyaratan Verifikasi:</div>
          <ul className="mt-1 list-disc pl-4 space-y-0.5 text-slate-600">
            <li>Bukti pendaftaran ini</li>
            <li>Fotokopi KK &amp; Akta Kelahiran</li>
            <li>Fotokopi KTP Orang Tua/Wali</li>
          </ul>
        </div>
        <div className="text-center">
          <div>
            {profile.district}, {reg.createdAt.slice(0, 10)}
          </div>
          <div className="font-bold text-slate-900">Panitia PPDB</div>
          <div className="mt-9 border-b border-slate-400 mx-6" />
          <div className="mt-0.5 text-[9px] text-slate-500">
            (Verifikasi Berkas Sekolah)
          </div>
        </div>
      </div>

      {/* Tombol Cetak (disembunyikan saat print) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 print:hidden">
        <p className="text-[11px] text-slate-500">
          Diformat khusus ukuran kertas <strong>A5 (Portrait)</strong>.
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800"
        >
          <Printer className="h-4 w-4" />
          <span>Cetak Bukti (A5 / PDF)</span>
        </button>
      </div>
    </div>
  );
}

export function PpdbPortal({ profile }: PpdbPortalProps) {
  const [activeTab, setActiveTab] = useState<PpdbTab>("daftar");

  // Form state
  const [form, setForm] = useState({
    pathway: "Zonasi",
    studentName: "",
    nik: "",
    birthPlace: "",
    birthDate: "",
    gender: "Laki-laki",
    religion: "Islam",
    previousSchool: "",
    address: "",
    rtRw: "",
    village: "Kadudampit",
    district: "Kadudampit",
    fatherName: "",
    motherName: "",
    parentOccupation: "",
    parentPhone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [submittedReg, setSubmittedReg] = useState<PpdbRegistrationItem | null>(
    null
  );

  // Check status state
  const [searchQuery, setSearchQuery] = useState("");
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState("");
  const [checkedReg, setCheckedReg] = useState<PpdbRegistrationItem | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");
    try {
      const res = await fetch("/api/ppdb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        registration?: PpdbRegistrationItem;
        error?: string;
      };
      if (!res.ok || !data.registration) {
        setFormError(data.error ?? "Gagal mengirim formulir PPDB.");
        return;
      }
      setSubmittedReg(data.registration);
    } catch {
      setFormError("Gagal terhubung ke server.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setCheckError("");
    setCheckedReg(null);
    try {
      const res = await fetch(
        `/api/ppdb/check?q=${encodeURIComponent(searchQuery.trim())}`
      );
      const data = (await res.json()) as {
        registration?: PpdbRegistrationItem;
        error?: string;
      };
      if (!res.ok || !data.registration) {
        setCheckError(data.error ?? "Data pendaftaran tidak ditemukan.");
        return;
      }
      setCheckedReg(data.registration);
    } catch {
      setCheckError("Gagal terhubung ke server.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 print:hidden">
        {(
          [
            { id: "daftar", label: "Formulir Pendaftaran", icon: UserPlus },
            {
              id: "cek",
              label: "Cek Status & Cetak Bukti",
              icon: ClipboardCheck,
            },
            { id: "info", label: "Syarat, Jalur & Alur PPDB", icon: Info },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                active
                  ? "bg-blue-700 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: FORMULIR PENDAFTARAN */}
      {activeTab === "daftar" && (
        <div>
          {submittedReg ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 print:hidden">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                <div className="text-sm">
                  <strong>Pendaftaran Berhasil!</strong> Nomor pendaftaran Anda
                  adalah{" "}
                  <span className="font-extrabold">
                    {submittedReg.registrationNumber}
                  </span>
                  . Silakan cetak bukti pendaftaran di bawah ini.
                </div>
              </div>

              <RegistrationProofCard
                reg={submittedReg}
                profile={profile}
              />

              <button
                type="button"
                onClick={() => {
                  setSubmittedReg(null);
                  setForm({
                    pathway: "Zonasi",
                    studentName: "",
                    nik: "",
                    birthPlace: "",
                    birthDate: "",
                    gender: "Laki-laki",
                    religion: "Islam",
                    previousSchool: "",
                    address: "",
                    rtRw: "",
                    village: "Kadudampit",
                    district: "Kadudampit",
                    fatherName: "",
                    motherName: "",
                    parentOccupation: "",
                    parentPhone: "",
                  });
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 print:hidden"
              >
                Daftarkan Siswa Lain
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              {/* Jalur Pendaftaran */}
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  1. Pilih Jalur Pendaftaran
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      id: "Zonasi",
                      desc: "Berdasarkan jarak domisili ke sekolah",
                    },
                    {
                      id: "Afirmasi",
                      desc: "Keluarga kurang mampu (KIP/PKH/SKTM)",
                    },
                    {
                      id: "Perpindahan Tugas",
                      desc: "Mengikuti perpindahan tugas orang tua",
                    },
                  ].map((item) => (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer flex-col rounded-xl border p-3.5 transition ${
                        form.pathway === item.id
                          ? "border-blue-700 bg-blue-50"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="pathway"
                          value={item.id}
                          checked={form.pathway === item.id}
                          onChange={(e) =>
                            setForm({ ...form, pathway: e.target.value })
                          }
                        />
                        <span className="text-sm font-bold text-slate-900">
                          Jalur {item.id}
                        </span>
                      </div>
                      <span className="mt-1 pl-5 text-xs text-slate-600">
                        {item.desc}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Data Calon Siswa */}
              <div className="border-t border-slate-100 pt-6">
                <h2 className="mb-4 text-base font-extrabold text-slate-900">
                  2. Data Calon Peserta Didik
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Nama Lengkap (sesuai Akta) *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.studentName}
                      onChange={(e) =>
                        setForm({ ...form, studentName: e.target.value })
                      }
                      placeholder="Contoh: Muhammad Rizki"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      NIK (16 Digit sesuai KK) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={16}
                      pattern="\d{16}"
                      value={form.nik}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          nik: e.target.value.replace(/\D/g, ""),
                        })
                      }
                      placeholder="3202xxxxxxxxxxxx"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Tempat Lahir *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.birthPlace}
                      onChange={(e) =>
                        setForm({ ...form, birthPlace: e.target.value })
                      }
                      placeholder="Sukabumi"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Tanggal Lahir *
                    </label>
                    <input
                      type="date"
                      required
                      value={form.birthDate}
                      onChange={(e) =>
                        setForm({ ...form, birthDate: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Jenis Kelamin *
                    </label>
                    <select
                      value={form.gender}
                      onChange={(e) =>
                        setForm({ ...form, gender: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option>Laki-laki</option>
                      <option>Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Agama *
                    </label>
                    <select
                      value={form.religion}
                      onChange={(e) =>
                        setForm({ ...form, religion: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option>Islam</option>
                      <option>Kristen</option>
                      <option>Katolik</option>
                      <option>Hindu</option>
                      <option>Buddha</option>
                      <option>Konghucu</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Asal TK / RA / PAUD (jika ada)
                    </label>
                    <input
                      type="text"
                      value={form.previousSchool}
                      onChange={(e) =>
                        setForm({ ...form, previousSchool: e.target.value })
                      }
                      placeholder="Contoh: TK Pertiwi Kadudampit (opsional)"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Alamat Domisili */}
              <div className="border-t border-slate-100 pt-6">
                <h2 className="mb-4 text-base font-extrabold text-slate-900">
                  3. Alamat Domisili
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Alamat Lengkap (Kampung / Jalan) *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="Contoh: Kp. Sungapan"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      RT / RW *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.rtRw}
                      onChange={(e) =>
                        setForm({ ...form, rtRw: e.target.value })
                      }
                      placeholder="17/04"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Desa / Kelurahan *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.village}
                      onChange={(e) =>
                        setForm({ ...form, village: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Kecamatan *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.district}
                      onChange={(e) =>
                        setForm({ ...form, district: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Data Orang Tua */}
              <div className="border-t border-slate-100 pt-6">
                <h2 className="mb-4 text-base font-extrabold text-slate-900">
                  4. Data Orang Tua / Wali
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Nama Ayah Kandung *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fatherName}
                      onChange={(e) =>
                        setForm({ ...form, fatherName: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Nama Ibu Kandung *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.motherName}
                      onChange={(e) =>
                        setForm({ ...form, motherName: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Pekerjaan Orang Tua / Wali
                    </label>
                    <input
                      type="text"
                      value={form.parentOccupation}
                      onChange={(e) =>
                        setForm({ ...form, parentOccupation: e.target.value })
                      }
                      placeholder="Contoh: Wiraswasta / Petani / Karyawan"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Nomor HP / WhatsApp Aktif *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.parentPhone}
                      onChange={(e) =>
                        setForm({ ...form, parentPhone: e.target.value })
                      }
                      placeholder="08xx-xxxx-xxxx"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitting
                    ? "Menyimpan Pendaftaran..."
                    : "Kirim Formulir Pendaftaran"}
                </span>
              </button>
            </form>
          )}
        </div>
      )}

      {/* TAB 2: CEK STATUS & CETAK BUKTI */}
      {activeTab === "cek" && (
        <div className="space-y-6">
          <form
            onSubmit={handleCheck}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs print:hidden"
          >
            <h2 className="text-lg font-extrabold text-slate-900">
              Cek Status Seleksi &amp; Cetak Bukti Pendaftaran
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Masukkan <strong>Nomor Pendaftaran</strong> (contoh:{" "}
              <code>PPDB-2026-0001xx</code>) atau <strong>NIK 16 digit</strong>{" "}
              calon siswa.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Nomor Pendaftaran atau NIK..."
                  className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={checking}
                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {checking ? "Mencari..." : "Cek Pendaftaran"}
              </button>
            </div>
            {checkError && (
              <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                {checkError}
              </div>
            )}
          </form>

          {checkedReg && (
            <RegistrationProofCard
              reg={checkedReg}
              profile={profile}
            />
          )}
        </div>
      )}

      {/* TAB 3: INFORMASI, SYARAT & ALUR */}
      {activeTab === "info" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-blue-700">
              <FileText className="h-5 w-5" />
              <h2 className="text-lg font-extrabold text-slate-900">
                Persyaratan Umum Pendaftaran (SD)
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5">
              <li>
                Berusia <strong>7 tahun</strong>, atau paling rendah{" "}
                <strong>6 tahun</strong> pada tanggal 1 Juli tahun berjalan.
              </li>
              <li>Fotokopi Akta Kelahiran atau Surat Keterangan Lahir.</li>
              <li>Fotokopi Kartu Keluarga (KK) terbaru.</li>
              <li>Fotokopi KTP Orang Tua / Wali.</li>
              <li>
                Bagi jalur Afirmasi: melampirkan bukti KIP / PKH / SKTM resmi.
              </li>
              <li>
                Bagi jalur Perpindahan Tugas: melampirkan surat penugasan orang
                tua/wali.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-amber-600">
              <ClipboardCheck className="h-5 w-5" />
              <h2 className="text-lg font-extrabold text-slate-900">
                Alur Pendaftaran PPDB Online
              </h2>
            </div>
            <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5">
              <li>
                Isi <strong>Formulir Pendaftaran Online</strong> secara lengkap
                dan benar pada tab Formulir Pendaftaran.
              </li>
              <li>
                Dapatkan <strong>Nomor Pendaftaran</strong> dan cetak/simpan{" "}
                <strong>Bukti Pendaftaran</strong>.
              </li>
              <li>
                Serahkan berkas fisik (KK, Akta, KTP) ke Panitia PPDB{" "}
                {profile.name} untuk verifikasi data.
              </li>
              <li>
                Pantau hasil seleksi melalui tab{" "}
                <strong>Cek Status &amp; Cetak Bukti</strong> menggunakan Nomor
                Pendaftaran atau NIK.
              </li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
