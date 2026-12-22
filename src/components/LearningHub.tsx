"use client";

import { useState } from "react";
import {
  BookOpen,
  Download,
  ExternalLink,
  PlayCircle,
  Search,
  Video,
  X,
} from "lucide-react";
import { YoutubeFocusPlayer } from "@/components/YoutubeFocusPlayer";
import type { LearningResourceItem } from "@/types/cms";

interface LearningHubProps {
  items: LearningResourceItem[];
}

const GRADES = [
  "Semua",
  "Kelas 1",
  "Kelas 2",
  "Kelas 3",
  "Kelas 4",
  "Kelas 5",
  "Kelas 6",
  "Semua Kelas",
];

function extractYoutubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return u.pathname.slice(1) || null;
    }
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/embed/")) {
        return u.pathname.split("/embed/")[1]?.split("?")[0] || null;
      }
      return u.searchParams.get("v");
    }
    return null;
  } catch {
    return null;
  }
}

export function LearningHub({ items }: LearningHubProps) {
  const [activeTab, setActiveTab] = useState<"video" | "buku">("video");
  const [selectedGrade, setSelectedGrade] = useState("Semua");
  const [query, setQuery] = useState("");
  const [activeVideo, setActiveVideo] = useState<LearningResourceItem | null>(
    null
  );
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);
  const [activePdf, setActivePdf] = useState<LearningResourceItem | null>(null);

  const filtered = items.filter((item) => {
    if (item.type !== activeTab) return false;
    const matchGrade =
      selectedGrade === "Semua" ||
      item.grade === selectedGrade ||
      (selectedGrade !== "Semua Kelas" && item.grade === "Semua Kelas");
    const matchQuery =
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subject.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    return matchGrade && matchQuery;
  });

  const activeYoutubeId = activeVideo
    ? extractYoutubeId(activeVideo.url)
    : null;

  return (
    <div className="space-y-8">
      {/* Main Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("video")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === "video"
                ? "bg-blue-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Video className="h-4 w-4" />
            <span>Video Pembelajaran (YouTube)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("buku")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === "buku"
                ? "bg-blue-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Buku Pelajaran &amp; Literasi</span>
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari materi atau mapel..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Filter Kelas */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3">
        {GRADES.map((grade) => (
          <button
            key={grade}
            type="button"
            onClick={() => setSelectedGrade(grade)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              selectedGrade === grade
                ? "bg-amber-400 text-slate-950"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {grade}
          </button>
        ))}
      </div>

      {/* Grid Content */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Belum ada materi yang sesuai dengan filter kelas atau pencarian Anda.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const ytId = item.type === "video" ? extractYoutubeId(item.url) : null;
            const thumb =
              ytId && (!item.thumbnailUrl || item.thumbnailUrl.startsWith("/images/"))
                ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                : item.thumbnailUrl || "/images/hero-learning.svg";

            return (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={thumb}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  {item.type === "video" && (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(item)}
                      aria-label={`Putar ${item.title}`}
                      className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition hover:bg-slate-950/50"
                    >
                      <PlayCircle className="h-14 w-14 text-white drop-shadow" />
                    </button>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-blue-700 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {item.grade}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-xs font-bold text-blue-700">
                      {item.subject} • {item.category}
                    </div>
                    <h2 className="mt-1 text-base font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                    {item.type === "video" ? (
                      <button
                        type="button"
                        onClick={() => setActiveVideo(item)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800"
                      >
                        <PlayCircle className="h-4 w-4" />
                        <span>Tonton Video</span>
                      </button>
                    ) : (
                      <>
                        {item.url.startsWith("/") &&
                        item.url.toLowerCase().endsWith(".pdf") ? (
                          <button
                            type="button"
                            onClick={() => setActivePdf(item)}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800"
                          >
                            <BookOpen className="h-4 w-4" />
                            <span>Baca Online</span>
                          </button>
                        ) : (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800"
                          >
                            <ExternalLink className="h-4 w-4" />
                            <span>Buka / Baca</span>
                          </a>
                        )}

                        {item.url.startsWith("/") && (
                          <a
                            href={item.url}
                            download
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-700 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50"
                          >
                            <Download className="h-4 w-4" />
                            <span>Unduh</span>
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-xs ${
            isVideoFullscreen ? "p-0" : "p-4"
          }`}
          role="dialog"
          aria-modal="true"
        >
          {activeYoutubeId ? (
            <YoutubeFocusPlayer
              videoId={activeYoutubeId}
              title={activeVideo.title}
              isFullscreen={isVideoFullscreen}
              onToggleFullscreen={() =>
                setIsVideoFullscreen((prev) => !prev)
              }
              onClose={() => {
                setIsVideoFullscreen(false);
                setActiveVideo(null);
              }}
            />
          ) : (
            <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 p-8 text-center text-white shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  setIsVideoFullscreen(false);
                  setActiveVideo(null);
                }}
                className="absolute right-3 top-3 rounded-full bg-slate-800 p-2 text-white hover:bg-red-600"
                aria-label="Tutup video"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="text-sm">
                Tautan video tidak menggunakan format YouTube standar. Silakan
                buka langsung:
              </p>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white"
              >
                Buka Video
              </a>
            </div>
          )}
        </div>
      )}

      {/* PDF Reader Modal */}
      {activePdf && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div>
                <div className="text-[11px] font-bold text-blue-700">
                  {activePdf.grade} • {activePdf.subject}
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  {activePdf.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activePdf.url}
                  download
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivePdf(null)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                  aria-label="Tutup pembaca PDF"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <iframe
              title={activePdf.title}
              src={activePdf.url}
              className="flex-1 w-full border-0 bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
