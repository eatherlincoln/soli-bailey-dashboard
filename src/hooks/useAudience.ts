import { useEffect, useState } from "react";
import { supabase } from "@supabaseClient";
import { useRefreshSignal } from "./useAutoRefresh";

type Gender = { men: number; women: number };
type AgeBand = { range: string; percentage: number };
type Country = { country: string; percentage: number };

export type Audience = {
  gender: Gender;
  age_bands: AgeBand[];
  countries: Country[];
  cities: string[];
  updated_at: string | null;
};

export function useAudience() {
  const { version } = useRefreshSignal();
  const [data, setData] = useState<Audience | null>(null);
  const [loading, setLoading] = useState(true);
  const publicUserId =
    (import.meta as any).env?.VITE_PUBLIC_USER_ID ?? undefined;

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const query = supabase
        .from("platform_audience")
        .select("gender,age_groups,countries,cities,updated_at")
        .eq("platform", "instagram")
        .order("updated_at", { ascending: false })
        .limit(1);

      if (publicUserId) {
        query.eq("user_id", publicUserId);
      }

      const { data, error } = await query;

      if (!alive) return;

      if (!error && data && data.length > 0) {
        const a = data[0] as any;
        const ageGroupsObj = a.age_groups ?? {};
        const age_bands: AgeBand[] = Object.entries(ageGroupsObj).map(
          ([range, percentage]) => ({
            range,
            percentage: Number(percentage) || 0,
          })
        );

        setData({
          gender: a.gender ?? { men: 0, women: 0 },
          age_bands:
            age_bands.length > 0
              ? age_bands
              : [
                  { range: "18-24", percentage: 0 },
                  { range: "25-34", percentage: 0 },
                  { range: "35-44", percentage: 0 },
                  { range: "45-54", percentage: 0 },
                ],
          countries: a.countries ?? [],
          cities: a.cities ?? [],
          updated_at: a.updated_at ?? null,
        });
      } else {
        setData(null);
      }
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [version]);

  return { audience: data, loading };
}
