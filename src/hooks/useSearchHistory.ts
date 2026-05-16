import { useState, useCallback } from "react";

const RECENT_KEY = "mm_recent_searches";
const HISTORY_KEY = "mm_search_history";
const MAX_RECENT = 5;
const MAX_HISTORY = 10;

function load(key: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function save(key: string, items: string[]) {
  localStorage.setItem(key, JSON.stringify(items));
}

export function useSearchHistory() {
  const [recentSearches, setRecentSearches] = useState<string[]>(() => load(RECENT_KEY));
  const [searchHistory, setSearchHistory] = useState<string[]>(() => load(HISTORY_KEY));

  const addSearch = useCallback((query: string) => {
    const q = query.trim();
    if (!q) return;

    const newRecent = [q, ...load(RECENT_KEY).filter((s) => s !== q)].slice(0, MAX_RECENT);
    save(RECENT_KEY, newRecent);
    setRecentSearches(newRecent);

    const newHistory = [q, ...load(HISTORY_KEY).filter((s) => s !== q)].slice(0, MAX_HISTORY);
    save(HISTORY_KEY, newHistory);
    setSearchHistory(newHistory);
  }, []);

  const clearRecent = useCallback(() => {
    save(RECENT_KEY, []);
    setRecentSearches([]);
  }, []);

  return { recentSearches, searchHistory, addSearch, clearRecent };
}
