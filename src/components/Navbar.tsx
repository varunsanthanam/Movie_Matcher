import { Link, useNavigate } from "react-router-dom";
import { Search, Heart, LogOut, LogIn, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import logoImg from "@/assets/logo.png";
import { useState, useRef, useEffect, useCallback } from "react";
import { searchMovies, Movie } from "@/lib/tmdb";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import { SearchDropdown } from "@/components/SearchDropdown";

const GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 14, name: "Fantasy" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

export function Navbar() {
  const { user, signInWithGoogle, signOut } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [genreOpen, setGenreOpen] = useState(false);
  const genreRef = useRef<HTMLDivElement>(null);

  // Smart search state
  const [suggestions, setSuggestions] = useState<Movie[]>([]);
  const [sugLoading, setSugLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  const { recentSearches, addSearch, clearRecent } = useSearchHistory();

  // Debounced suggestion fetch
  const fetchSuggestions = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!q.trim()) {
      setSuggestions([]);
      setSugLoading(false);
      return;
    }
    setSugLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const data = await searchMovies(q.trim());
        setSuggestions(data.results.slice(0, 6));
      } catch {
        setSuggestions([]);
      } finally {
        setSugLoading(false);
      }
    }, 300);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setDropdownOpen(true);
    fetchSuggestions(val);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addSearch(query.trim());
      setDropdownOpen(false);
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSelectMovie = (id: number) => {
    setDropdownOpen(false);
    setQuery("");
    setSuggestions([]);
    navigate(`/movie/${id}`);
  };

  const handleSelectRecent = (q: string) => {
    setQuery(q);
    setDropdownOpen(false);
    addSearch(q);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleGenreClick = (genreId: number) => {
    setGenreOpen(false);
    navigate(`/search?genre=${genreId}`);
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (genreRef.current && !genreRef.current.contains(e.target as Node)) {
        setGenreOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const showRecent = isFocused && !query.trim();

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-background/95 to-transparent backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 md:px-8 h-16">
        <Link to="/" className="flex items-center gap-1">
          <img src={logoImg} alt="Movie Matcher logo" className="h-10 w-auto object-contain" />
          <span className="font-display text-2xl tracking-widest text-primary">MOVIE MATCHER</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Search with suggestions */}
          <div ref={searchRef} className="relative hidden md:block">
            <form onSubmit={handleSearch} className="flex items-center bg-secondary/50 rounded-md px-3 py-1.5">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                value={query}
                onChange={handleInputChange}
                onFocus={() => { setIsFocused(true); setDropdownOpen(true); }}
                onBlur={() => setIsFocused(false)}
                placeholder="Search movies..."
                className="bg-transparent border-none outline-none text-sm ml-2 w-40 text-foreground placeholder:text-muted-foreground"
              />
            </form>
            {dropdownOpen && (
              <SearchDropdown
                suggestions={suggestions}
                loading={sugLoading && !!query.trim()}
                recentSearches={recentSearches}
                showRecent={showRecent}
                onSelectMovie={handleSelectMovie}
                onSelectRecent={handleSelectRecent}
                onClearRecent={clearRecent}
              />
            )}
          </div>

          {/* Genre dropdown button */}
          <div ref={genreRef} className="relative hidden md:block">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setGenreOpen((v) => !v)}
              className="gap-1"
            >
              Genres <ChevronDown className={`w-3.5 h-3.5 transition-transform ${genreOpen ? "rotate-180" : ""}`} />
            </Button>
            {genreOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-xl py-2 z-50 max-h-72 overflow-y-auto animate-fade-in">
                {GENRES.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleGenreClick(g.id)}
                    className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors"
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <>
              <Button variant="ghost" size="icon" onClick={() => navigate("/favorites")}>
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => navigate("/search")}>
                <Search className="w-5 h-5 md:hidden" />
              </Button>
              <Button variant="ghost" size="sm" onClick={signOut}>
                <LogOut className="w-4 h-4 mr-1" /> Sign Out
              </Button>
            </>
          ) : (
            <Button variant="default" size="sm" onClick={signInWithGoogle}>
              <LogIn className="w-4 h-4 mr-1" /> Sign In
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
