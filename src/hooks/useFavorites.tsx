import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export function useFavorites() {
  const { user } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(new Set());

  const fetchFavorites = useCallback(async () => {
    if (!user) { setFavoriteIds(new Set()); return; }
    const { data } = await supabase
      .from("favorites")
      .select("tmdb_id")
      .eq("user_id", user.id);
    setFavoriteIds(new Set((data || []).map((f: any) => f.tmdb_id)));
  }, [user]);

  useEffect(() => { fetchFavorites(); }, [fetchFavorites]);

  const toggleFavorite = async (tmdbId: number, title: string, posterPath: string | null) => {
    if (!user) return;
    if (favoriteIds.has(tmdbId)) {
      await supabase.from("favorites").delete().eq("user_id", user.id).eq("tmdb_id", tmdbId);
      setFavoriteIds(prev => { const n = new Set(prev); n.delete(tmdbId); return n; });
    } else {
      await supabase.from("favorites").insert({ user_id: user.id, tmdb_id: tmdbId, title, poster_path: posterPath });
      setFavoriteIds(prev => new Set(prev).add(tmdbId));
    }
  };

  const isFavorite = (tmdbId: number) => favoriteIds.has(tmdbId);

  return { favoriteIds, toggleFavorite, isFavorite, fetchFavorites };
}
