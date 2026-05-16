import { Movie, getPosterUrl } from "@/lib/tmdb";
import { Clock, Search, Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  suggestions: Movie[];
  loading: boolean;
  recentSearches: string[];
  showRecent: boolean;
  onSelectMovie: (id: number) => void;
  onSelectRecent: (q: string) => void;
  onClearRecent: () => void;
}

export function SearchDropdown({
  suggestions,
  loading,
  recentSearches,
  showRecent,
  onSelectMovie,
  onSelectRecent,
  onClearRecent,
}: Props) {
  const hasContent = suggestions.length > 0 || (showRecent && recentSearches.length > 0) || loading;
  if (!hasContent) return null;

  return (
    <div className="absolute left-0 right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-xl z-50 max-h-80 overflow-y-auto animate-fade-in">
      {loading && (
        <div className="px-4 py-3 text-sm text-muted-foreground">Searching…</div>
      )}

      {!loading && suggestions.length > 0 && (
        <div>
          <div className="px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Suggestions</div>
          {suggestions.map((m) => (
            <button
              key={m.id}
              onMouseDown={(e) => { e.preventDefault(); onSelectMovie(m.id); }}
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors text-left"
            >
              <img
                src={getPosterUrl(m.poster_path)}
                alt={m.title}
                className="w-8 h-12 rounded object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm text-foreground truncate">{m.title}</p>
                <p className="text-xs text-muted-foreground">
                  {m.release_date ? new Date(m.release_date).getFullYear() : "—"}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {showRecent && recentSearches.length > 0 && suggestions.length === 0 && !loading && (
        <div>
          <div className="flex items-center justify-between px-4 py-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Recent Searches</span>
            <button
              onMouseDown={(e) => { e.preventDefault(); onClearRecent(); }}
              className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" /> Clear
            </button>
          </div>
          {recentSearches.map((q) => (
            <button
              key={q}
              onMouseDown={(e) => { e.preventDefault(); onSelectRecent(q); }}
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors text-left"
            >
              <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-sm text-foreground truncate">{q}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
