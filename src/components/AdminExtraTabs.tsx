"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Save, Trash2, Upload } from "lucide-react";
import { ImageUploadField } from "@/components/ImageUploadField";
import type {
  ClassSummary,
  ContactMessageItem,
  DownloadItem,
  GalleryItem,
  LearningResourceItem,
  PpdbRegistrationItem,
  StaffCategory,
  StaffMember,
} from "@/types/cms";

const STAFF_IMAGE_PRESETS = [
  { label: "Avatar GTK", value: "/images/staff-avatar.svg" },
  { label: "Foto Kepala Sekolah", value: "/images/kepala-sekolah.svg" },
];

const GALLERY_IMAGE_PRESETS = [
  { label: "Kegiatan Pramuka", value: "/images/news-pramuka.svg" },
  { label: "Prestasi & Piala", value: "/images/news-prestasi.svg" },
  { label: "Gerakan Literasi", value: "/images/news-literasi.svg" },
  { label: "Rapat & Sosialisasi", value: "/images/news-rapat.svg" },
  { label: "Gedung Sekolah", value: "/images/hero-school.svg" },
  { label: "Pembelajaran Aktif", value: "/images/hero-learning.svg" },
];

interface StaffTabProps {
  items: StaffMember[];
  onChange: (items: StaffMember[]) => void;
  notify: (type: "ok" | "err", text: string) => void;
}

export function AdminStaffTab({ items, onChange, notify }: StaffTabProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    nip: "",
    position: "",
    subjectOrClass: "",
    education: "S1 PGSD",
    category: "guru" as StaffCategory,
    photoUrl: "/images/staff-avatar.svg",
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      nip: "",
      position: "",
      subjectOrClass: "",
      education: "S1 PGSD",
      category: "guru",
      photoUrl: "/images/staff-avatar.svg",
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/cms/staff/${editingId}` : "/api/cms/staff";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      const refreshed = await fetch("/api/cms/staff").then((r) => r.json());
      onChange(refreshed.items);
      resetForm();
      notify("ok", editingId ? "Data GTK diperbarui." : "Data GTK ditambahkan.");
      router.refresh();
    } catch {
      notify("err", "Gagal menyimpan data GTK.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus data GTK ini?")) return;
    const res = await fetch(`/api/cms/staff/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(items.filter((i) => i.id !== id));
      if (editingId === id) resetForm();
      notify("ok", "Data GTK dihapus.");
      router.refresh();
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId ? "Edit Data GTK" : "Tambah Guru / Tendik"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500"
            >
              Batal
            </button>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Nama Lengkap &amp; Gelar
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              NIP / NUPTK
            </label>
            <input
              type="text"
              value={form.nip}
              onChange={(e) => setForm({ ...form, nip: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Kategori
            </label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as StaffCategory })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="pimpinan">Pimpinan</option>
              <option value="guru">Pendidik (Guru)</option>
              <option value="tendik">Tenaga Kependidikan</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Jabatan
            </label>
            <input
              type="text"
              required
              value={form.position}
              onChange={(e) => setForm({ ...form, position: e.target.value })}
              placeholder="Contoh: Guru Kelas I"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Kelas / Mapel
            </label>
            <input
              type="text"
              value={form.subjectOrClass}
              onChange={(e) =>
                setForm({ ...form, subjectOrClass: e.target.value })
              }
              placeholder="Contoh: Wali Kelas I-A"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Pendidikan Terakhir
          </label>
          <input
            type="text"
            value={form.education}
            onChange={(e) => setForm({ ...form, education: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <ImageUploadField
          label="Foto Profil GTK"
          value={form.photoUrl}
          onChange={(url) => setForm({ ...form, photoUrl: url })}
          presets={STAFF_IMAGE_PRESETS}
        />

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
        >
          {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{editingId ? "Simpan GTK" : "Tambahkan GTK"}</span>
        </button>
      </form>

      <div className="lg:col-span-7 space-y-3">
        {items.map((staff) => (
          <div
            key={staff.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={staff.photoUrl}
                alt={staff.name}
                className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover bg-slate-50"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase text-blue-700">
                  {staff.category} • {staff.position}
                </div>
                <h3 className="truncate text-sm font-bold text-slate-900">
                  {staff.name}
                </h3>
                <p className="truncate text-xs text-slate-500">
                  {staff.subjectOrClass} • NIP: {staff.nip}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingId(staff.id);
                  setForm({
                    name: staff.name,
                    nip: staff.nip,
                    position: staff.position,
                    subjectOrClass: staff.subjectOrClass,
                    education: staff.education,
                    category: staff.category,
                    photoUrl: staff.photoUrl,
                  });
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(staff.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface GalleryTabProps {
  items: GalleryItem[];
  onChange: (items: GalleryItem[]) => void;
  notify: (type: "ok" | "err", text: string) => void;
}

export function AdminGalleryTab({ items, onChange, notify }: GalleryTabProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Kegiatan Sekolah",
    type: "foto" as "foto" | "video",
    date: new Date().toISOString().slice(0, 10),
    thumbnailUrl: "/images/news-pramuka.svg",
    videoUrl: "",
    description: "",
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      category: "Kegiatan Sekolah",
      type: "foto",
      date: new Date().toISOString().slice(0, 10),
      thumbnailUrl: "/images/news-pramuka.svg",
      videoUrl: "",
      description: "",
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/cms/gallery/${editingId}`
        : "/api/cms/gallery";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      const refreshed = await fetch("/api/cms/gallery").then((r) => r.json());
      onChange(refreshed.items);
      resetForm();
      notify(
        "ok",
        editingId ? "Galeri diperbarui." : "Item galeri ditambahkan."
      );
      router.refresh();
    } catch {
      notify("err", "Gagal menyimpan item galeri.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus item galeri ini?")) return;
    const res = await fetch(`/api/cms/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(items.filter((i) => i.id !== id));
      if (editingId === id) resetForm();
      notify("ok", "Item galeri dihapus.");
      router.refresh();
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId ? "Edit Galeri" : "Tambah Foto / Video"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500"
            >
              Batal
            </button>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Judul Dokumentasi
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Tipe
            </label>
            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value as "foto" | "video" })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="foto">Foto</option>
              <option value="video">Video</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Kategori
            </label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Tanggal
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <ImageUploadField
          label="Foto / Thumbnail Galeri"
          value={form.thumbnailUrl}
          onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
          presets={GALLERY_IMAGE_PRESETS}
        />

        {form.type === "video" && (
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              URL Video (YouTube)
            </label>
            <input
              type="url"
              value={form.videoUrl}
              onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Keterangan Singkat
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{editingId ? "Simpan Galeri" : "Tambahkan ke Galeri"}</span>
        </button>
      </form>

      <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
          >
            <img
              src={item.thumbnailUrl}
              alt={item.title}
              className="aspect-[16/9] w-full object-cover bg-slate-100"
            />
            <div className="p-4">
              <div className="text-[11px] font-bold uppercase text-blue-700">
                {item.type} • {item.category}
              </div>
              <h3 className="mt-1 line-clamp-1 text-sm font-bold text-slate-900">
                {item.title}
              </h3>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(item.id);
                    setForm({
                      title: item.title,
                      category: item.category,
                      type: item.type,
                      date: item.date,
                      thumbnailUrl: item.thumbnailUrl,
                      videoUrl: item.videoUrl ?? "",
                      description: item.description,
                    });
                  }}
                  className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-lg bg-red-50 px-3 py-1 text-xs font-bold text-red-700 hover:bg-red-100"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface DownloadsTabProps {
  items: DownloadItem[];
  onChange: (items: DownloadItem[]) => void;
  notify: (type: "ok" | "err", text: string) => void;
}

export function AdminDownloadsTab({
  items,
  onChange,
  notify,
}: DownloadsTabProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Akademik",
    fileFormat: "PDF",
    fileSize: "500 KB",
    fileUrl: "",
    description: "",
  });

  const handleUploadDoc = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingDoc(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/cms/upload-doc", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as {
        url?: string;
        fileFormat?: string;
        fileSize?: string;
        error?: string;
      };
      if (!res.ok || !data.url) {
        notify("err", data.error ?? "Gagal mengunggah dokumen.");
      } else {
        setForm((prev) => ({
          ...prev,
          fileUrl: data.url!,
          fileFormat: data.fileFormat ?? prev.fileFormat,
          fileSize: data.fileSize ?? prev.fileSize,
        }));
        notify("ok", "Dokumen berhasil diunggah.");
      }
    } catch {
      notify("err", "Gagal mengunggah dokumen.");
    } finally {
      setUploadingDoc(false);
      e.target.value = "";
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/cms/downloads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      const refreshed = await fetch("/api/cms/downloads").then((r) => r.json());
      onChange(refreshed.items);
      setForm({
        title: "",
        category: "Akademik",
        fileFormat: "PDF",
        fileSize: "500 KB",
        fileUrl: "",
        description: "",
      });
      notify("ok", "Dokumen unduhan ditambahkan.");
      router.refresh();
    } catch {
      notify("err", "Gagal menambahkan dokumen.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus dokumen unduhan ini?")) return;
    const res = await fetch(`/api/cms/downloads/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(items.filter((i) => i.id !== id));
      notify("ok", "Dokumen dihapus.");
      router.refresh();
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleAdd}
        className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs h-fit"
      >
        <h2 className="text-base font-extrabold text-slate-900">
          Tambah Berkas Unduhan
        </h2>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Nama Dokumen
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Kategori
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option>Akademik</option>
              <option>SPMB / PPDB</option>
              <option>Tata Tertib</option>
              <option>Formulir</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Format
            </label>
            <input
              type="text"
              value={form.fileFormat}
              onChange={(e) => setForm({ ...form, fileFormat: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Ukuran
            </label>
            <input
              type="text"
              value={form.fileSize}
              onChange={(e) => setForm({ ...form, fileSize: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            File Dokumen (Upload atau Tautan URL)
          </label>
          <div className="mb-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100">
              <Upload className="h-3.5 w-3.5" />
              <span>
                {uploadingDoc
                  ? "Mengunggah..."
                  : "Upload PDF / DOCX / XLSX"}
              </span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.txt"
                onChange={handleUploadDoc}
                className="hidden"
              />
            </label>
          </div>
          <input
            type="text"
            required
            value={form.fileUrl}
            onChange={(e) => setForm({ ...form, fileUrl: e.target.value })}
            placeholder="/uploads/docs/... atau https://..."
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Deskripsi
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
        >
          <Plus className="h-4 w-4" />
          <span>Tambahkan Dokumen</span>
        </button>
      </form>

      <div className="lg:col-span-7 space-y-3">
        {items.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div>
              <div className="text-xs font-bold text-blue-700">
                {doc.category} • {doc.fileFormat} ({doc.fileSize})
              </div>
              <h3 className="text-sm font-bold text-slate-900">{doc.title}</h3>
              <p className="text-xs text-slate-500">{doc.description}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(doc.id)}
              className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

interface DatabaseTabProps {
  classes: ClassSummary[];
  onChange: (classes: ClassSummary[]) => void;
  notify: (type: "ok" | "err", text: string) => void;
}

export function AdminDatabaseTab({
  classes,
  onChange,
  notify,
}: DatabaseTabProps) {
  const router = useRouter();
  const [rows, setRows] = useState<ClassSummary[]>(classes);
  const [saving, setSaving] = useState(false);

  const updateRow = (
    idx: number,
    field: "rombel" | "male" | "female",
    val: number
  ) => {
    setRows((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        const next = { ...row, [field]: Math.max(0, val) };
        next.total = next.male + next.female;
        return next;
      })
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/cms/database", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classes: rows }),
      });
      const data = (await res.json()) as {
        classes?: Array<{
          grade: string;
          rombel: number;
          male: number;
          female: number;
        }>;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan data kelas.");
      }
      const nextRows: ClassSummary[] = (data.classes ?? rows).map((r) => ({
        grade: r.grade,
        rombel: r.rombel,
        male: r.male,
        female: r.female,
        total: r.male + r.female,
      }));
      setRows(nextRows);
      onChange(nextRows);
      notify("ok", "Rekap data kelas & siswa berhasil disimpan.");
      router.refresh();
    } catch (err) {
      notify(
        "err",
        err instanceof Error ? err.message : "Gagal menyimpan data kelas."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      <div>
        <h2 className="text-lg font-extrabold text-slate-900">
          Kelola Rekap Peserta Didik &amp; Rombel
        </h2>
        <p className="text-xs text-slate-500">
          Perubahan di sini otomatis memperbarui halaman Database Sekolah dan
          statistik di Beranda.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Tingkat Kelas</th>
              <th className="px-4 py-3">Jumlah Rombel</th>
              <th className="px-4 py-3">Siswa Laki-laki</th>
              <th className="px-4 py-3">Siswa Perempuan</th>
              <th className="px-4 py-3 text-center">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, idx) => (
              <tr key={row.grade}>
                <td className="px-4 py-2.5 font-bold text-slate-900">
                  {row.grade}
                </td>
                <td className="px-4 py-2.5">
                  <input
                    type="number"
                    min={1}
                    value={row.rombel}
                    onChange={(e) =>
                      updateRow(idx, "rombel", Number(e.target.value))
                    }
                    className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                  />
                </td>
                <td className="px-4 py-2.5">
                  <input
                    type="number"
                    min={0}
                    value={row.male}
                    onChange={(e) =>
                      updateRow(idx, "male", Number(e.target.value))
                    }
                    className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                  />
                </td>
                <td className="px-4 py-2.5">
                  <input
                    type="number"
                    min={0}
                    value={row.female}
                    onChange={(e) =>
                      updateRow(idx, "female", Number(e.target.value))
                    }
                    className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                  />
                </td>
                <td className="px-4 py-2.5 text-center font-bold text-blue-700">
                  {row.male + row.female}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        <span>Simpan Data Kelas</span>
      </button>
    </form>
  );
}

interface MessagesTabProps {
  items: ContactMessageItem[];
  onChange: (items: ContactMessageItem[]) => void;
  notify: (type: "ok" | "err", text: string) => void;
}

export function AdminMessagesTab({
  items,
  onChange,
  notify,
}: MessagesTabProps) {
  const toggleRead = async (msg: ContactMessageItem) => {
    const res = await fetch(`/api/cms/messages/${msg.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: !msg.isRead }),
    });
    if (res.ok) {
      onChange(
        items.map((m) => (m.id === msg.id ? { ...m, isRead: !msg.isRead } : m))
      );
      notify(
        "ok",
        !msg.isRead ? "Pesan ditandai sudah dibaca." : "Pesan ditandai belum dibaca."
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus pesan ini?")) return;
    const res = await fetch(`/api/cms/messages/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(items.filter((m) => m.id !== id));
      notify("ok", "Pesan dihapus.");
    }
  };

  const toWaUrl = (phone: string) => {
    const digits = phone.replace(/\D/g, "");
    const normalized = digits.startsWith("0")
      ? `62${digits.slice(1)}`
      : digits;
    return `https://wa.me/${normalized}`;
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-lg font-extrabold text-slate-900">
          Pesan &amp; Pertanyaan Masuk
        </h2>
        <p className="text-xs text-slate-500">
          Daftar pesan yang dikirim pengunjung melalui formulir halaman Kontak.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Belum ada pesan masuk.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl border p-5 shadow-xs ${
                msg.isRead
                  ? "border-slate-200 bg-white"
                  : "border-blue-200 bg-blue-50/40"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                      {msg.subject}
                    </span>
                    {!msg.isRead && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        Baru
                      </span>
                    )}
                    <span className="text-xs text-slate-500">
                      {new Date(msg.createdAt).toLocaleString("id-ID")}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {msg.name} •{" "}
                    <span className="font-semibold text-slate-600">
                      {msg.phone}
                    </span>
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {msg.message}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <a
                    href={toWaUrl(msg.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                  >
                    Balas WA
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    {msg.isRead ? "Tandai Belum Dibaca" : "Tandai Dibaca"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface PpdbTabProps {
  items: PpdbRegistrationItem[];
  onChange: (items: PpdbRegistrationItem[]) => void;
  notify: (type: "ok" | "err", text: string) => void;
}

export function AdminPpdbTab({ items, onChange, notify }: PpdbTabProps) {
  const handleStatusChange = async (id: string, status: string) => {
    const res = await fetch(`/api/cms/ppdb/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      onChange(items.map((item) => (item.id === id ? { ...item, status } : item)));
      notify("ok", `Status pendaftar diubah menjadi ${status}.`);
    } else {
      notify("err", "Gagal memperbarui status pendaftar.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus data pendaftar PPDB ini?")) return;
    const res = await fetch(`/api/cms/ppdb/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(items.filter((item) => item.id !== id));
      notify("ok", "Data pendaftar dihapus.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-lg font-extrabold text-slate-900">
          Data Pendaftar PPDB Online ({items.length})
        </h2>
        <p className="text-xs text-slate-500">
          Verifikasi berkas dan ubah status seleksi calon peserta didik baru.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Belum ada pendaftar PPDB Online.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((reg) => (
            <div
              key={reg.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                      {reg.registrationNumber}
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                      Jalur {reg.pathway}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {reg.studentName} • NIK: {reg.nik}
                  </h3>
                  <p className="text-xs text-slate-600">
                    TTL: {reg.birthPlace}, {reg.birthDate} • {reg.gender} • Ortu:{" "}
                    {reg.fatherName} / {reg.motherName} ({reg.parentPhone})
                  </p>
                  <p className="text-xs text-slate-500">
                    Alamat: {reg.address}, RT/RW {reg.rtRw}, {reg.village}, Kec.{" "}
                    {reg.district}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <select
                    value={reg.status}
                    onChange={(e) => handleStatusChange(reg.id, e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800"
                  >
                    <option value="Menunggu Verifikasi">
                      Menunggu Verifikasi
                    </option>
                    <option value="Terverifikasi">Terverifikasi</option>
                    <option value="Diterima">Diterima</option>
                    <option value="Tidak Diterima">Tidak Diterima</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(reg.id)}
                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface LearningTabProps {
  items: LearningResourceItem[];
  onChange: (items: LearningResourceItem[]) => void;
  notify: (type: "ok" | "err", text: string) => void;
}

export function AdminLearningTab({
  items,
  onChange,
  notify,
}: LearningTabProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [form, setForm] = useState({
    title: "",
    type: "video" as "video" | "buku",
    category: "Pelajaran",
    grade: "Kelas 1",
    subject: "Matematika",
    url: "",
    thumbnailUrl: "/images/hero-learning.svg",
    description: "",
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      type: "video",
      category: "Pelajaran",
      grade: "Kelas 1",
      subject: "Matematika",
      url: "",
      thumbnailUrl: "/images/hero-learning.svg",
      description: "",
    });
  };

  const handleUploadPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/cms/upload-doc", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        notify("err", data.error ?? "Gagal mengunggah PDF.");
      } else {
        setForm((prev) => ({ ...prev, type: "buku", url: data.url! }));
        notify("ok", "File buku/materi PDF berhasil diunggah.");
      }
    } catch {
      notify("err", "Gagal mengunggah PDF.");
    } finally {
      setUploadingPdf(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/cms/learning/${editingId}`
        : "/api/cms/learning";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        item?: LearningResourceItem;
        error?: string;
      };
      if (!res.ok || !data.item) {
        throw new Error(data.error ?? "Gagal menyimpan materi.");
      }
      if (editingId) {
        onChange(items.map((i) => (i.id === editingId ? data.item! : i)));
      } else {
        onChange([data.item, ...items]);
      }
      resetForm();
      notify(
        "ok",
        editingId
          ? "Materi belajar berhasil diperbarui."
          : "Materi belajar berhasil ditambahkan."
      );
      router.refresh();
    } catch (err) {
      notify(
        "err",
        err instanceof Error ? err.message : "Gagal menyimpan materi."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus materi belajar ini?")) return;
    const res = await fetch(`/api/cms/learning/${id}`, { method: "DELETE" });
    if (res.ok) {
      onChange(items.filter((i) => i.id !== id));
      if (editingId === id) resetForm();
      notify("ok", "Materi dihapus.");
      router.refresh();
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId
              ? "Edit Materi Pojok Belajar"
              : "Tambah Video / Buku Pojok Belajar"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Batal
            </button>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Judul Materi / Buku
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Contoh: Perkalian Dasar Kelas 2 SD"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Jenis
            </label>
            <select
              value={form.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  type: e.target.value as "video" | "buku",
                })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="video">Video YouTube</option>
              <option value="buku">Buku / PDF</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Kategori
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="Pelajaran">Pelajaran</option>
              <option value="Literasi">Literasi</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Tingkat Kelas
            </label>
            <select
              value={form.grade}
              onChange={(e) => setForm({ ...form, grade: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="Semua Kelas">Semua Kelas</option>
              <option value="Kelas 1">Kelas 1</option>
              <option value="Kelas 2">Kelas 2</option>
              <option value="Kelas 3">Kelas 3</option>
              <option value="Kelas 4">Kelas 4</option>
              <option value="Kelas 5">Kelas 5</option>
              <option value="Kelas 6">Kelas 6</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Mata Pelajaran
            </label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Matematika / IPAS / Literasi"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            {form.type === "video"
              ? "Link Video YouTube"
              : "Link Buku / Upload PDF"}
          </label>
          {form.type === "buku" && (
            <div className="mb-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100">
                <Upload className="h-3.5 w-3.5" />
                <span>
                  {uploadingPdf ? "Mengunggah..." : "Upload File Buku PDF"}
                </span>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleUploadPdf}
                  className="hidden"
                />
              </label>
            </div>
          )}
          <input
            type="text"
            required
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            placeholder={
              form.type === "video"
                ? "https://www.youtube.com/watch?v=..."
                : "https://buku.kemdikbud.go.id/... atau /uploads/docs/..."
            }
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <ImageUploadField
          label={
            form.type === "buku"
              ? "Cover Buku (Upload Bebas / Pilih Bawaan)"
              : "Thumbnail Video (Opsional)"
          }
          value={form.thumbnailUrl}
          onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
          presets={GALLERY_IMAGE_PRESETS}
        />

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">
            Deskripsi Singkat
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
        >
          {editingId ? (
            <Save className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          <span>
            {saving
              ? "Menyimpan..."
              : editingId
              ? "Simpan Perubahan"
              : "Tambahkan Materi"}
          </span>
        </button>
      </form>

      <div className="lg:col-span-7 space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="text-xs font-bold text-blue-700">
                {item.type === "video" ? "Video YouTube" : "Buku / PDF"} •{" "}
                {item.grade} • {item.subject}
              </div>
              <h3 className="truncate text-sm font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="truncate text-xs text-slate-500">{item.url}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingId(item.id);
                  setForm({
                    title: item.title,
                    type: item.type,
                    category: item.category,
                    grade: item.grade,
                    subject: item.subject,
                    url: item.url,
                    thumbnailUrl: item.thumbnailUrl || "/images/hero-learning.svg",
                    description: item.description,
                  });
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
