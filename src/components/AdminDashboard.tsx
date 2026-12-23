"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Download,
  ExternalLink,
  Image as ImageIcon,
  LogOut,
  MessageSquare,
  Newspaper,
  Pencil,
  Plus,
  Save,
  School,
  Trash2,
  Users,
} from "lucide-react";
import { ImageUploadField } from "@/components/ImageUploadField";
import {
  AdminDatabaseTab,
  AdminDownloadsTab,
  AdminGalleryTab,
  AdminLearningTab,
  AdminMessagesTab,
  AdminPpdbTab,
  AdminStaffTab,
} from "@/components/AdminExtraTabs";
import type {
  AgendaEvent,
  Announcement,
  ClassSummary,
  ContactMessageItem,
  DownloadItem,
  GalleryItem,
  LearningResourceItem,
  NewsArticle,
  PpdbRegistrationItem,
  SchoolProfile,
  StaffMember,
} from "@/types/cms";

interface AdminDashboardProps {
  adminName: string;
  initialProfile: SchoolProfile;
  initialNews: NewsArticle[];
  initialAnnouncements: Announcement[];
  initialAgenda: AgendaEvent[];
  initialStaff: StaffMember[];
  initialGallery: GalleryItem[];
  initialDownloads: DownloadItem[];
  initialClasses: ClassSummary[];
  initialMessages: ContactMessageItem[];
  initialPpdb: PpdbRegistrationItem[];
  initialLearning: LearningResourceItem[];
}

type TabKey =
  | "news"
  | "announcements"
  | "agenda"
  | "staff"
  | "gallery"
  | "downloads"
  | "database"
  | "messages"
  | "ppdb"
  | "learning"
  | "profile";

const IMAGE_PRESETS = [
  { label: "Kegiatan Pramuka", value: "/images/news-pramuka.svg" },
  { label: "Prestasi & Piala", value: "/images/news-prestasi.svg" },
  { label: "Gerakan Literasi", value: "/images/news-literasi.svg" },
  { label: "Rapat & Sosialisasi", value: "/images/news-rapat.svg" },
  { label: "Gedung Sekolah", value: "/images/hero-school.svg" },
];

export function AdminDashboard({
  adminName,
  initialProfile,
  initialNews,
  initialAnnouncements,
  initialAgenda,
  initialStaff,
  initialGallery,
  initialDownloads,
  initialClasses,
  initialMessages,
  initialPpdb,
  initialLearning,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("news");
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const [staffList, setStaffList] = useState<StaffMember[]>(initialStaff);
  const [galleryList, setGalleryList] = useState<GalleryItem[]>(initialGallery);
  const [downloadList, setDownloadList] =
    useState<DownloadItem[]>(initialDownloads);
  const [classList, setClassList] = useState<ClassSummary[]>(initialClasses);
  const [messageList, setMessageList] =
    useState<ContactMessageItem[]>(initialMessages);
  const [ppdbList, setPpdbList] =
    useState<PpdbRegistrationItem[]>(initialPpdb);
  const [learningList, setLearningList] =
    useState<LearningResourceItem[]>(initialLearning);

  // News state
  const [newsList, setNewsList] = useState<NewsArticle[]>(initialNews);
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsForm, setNewsForm] = useState({
    title: "",
    category: "Kegiatan",
    publishedAt: new Date().toISOString().slice(0, 10),
    author: adminName,
    imageUrl: "/images/news-pramuka.svg",
    excerpt: "",
    contentText: "",
    featured: false,
  });

  // Announcements state
  const [announcements, setAnnouncements] =
    useState<Announcement[]>(initialAnnouncements);
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [annForm, setAnnForm] = useState({
    title: "",
    date: new Date().toISOString().slice(0, 10),
    category: "Akademik",
    summary: "",
    urgent: false,
  });

  // Agenda state
  const [agendaList, setAgendaList] = useState<AgendaEvent[]>(initialAgenda);
  const [editingAgendaId, setEditingAgendaId] = useState<string | null>(null);
  const [agendaForm, setAgendaForm] = useState({
    title: "",
    date: new Date().toISOString().slice(0, 10),
    time: "08.00 – 11.00 WIB",
    location: "SDN Sungapan",
    category: "Akademik",
    description: "",
  });

  // Profile state
  const [profileForm, setProfileForm] = useState({
    name: initialProfile.name,
    npsn: initialProfile.npsn,
    nss: initialProfile.nss,
    accreditation: initialProfile.accreditation,
    skPendirian: initialProfile.skPendirian,
    tglPendirian: initialProfile.tglPendirian,
    skAkreditasi: initialProfile.skAkreditasi,
    tglAkreditasi: initialProfile.tglAkreditasi,
    curriculum: initialProfile.curriculum,
    address: initialProfile.address,
    district: initialProfile.district,
    regency: initialProfile.regency,
    province: initialProfile.province,
    postalCode: initialProfile.postalCode,
    phone: initialProfile.phone,
    email: initialProfile.email,
    operationalHours: initialProfile.operationalHours,
    motto: initialProfile.motto,
    tagline: initialProfile.tagline,
    vision: initialProfile.vision,
    missionsText: initialProfile.missions.join("\n"),
    historyText: initialProfile.history.join("\n\n"),
    principalName: initialProfile.principal.name,
    principalNip: initialProfile.principal.nip,
    principalTitle: initialProfile.principal.title,
    greetingTitle: initialProfile.principal.greetingTitle,
    greetingText: initialProfile.principal.greetingParagraphs.join("\n\n"),
    heroImage1: initialProfile.heroImage1 ?? "/images/hero-school.svg",
    heroImage2: initialProfile.heroImage2 ?? "/images/hero-learning.svg",
  });

  const [saving, setSaving] = useState(false);

  const notify = (type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // --- NEWS HANDLERS ---
  const resetNewsForm = () => {
    setEditingNewsId(null);
    setNewsForm({
      title: "",
      category: "Kegiatan",
      publishedAt: new Date().toISOString().slice(0, 10),
      author: adminName,
      imageUrl: "/images/news-pramuka.svg",
      excerpt: "",
      contentText: "",
      featured: false,
    });
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const content = newsForm.contentText
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: newsForm.title,
      category: newsForm.category,
      publishedAt: newsForm.publishedAt,
      author: newsForm.author,
      imageUrl: newsForm.imageUrl,
      excerpt: newsForm.excerpt,
      content: content.length > 0 ? content : [newsForm.excerpt],
      featured: newsForm.featured,
    };

    try {
      const url = editingNewsId
        ? `/api/cms/news/${editingNewsId}`
        : "/api/cms/news";
      const res = await fetch(url, {
        method: editingNewsId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      const refreshed = await fetch("/api/cms/news").then((r) => r.json());
      setNewsList(
        refreshed.items.map((item: { contentJson: string } & NewsArticle) => ({
          ...item,
          content: JSON.parse(item.contentJson),
        }))
      );
      resetNewsForm();
      notify(
        "ok",
        editingNewsId ? "Berita berhasil diperbarui." : "Berita baru ditambahkan."
      );
      router.refresh();
    } catch {
      notify("err", "Gagal menyimpan berita.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm("Hapus berita ini?")) return;
    const res = await fetch(`/api/cms/news/${id}`, { method: "DELETE" });
    if (res.ok) {
      setNewsList((prev) => prev.filter((item) => item.id !== id));
      if (editingNewsId === id) resetNewsForm();
      notify("ok", "Berita dihapus.");
      router.refresh();
    }
  };

  // --- ANNOUNCEMENTS HANDLERS ---
  const resetAnnForm = () => {
    setEditingAnnId(null);
    setAnnForm({
      title: "",
      date: new Date().toISOString().slice(0, 10),
      category: "Akademik",
      summary: "",
      urgent: false,
    });
  };

  const handleSaveAnn = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingAnnId
        ? `/api/cms/announcements/${editingAnnId}`
        : "/api/cms/announcements";
      const res = await fetch(url, {
        method: editingAnnId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(annForm),
      });
      if (!res.ok) throw new Error();
      const refreshed = await fetch("/api/cms/announcements").then((r) =>
        r.json()
      );
      setAnnouncements(refreshed.items);
      resetAnnForm();
      notify(
        "ok",
        editingAnnId
          ? "Pengumuman berhasil diperbarui."
          : "Pengumuman baru ditambahkan."
      );
      router.refresh();
    } catch {
      notify("err", "Gagal menyimpan pengumuman.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAnn = async (id: string) => {
    if (!confirm("Hapus pengumuman ini?")) return;
    const res = await fetch(`/api/cms/announcements/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setAnnouncements((prev) => prev.filter((item) => item.id !== id));
      if (editingAnnId === id) resetAnnForm();
      notify("ok", "Pengumuman dihapus.");
      router.refresh();
    }
  };

  // --- AGENDA HANDLERS ---
  const resetAgendaForm = () => {
    setEditingAgendaId(null);
    setAgendaForm({
      title: "",
      date: new Date().toISOString().slice(0, 10),
      time: "08.00 – 11.00 WIB",
      location: "SDN Sungapan",
      category: "Akademik",
      description: "",
    });
  };

  const handleSaveAgenda = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingAgendaId
        ? `/api/cms/agenda/${editingAgendaId}`
        : "/api/cms/agenda";
      const res = await fetch(url, {
        method: editingAgendaId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(agendaForm),
      });
      if (!res.ok) throw new Error();
      const refreshed = await fetch("/api/cms/agenda").then((r) => r.json());
      setAgendaList(refreshed.items);
      resetAgendaForm();
      notify(
        "ok",
        editingAgendaId ? "Agenda berhasil diperbarui." : "Agenda baru ditambahkan."
      );
      router.refresh();
    } catch {
      notify("err", "Gagal menyimpan agenda.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAgenda = async (id: string) => {
    if (!confirm("Hapus agenda ini?")) return;
    const res = await fetch(`/api/cms/agenda/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAgendaList((prev) => prev.filter((item) => item.id !== id));
      if (editingAgendaId === id) resetAgendaForm();
      notify("ok", "Agenda dihapus.");
      router.refresh();
    }
  };

  // --- PROFILE HANDLER ---
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/cms/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...profileForm,
          missions: profileForm.missionsText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          history: profileForm.historyText
            .split(/\n{2,}/)
            .map((s) => s.trim())
            .filter(Boolean),
          greetingParagraphs: profileForm.greetingText
            .split(/\n{2,}/)
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      if (!res.ok) throw new Error();
      notify("ok", "Profil sekolah berhasil disimpan.");
      router.refresh();
    } catch {
      notify("err", "Gagal menyimpan profil sekolah.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      {/* Admin Topbar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Dashboard CMS
            </div>
            <h1 className="text-xl font-extrabold text-slate-900">
              Pengelola Konten {profileForm.name}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-medium text-slate-500">
              Masuk sebagai <strong className="text-slate-800">{adminName}</strong>
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Lihat Web</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Toast */}
        {toast && (
          <div
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold shadow-xs ${
              toast.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* Quick Counts */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Berita", value: newsList.length, icon: Newspaper },
            { label: "Pengumuman", value: announcements.length, icon: Bell },
            { label: "Agenda", value: agendaList.length, icon: Calendar },
            {
              label: "Akreditasi",
              value: profileForm.accreditation,
              icon: School,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-extrabold text-slate-900">
                    {item.value}
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {(
            [
              { id: "news", label: "Berita", icon: Newspaper },
              { id: "announcements", label: "Pengumuman", icon: Bell },
              { id: "agenda", label: "Agenda", icon: Calendar },
              { id: "staff", label: "Guru & Tendik", icon: Users },
              { id: "gallery", label: "Galeri", icon: ImageIcon },
              { id: "downloads", label: "Unduhan", icon: Download },
              { id: "database", label: "Data Siswa", icon: Database },
              { id: "messages", label: "Pesan Masuk", icon: MessageSquare },
              { id: "ppdb", label: "PPDB Online", icon: ClipboardCheck },
              { id: "learning", label: "Pojok Belajar", icon: BookOpen },
              { id: "profile", label: "Profil Sekolah", icon: School },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  active
                    ? "bg-blue-700 text-white shadow-xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: BERITA */}
        {activeTab === "news" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveNews}
              className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">
                  {editingNewsId ? "Edit Berita" : "Tambah Berita Baru"}
                </h2>
                {editingNewsId && (
                  <button
                    type="button"
                    onClick={resetNewsForm}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Batal Edit
                  </button>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Judul Berita
                </label>
                <input
                  type="text"
                  required
                  value={newsForm.title}
                  onChange={(e) =>
                    setNewsForm({ ...newsForm, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Kategori
                  </label>
                  <select
                    value={newsForm.category}
                    onChange={(e) =>
                      setNewsForm({ ...newsForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option>Kegiatan</option>
                    <option>Prestasi</option>
                    <option>Edukasi</option>
                    <option>Pengumuman</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Tanggal Terbit
                  </label>
                  <input
                    type="date"
                    required
                    value={newsForm.publishedAt}
                    onChange={(e) =>
                      setNewsForm({ ...newsForm, publishedAt: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Penulis
                </label>
                <input
                  type="text"
                  value={newsForm.author}
                  onChange={(e) =>
                    setNewsForm({ ...newsForm, author: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <ImageUploadField
                label="Gambar Berita"
                value={newsForm.imageUrl}
                onChange={(url) => setNewsForm({ ...newsForm, imageUrl: url })}
                presets={IMAGE_PRESETS}
              />

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Ringkasan Singkat (Excerpt)
                </label>
                <textarea
                  rows={2}
                  required
                  value={newsForm.excerpt}
                  onChange={(e) =>
                    setNewsForm({ ...newsForm, excerpt: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Isi Berita Lengkap (pisahkan paragraf dengan Enter)
                </label>
                <textarea
                  rows={4}
                  value={newsForm.contentText}
                  onChange={(e) =>
                    setNewsForm({ ...newsForm, contentText: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {editingNewsId ? (
                  <Save className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                <span>{editingNewsId ? "Simpan Perubahan" : "Terbitkan Berita"}</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {newsList.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                      <span>{item.category}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{item.publishedAt}</span>
                    </div>
                    <h3 className="mt-1 truncate text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNewsId(item.id);
                        setNewsForm({
                          title: item.title,
                          category: item.category,
                          publishedAt: item.publishedAt,
                          author: item.author,
                          imageUrl: item.imageUrl,
                          excerpt: item.excerpt,
                          contentText: item.content.join("\n\n"),
                          featured: Boolean(item.featured),
                        });
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNews(item.id)}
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
        )}

        {/* TAB 2: PENGUMUMAN */}
        {activeTab === "announcements" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveAnn}
              className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">
                  {editingAnnId ? "Edit Pengumuman" : "Tambah Pengumuman"}
                </h2>
                {editingAnnId && (
                  <button
                    type="button"
                    onClick={resetAnnForm}
                    className="text-xs font-semibold text-slate-500"
                  >
                    Batal
                  </button>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Judul Pengumuman
                </label>
                <input
                  type="text"
                  required
                  value={annForm.title}
                  onChange={(e) =>
                    setAnnForm({ ...annForm, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Kategori
                  </label>
                  <select
                    value={annForm.category}
                    onChange={(e) =>
                      setAnnForm({ ...annForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option>Akademik</option>
                    <option>Info Sekolah</option>
                    <option>Administrasi</option>
                    <option>SPMB / PPDB</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={annForm.date}
                    onChange={(e) =>
                      setAnnForm({ ...annForm, date: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Isi Ringkasan
                </label>
                <textarea
                  rows={3}
                  required
                  value={annForm.summary}
                  onChange={(e) =>
                    setAnnForm({ ...annForm, summary: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={annForm.urgent}
                  onChange={(e) =>
                    setAnnForm({ ...annForm, urgent: e.target.checked })
                  }
                  className="rounded border-slate-300"
                />
                <span>Tandai sebagai Pengumuman Penting</span>
              </label>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
              >
                <Save className="h-4 w-4" />
                <span>
                  {editingAnnId ? "Simpan Pengumuman" : "Terbitkan Pengumuman"}
                </span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {announcements.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-blue-700">
                        {item.category}
                      </span>
                      {item.urgent && (
                        <span className="rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
                          Penting
                        </span>
                      )}
                      <span className="text-slate-500">{item.date}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAnnId(item.id);
                        setAnnForm({
                          title: item.title,
                          date: item.date,
                          category: item.category,
                          summary: item.summary,
                          urgent: Boolean(item.urgent),
                        });
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAnn(item.id)}
                      className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: AGENDA */}
        {activeTab === "agenda" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveAgenda}
              className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">
                  {editingAgendaId ? "Edit Agenda" : "Tambah Agenda Kegiatan"}
                </h2>
                {editingAgendaId && (
                  <button
                    type="button"
                    onClick={resetAgendaForm}
                    className="text-xs font-semibold text-slate-500"
                  >
                    Batal
                  </button>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Nama Kegiatan
                </label>
                <input
                  type="text"
                  required
                  value={agendaForm.title}
                  onChange={(e) =>
                    setAgendaForm({ ...agendaForm, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={agendaForm.date}
                    onChange={(e) =>
                      setAgendaForm({ ...agendaForm, date: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Waktu
                  </label>
                  <input
                    type="text"
                    value={agendaForm.time}
                    onChange={(e) =>
                      setAgendaForm({ ...agendaForm, time: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Kategori
                  </label>
                  <select
                    value={agendaForm.category}
                    onChange={(e) =>
                      setAgendaForm({ ...agendaForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option>Akademik</option>
                    <option>Kesiswaan</option>
                    <option>Internal GTK</option>
                    <option>Adiwiyata</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Lokasi
                  </label>
                  <input
                    type="text"
                    value={agendaForm.location}
                    onChange={(e) =>
                      setAgendaForm({ ...agendaForm, location: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Keterangan
                </label>
                <textarea
                  rows={2}
                  value={agendaForm.description}
                  onChange={(e) =>
                    setAgendaForm({
                      ...agendaForm,
                      description: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
              >
                <Save className="h-4 w-4" />
                <span>
                  {editingAgendaId ? "Simpan Agenda" : "Tambahkan Agenda"}
                </span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {agendaList.map((ag) => (
                <div
                  key={ag.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-blue-700 text-white">
                      <span className="text-sm font-extrabold leading-none">
                        {ag.dayNumber}
                      </span>
                      <span className="text-[10px] font-bold text-amber-300">
                        {ag.monthShort}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-blue-700">
                        {ag.category} • {ag.time}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {ag.title}
                      </h3>
                      <p className="text-xs text-slate-500">{ag.location}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAgendaId(ag.id);
                        setAgendaForm({
                          title: ag.title,
                          date: ag.date,
                          time: ag.time,
                          location: ag.location,
                          category: ag.category,
                          description: ag.description,
                        });
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAgenda(ag.id)}
                      className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PROFIL SEKOLAH */}
        {activeTab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h2 className="text-lg font-extrabold text-slate-900">
              Pengaturan Profil &amp; Identitas Sekolah
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Nama Sekolah
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  NPSN
                </label>
                <input
                  type="text"
                  value={profileForm.npsn}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, npsn: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Akreditasi
                </label>
                <input
                  type="text"
                  value={profileForm.accreditation}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      accreditation: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Alamat
                </label>
                <input
                  type="text"
                  value={profileForm.address}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Telepon
                </label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Email Resmi
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  SK Pendirian Sekolah
                </label>
                <input
                  type="text"
                  value={profileForm.skPendirian}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      skPendirian: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Tgl SK Pendirian
                </label>
                <input
                  type="text"
                  value={profileForm.tglPendirian}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      tglPendirian: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  SK Akreditasi
                </label>
                <input
                  type="text"
                  value={profileForm.skAkreditasi}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      skAkreditasi: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Tgl SK Akreditasi
                </label>
                <input
                  type="text"
                  value={profileForm.tglAkreditasi}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      tglAkreditasi: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Motto Sekolah
                </label>
                <input
                  type="text"
                  value={profileForm.motto}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, motto: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Jam Operasional
                </label>
                <input
                  type="text"
                  value={profileForm.operationalHours}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      operationalHours: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Visi Sekolah
              </label>
              <textarea
                rows={2}
                value={profileForm.vision}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, vision: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Misi Sekolah (1 baris per poin misi)
              </label>
              <textarea
                rows={5}
                value={profileForm.missionsText}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    missionsText: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="border-t border-slate-200 pt-5">
              <h3 className="mb-3 text-sm font-extrabold text-slate-900">
                Kepala Sekolah &amp; Sambutan
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Nama Kepala Sekolah
                  </label>
                  <input
                    type="text"
                    value={profileForm.principalName}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        principalName: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    NIP Kepala Sekolah
                  </label>
                  <input
                    type="text"
                    value={profileForm.principalNip}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        principalNip: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Paragraf Sambutan Kepala Sekolah (pisahkan dengan 2x Enter)
                </label>
                <textarea
                  rows={5}
                  value={profileForm.greetingText}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      greetingText: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <h3 className="mb-3 text-sm font-extrabold text-slate-900">
                Gambar Hero / Banner Beranda
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <ImageUploadField
                  label="Gambar Hero Slide 1 (Utama)"
                  value={profileForm.heroImage1}
                  onChange={(url) =>
                    setProfileForm({ ...profileForm, heroImage1: url })
                  }
                  presets={[
                    { label: "Gedung Sekolah (Bawaan)", value: "/images/hero-school.svg" },
                    { label: "Kegiatan Belajar (Bawaan)", value: "/images/hero-learning.svg" },
                  ]}
                />
                <ImageUploadField
                  label="Gambar Hero Slide 2"
                  value={profileForm.heroImage2}
                  onChange={(url) =>
                    setProfileForm({ ...profileForm, heroImage2: url })
                  }
                  presets={[
                    { label: "Kegiatan Belajar (Bawaan)", value: "/images/hero-learning.svg" },
                    { label: "Gedung Sekolah (Bawaan)", value: "/images/hero-school.svg" },
                  ]}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>Simpan Perubahan Profil</span>
            </button>
          </form>
        )}

        {/* TAB 5: GURU & TENDIK */}
        {activeTab === "staff" && (
          <AdminStaffTab
            items={staffList}
            onChange={setStaffList}
            notify={notify}
          />
        )}

        {/* TAB 6: GALERI */}
        {activeTab === "gallery" && (
          <AdminGalleryTab
            items={galleryList}
            onChange={setGalleryList}
            notify={notify}
          />
        )}

        {/* TAB 7: UNDUHAN */}
        {activeTab === "downloads" && (
          <AdminDownloadsTab
            items={downloadList}
            onChange={setDownloadList}
            notify={notify}
          />
        )}

        {/* TAB 8: DATA SISWA */}
        {activeTab === "database" && (
          <AdminDatabaseTab
            classes={classList}
            onChange={setClassList}
            notify={notify}
          />
        )}

        {/* TAB 9: PESAN MASUK */}
        {activeTab === "messages" && (
          <AdminMessagesTab
            items={messageList}
            onChange={setMessageList}
            notify={notify}
          />
        )}

        {/* TAB 10: PPDB ONLINE */}
        {activeTab === "ppdb" && (
          <AdminPpdbTab
            items={ppdbList}
            onChange={setPpdbList}
            notify={notify}
          />
        )}

        {/* TAB 11: POJOK BELAJAR */}
        {activeTab === "learning" && (
          <AdminLearningTab
            items={learningList}
            onChange={setLearningList}
            notify={notify}
          />
        )}
      </div>
    </div>
  );
}
