import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { searchMovies, getGenres, discoverMovies } from "@/lib/tmdb";
import { MovieCard } from "@/components/MovieCard";
import { Navbar } from "@/components/Navbar";
import { useState, useEffect } from "react";
import { Search as SearchIcon, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [selectedGenre, setSelectedGenre] = useState(searchParams.get("genre") || "");
  const [minRating, setMinRating] = useState("");
  const [year, setYear] = useState("");

  const searchQ = searchParams.get("q") || "";

  const { data: genres = [] } = useQuery({ queryKey: ["genres"], queryFn: getGenres });

  const { data: searchResults, isLoading: searchLoading } = useQuery({
    queryKey: ["search", searchQ],
    queryFn: () => searchMovies(searchQ),
    enabled: !!searchQ,
  });

  const { data: discoverResults, isLoading: discoverLoading } = useQuery({
    queryKey: ["discover", selectedGenre, minRating, year],
    queryFn: () => {
      const params: Record<string, string> = { sort_by: "popularity.desc" };
      if (selectedGenre) params.with_genres = selectedGenre;
      if (minRating) params["vote_average.gte"] = minRating;
      if (year) params.primary_release_year = year;
      return discoverMovies(params);
    },
    enabled: !searchQ,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) setSearchParams({ q: query.trim() });
  };

  const movies = searchQ ? searchResults?.results || [] : discoverResults?.results || [];
  const loading = searchQ ? searchLoading : discoverLoading;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/")}
            className="p-2 rounded-full bg-secondary hover:bg-accent transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <form onSubmit={handleSearch} className="flex-1 flex items-center bg-card border border-border rounded-lg px-4 py-3">
          <SearchIcon className="w-5 h-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for movies..."
            className="flex-1 bg-transparent border-none outline-none ml-3 text-foreground placeholder:text-muted-foreground"
          />
          </form>
        </div>

        {!searchQ && (
          <div className="space-y-4 mb-6">
            {/* Genre chips */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedGenre("")}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                  !selectedGenre
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-secondary-foreground border-border hover:bg-accent"
                }`}
              >
                All
              </button>
              {genres.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGenre(String(g.id))}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                    selectedGenre === String(g.id)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary text-secondary-foreground border-border hover:bg-accent"
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>

            {/* Rating & Year filters */}
            <div className="flex flex-wrap gap-3">
              <select
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className="bg-card border border-border rounded-md px-3 py-2 text-sm text-foreground"
              >
                <option value="">Any Rating</option>
                <option value="7">7+</option>
                <option value="8">8+</option>
                <option value="9">9+</option>
              </select>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] rounded-lg bg-muted animate-shimmer"
                style={{ backgroundImage: "linear-gradient(90deg, hsl(var(--muted)) 0%, hsl(var(--surface)) 50%, hsl(var(--muted)) 100%)", backgroundSize: "200% 100%" }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movies.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        )}

        {!loading && movies.length === 0 && (
          <p className="text-center text-muted-foreground mt-12">No movies found.</p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
