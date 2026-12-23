"use client";

import { useEffect, useState } from "react";
import { Camera, ExternalLink, PlayCircle, Video, X } from "lucide-react";
import type { GalleryItem } from "@/types/cms";

function extractYoutubeId(url?: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return u.pathname.replace(/^\//, "").split("/")[0] || null;
    }
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/embed/")) {
        return u.pathname.split("/embed/")[1]?.split("?")[0] || null;
      }
      if (u.pathname.startsWith("/shorts/")) {
        return u.pathname.split("/shorts/")[1]?.split("?")[0] || null;
      }
      return u.searchParams.get("v");
    }
    return null;
  } catch {
    return null;
  }
}

interface GalleryFilterGridProps {
  items: GalleryItem[];
}

export function GalleryFilterGrid({ items }: GalleryFilterGridProps) {
  const [filter, setFilter] = useState<"semua" | "foto" | "video">("semua");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem]);

  const filtered = items.filter(
    (item) => filter === "semua" || item.type === filter
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "semua", label: "Semua Dokumentasi" },
          { id: "foto", label: "Galeri Foto", icon: Camera },
          { id: "video", label: "Galeri Video", icon: Video },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as "semua" | "foto" | "video")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                active
                  ? "bg-blue-700 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {Icon && <Icon className="h-4 w-4" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item)}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              {item.type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/35">
                  <PlayCircle className="h-12 w-12 text-white" />
                </div>
              )}
              <span className="absolute left-3 top-3 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                {item.type}
              </span>
            </div>
            <div className="p-4">
              <div className="text-xs font-semibold text-blue-700">
                {item.category}
              </div>
              <h2 className="mt-1 text-base font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                {item.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (() => {
        const youtubeId =
          activeItem.type === "video"
            ? extractYoutubeId(activeItem.videoUrl)
            : null;
        const isDirectVideo =
          activeItem.type === "video" &&
          !youtubeId &&
          Boolean(activeItem.videoUrl) &&
          /\.(mp4|webm|ogg)(\?.*)?$/i.test(activeItem.videoUrl ?? "");

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveItem(null)}
          >
            <div
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <div className="min-w-0 pr-3">
                  <div className="text-[11px] font-bold uppercase text-blue-700">
                    {activeItem.category} • {activeItem.type}
                  </div>
                  <h3 className="truncate text-sm font-extrabold text-slate-900">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200"
                  aria-label="Tutup pratinjau"
                >
                  <X className="h-4 w-4" />
                  <span>Tutup</span>
                </button>
              </div>

              {youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                  title={activeItem.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video max-h-[60vh] w-full bg-black"
                />
              ) : isDirectVideo ? (
                <video
                  src={activeItem.videoUrl}
                  controls
                  autoPlay
                  className="aspect-video max-h-[60vh] w-full bg-black"
                />
              ) : (
                <img
                  src={activeItem.thumbnailUrl}
                  alt={activeItem.title}
                  className="aspect-[16/10] max-h-[60vh] w-full bg-slate-100 object-cover"
                />
              )}

              <div className="p-4 sm:p-5">
                <p className="text-sm text-slate-600">
                  {activeItem.description}
                </p>
                {activeItem.type === "video" &&
                  activeItem.videoUrl &&
                  !youtubeId &&
                  !isDirectVideo && (
                    <a
                      href={activeItem.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Buka Video di Tab Baru</span>
                    </a>
                  )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
