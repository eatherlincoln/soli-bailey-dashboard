import React, { useMemo } from "react";
import { usePlatformStats } from "@/hooks";

/**
 * Full-width banner with image, soft overlay, title/subtitle,
 * and a single stats row (Monthly Views, Total Reach, Admin).
 */
export default function HeroSection() {
  const { stats, loading } = usePlatformStats();

  const { monthlyViewsTotal, reachTotal } = useMemo(() => {
    const values = Object.values(stats ?? {});
    const mv = values.reduce(
      (sum, row: any) => sum + Number(row?.monthly_views ?? 0),
      0
    );
    const reach = values.reduce(
      (sum, row: any) => sum + Number(row?.follower_count ?? row?.followers ?? 0),
      0
    );
    return { monthlyViewsTotal: mv, reachTotal: reach };
  }, [stats]);

  const fmtCompact = (n: number) => {
    if (!Number.isFinite(n)) return "0";
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
    return n.toLocaleString();
  };

  const monthlyLabel = loading ? "…" : `${fmtCompact(monthlyViewsTotal)} Monthly Views`;
  const reachLabel = loading ? "…" : `${fmtCompact(reachTotal)} Total Reach`;

  return (
    <section className="relative w-full">
      {/* Background image */}
      <div
        className="h-[360px] md:h-[440px] w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('soli-banner.png')",
        }}
      />

      {/* Dark gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0">
        <div className="mx-auto h-full max-w-content px-6 md:px-10 flex flex-col justify-end">
          {/* Title block */}
          <div className="mb-5 md:mb-6">
            <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight drop-shadow-sm">
              Soli Bailey
            </h1>
            <p className="mt-2 text-white/90 text-base md:text-lg drop-shadow-sm">
              Professional Surfer &amp; Content Creator
            </p>
          </div>

          {/* Stats row (single source of truth) */}
          <div className="pb-4 md:pb-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-black/60 px-5 py-2 text-sm font-semibold text-white shadow-lg">
              {monthlyLabel}
            </span>
            <span className="rounded-full bg-black/60 px-5 py-2 text-sm font-semibold text-white shadow-lg">
              {reachLabel}
            </span>
            <a
              href="/admin"
              className="rounded-full bg-black/60 px-5 py-2 text-sm font-semibold text-white shadow-lg hover:bg-black/70 transition"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
