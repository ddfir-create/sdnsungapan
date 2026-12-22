import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 py-12 text-white print:hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center gap-1.5 text-xs font-medium text-blue-200"
        >
          <Link href="/" className="hover:text-amber-300 transition">
            Beranda
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-amber-300">{breadcrumb}</span>
        </nav>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
