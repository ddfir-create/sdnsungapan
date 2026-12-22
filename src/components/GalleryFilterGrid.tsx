"use client";

import { useState } from "react";
import { Camera, PlayCircle, Video, X } from "lucide-react";
import type { GalleryItem } from "@/types/cms";

interface GalleryFilterGridProps {
  items: GalleryItem[];
}

export function GalleryFilterGrid({ items }: GalleryFilterGridProps) {
  const [filter, setFilter] = useState<"semua" | "foto" | "video">("semua");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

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
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-900/70 p-2 text-white hover:bg-slate-900"
              aria-label="Tutup pratinjau"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={activeItem.thumbnailUrl}
              alt={activeItem.title}
              className="aspect-[16/10] w-full object-cover bg-slate-100"
            />
            <div className="p-5">
              <div className="text-xs font-bold uppercase text-blue-700">
                {activeItem.category} • {activeItem.type}
              </div>
              <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
