"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { NewsArticle } from "@/types/cms";

interface NewsFilterGridProps {
  articles: NewsArticle[];
}

const categories = ["Semua", "Kegiatan", "Prestasi", "Edukasi", "Pengumuman"] as const;

function formatDateId(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function NewsFilterGrid({ articles }: NewsFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [query, setQuery] = useState("");

  const filtered = articles.filter((item) => {
    const matchCategory =
      selectedCategory === "Semua" || item.category === selectedCategory;
    const matchQuery =
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-blue-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Articles */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Tidak ada berita yang sesuai dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-blue-700 px-3 py-1 text-[11px] font-bold text-white">
                  {article.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    {formatDateId(article.publishedAt)} • {article.author}
                  </div>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                    <Link href={`/berita/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <Link
                    href={`/berita/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700"
                  >
                    <span>Baca selengkapnya</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
