import { useQuery } from "@tanstack/react-query";
import { getTrending, getTopRated, getNowPlaying, getRecommendations } from "@/lib/tmdb";
import { HeroBanner } from "@/components/HeroBanner";
import { MovieRow } from "@/components/MovieRow";
import { Navbar } from "@/components/Navbar";
import { GenrePicker } from "@/components/GenrePicker";
import { useAuth } from "@/hooks/useAuth";
import { usePreferences } from "@/hooks/usePreferences";

const Index = () => {
  const { user } = useAuth();
  const { genreIds, hasPreferences, loading: prefsLoading, savePreferences } = usePreferences();

  const { data: trending = [], isLoading: trendingLoading } = useQuery({
    queryKey: ["trending"],
    queryFn: getTrending,
  });

  const { data: topRated = [], isLoading: topRatedLoading } = useQuery({
    queryKey: ["topRated"],
    queryFn: getTopRated,
  });

  const { data: nowPlaying = [], isLoading: nowPlayingLoading } = useQuery({
    queryKey: ["nowPlaying"],
    queryFn: getNowPlaying,
  });

  const { data: recommended = [], isLoading: recLoading } = useQuery({
    queryKey: ["recommendations", genreIds],
    queryFn: () => getRecommendations(genreIds),
    enabled: hasPreferences && genreIds.length > 0,
  });

  const showGenrePicker = user && !prefsLoading && !hasPreferences;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {showGenrePicker && <GenrePicker onSave={savePreferences} />}
      <HeroBanner movie={trending[0] ?? null} />
      <div className="relative z-10 pt-8">
        {hasPreferences && genreIds.length > 0 && (
          <MovieRow title="Your Matches 🎯" movies={recommended} loading={recLoading} />
        )}
        <MovieRow title="🔥 Trending" movies={trending} loading={trendingLoading} />
        <MovieRow title="⭐ Top Rated" movies={topRated} loading={topRatedLoading} />
        <MovieRow title="🎬 Latest Releases" movies={nowPlaying} loading={nowPlayingLoading} />
      </div>
    </div>
  );
};

export default Index;
