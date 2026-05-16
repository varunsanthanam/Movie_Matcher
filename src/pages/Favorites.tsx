import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { getPosterUrl } from "@/lib/tmdb";
import { Heart, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const FavoritesPage = () => {
  const { user } = useAuth();
  const { toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const { data: favorites = [], refetch } = useQuery({
    queryKey: ["favorites", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data } = await supabase
        .from("favorites")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      return data || [];
    },
    enabled: !!user,
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-20 flex flex-col items-center justify-center h-[70vh]">
          <Heart className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Sign in to see your favorites.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="hover:bg-secondary">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-3xl font-display tracking-wider">❤️ Your Favorites</h1>
        </div>
        {favorites.length === 0 ? (
          <p className="text-muted-foreground">No favorites yet. Browse movies and add some!</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {favorites.map((fav) => (
              <div key={fav.id} className="movie-card group relative" onClick={() => navigate(`/movie/${fav.tmdb_id}`)}>
                <img
                  src={getPosterUrl(fav.poster_path)}
                  alt={fav.title}
                  className="w-full aspect-[2/3] object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                  <div className="absolute bottom-0 p-3 w-full">
                    <p className="text-sm font-semibold truncate">{fav.title}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(fav.tmdb_id, fav.title, fav.poster_path).then(() => refetch());
                  }}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-background/70 hover:bg-primary transition"
                >
                  <Heart className="w-4 h-4 fill-primary text-primary" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
