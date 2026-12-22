import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getNewsBySlug, getNewsList } from "@/lib/cms";

interface BeritaDetailPageProps {
  params: Promise<{ slug: string }>;
}

function formatDateId(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function generateStaticParams() {
  const articles = await getNewsList();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BeritaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "Berita Tidak Ditemukan" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BeritaDetailPage({
  params,
}: BeritaDetailPageProps) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getNewsBySlug(slug),
    getNewsList(),
  ]);

  if (!article) {
    notFound();
  }

  const related = allArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <div className="pb-16">
      <div className="bg-blue-950 py-10 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/berita"
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Daftar Berita</span>
          </Link>
          <div className="mb-3">
            <span className="rounded-full bg-blue-800 px-3 py-1 text-xs font-bold text-amber-300">
              {article.category}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-blue-200">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDateId(article.publishedAt)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              <span>{article.author}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <article className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-6 overflow-hidden rounded-xl bg-slate-100">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <p className="mb-5 text-base font-semibold leading-relaxed text-slate-800">
            {article.excerpt}
          </p>
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="mb-4 text-base font-extrabold text-slate-900">
              Berita Lainnya
            </h2>
            <div className="space-y-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/berita/${item.slug}`}
                  className="group flex gap-3"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-16 w-20 shrink-0 rounded-lg object-cover bg-slate-100"
                  />
                  <div>
                    <div className="text-[11px] font-semibold text-blue-700">
                      {item.category}
                    </div>
                    <h3 className="line-clamp-2 text-xs font-bold text-slate-900 group-hover:text-blue-700">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
