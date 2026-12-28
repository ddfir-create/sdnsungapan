"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Code2, Timer, X } from "lucide-react";
import { DEMO_TIMER_SECONDS } from "@/lib/app-mode";

export function DemoTimerBanner() {
  const pathname = usePathname();
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(DEMO_TIMER_SECONDS);
  const [dismissed, setDismissed] = useState(false);

  const isExcludedRoute =
    pathname.startsWith("/developer") || pathname.startsWith("/admin");

  useEffect(() => {
    if (isExcludedRoute || dismissed) return;

    const startedAt = Date.now();
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(0, DEMO_TIMER_SECONDS - elapsed);
      setSecondsLeft(remaining);
      if (remaining === 0) {
        clearInterval(timer);
        router.push("/developer");
      }
    }, 250);

    return () => clearInterval(timer);
  }, [isExcludedRoute, dismissed, router]);

  if (isExcludedRoute || dismissed) {
    return null;
  }

  const progressPercent = Math.round(
    ((DEMO_TIMER_SECONDS - secondsLeft) / DEMO_TIMER_SECONDS) * 100
  );

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-xs rounded-2xl border border-blue-800/40 bg-slate-950/95 p-3.5 text-white shadow-xl backdrop-blur-md print:hidden"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400">
            <Timer className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Mode Demo
            </p>
            <p className="text-xs text-slate-200">
              Info developer dalam{" "}
              <span className="font-bold text-white tabular-nums">
                {secondsLeft} detik
              </span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Tutup timer demo"
          className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-amber-400 transition-all duration-1000 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1 text-slate-400">
          <Code2 className="h-3.5 w-3.5 text-blue-400" />
          D. Firmansyah
        </span>
        <Link
          href="/developer"
          className="inline-flex items-center gap-1 font-semibold text-amber-300 transition hover:text-amber-200"
        >
          Lihat Sekarang
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
