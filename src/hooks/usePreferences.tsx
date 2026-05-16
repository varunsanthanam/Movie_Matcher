import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export function usePreferences() {
  const { user } = useAuth();
  const [genreIds, setGenreIds] = useState<number[]>([]);
  const [hasPreferences, setHasPreferences] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchPreferences = useCallback(async () => {
    if (!user) { setLoading(false); return; }
    const { data } = await supabase
      .from("preferences")
      .select("genre_ids")
      .eq("user_id", user.id)
      .maybeSingle();
    if (data) {
      setGenreIds(data.genre_ids || []);
      setHasPreferences(true);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchPreferences(); }, [fetchPreferences]);

  const savePreferences = async (ids: number[]) => {
    if (!user) return;
    const { data: existing } = await supabase
      .from("preferences")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (existing) {
      await supabase.from("preferences").update({ genre_ids: ids }).eq("user_id", user.id);
    } else {
      await supabase.from("preferences").insert({ user_id: user.id, genre_ids: ids });
    }
    setGenreIds(ids);
    setHasPreferences(true);
  };

  return { genreIds, hasPreferences, loading, savePreferences };
}
