"use client";

import { useEffect, useState } from "react";
import { BarChart3, Calendar, Eye, Users } from "lucide-react";
import type { VisitorStats } from "@/lib/visitor-stats";

const SESSION_ID_KEY = "sdn_sungapan_visitor_sid";
const SESSION_COUNTED_KEY = "sdn_sungapan_visitor_counted";

function formatNumber(value: number | null): string {
  if (value === null) return "—";
  return new Intl.NumberFormat("id-ID").format(value);
}

export function VisitorStatsWidget() {
  const [stats, setStats] = useState<VisitorStats | null>(null);

  useEffect(() => {
    let active = true;

    async function syncVisitorStats() {
      try {
        let sessionId = sessionStorage.getItem(SESSION_ID_KEY);
        if (!sessionId) {
          sessionId =
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
          sessionStorage.setItem(SESSION_ID_KEY, sessionId);
        }

        const alreadyCounted = sessionStorage.getItem(SESSION_COUNTED_KEY);
        const response = alreadyCounted
          ? await fetch(
              `/api/stats/visitors?sessionId=${encodeURIComponent(sessionId)}`,
              { cache: "no-store" }
            )
          : await fetch("/api/stats/visitors", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ sessionId }),
              cache: "no-store",
            });

        if (!response.ok) return;
        const data = (await response.json()) as VisitorStats;

        if (!alreadyCounted) {
          sessionStorage.setItem(SESSION_COUNTED_KEY, "1");
        }
        if (active) {
          setStats(data);
        }
      } catch {
        // Biarkan tetap tampil dengan nilai placeholder jika offline
      }
    }

    syncVisitorStats();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
            <BarChart3 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Statistik Pengunjung
            </h3>
            <p className="text-[11px] text-slate-400">
              Rekap kunjungan portal sekolah
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
            <Eye className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-400">
                Hari Ini
              </div>
              <div className="text-sm font-bold text-white tabular-nums">
                {formatNumber(stats?.today ?? null)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-blue-400" />
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-400">
                Bulan Ini
              </div>
              <div className="text-sm font-bold text-white tabular-nums">
                {formatNumber(stats?.month ?? null)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
            <Users className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-400">
                Total
              </div>
              <div className="text-sm font-bold text-white tabular-nums">
                {formatNumber(stats?.total ?? null)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-3 py-2">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-emerald-300/80">
                Online
              </div>
              <div className="text-sm font-bold text-emerald-300 tabular-nums">
                {formatNumber(stats?.online ?? null)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
