import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetails, getBackdropUrl, getPosterUrl } from "@/lib/tmdb";
import { MovieCard } from "@/components/MovieCard";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { Star, Clock, Globe, Heart, Play, ArrowLeft } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
const MovieDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  const { data: movie, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieDetails(Number(id)),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-16 flex items-center justify-center h-screen">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const trailer = movie.videos?.results.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  );
  const director = movie.credits?.crew.find((c) => c.job === "Director");
  const cast = movie.credits?.cast.slice(0, 8) || [];
  const similar = movie.similar?.results.slice(0, 10) || [];
  const fav = isFavorite(movie.id);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Backdrop */}
      <div className="fixed top-0 left-0 w-full h-[80vh] md:h-screen z-0">
        <img src={getBackdropUrl(movie.backdrop_path)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70 mask-image-gradient" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-80" />
      </div>

      <div className="relative z-10 pt-[50vh] md:pt-[60vh] pb-12">
        <button onClick={() => navigate(-1)} className="absolute top-24 left-4 md:left-8 p-3 rounded-full bg-black/30 backdrop-blur-md border border-white/10 hover:bg-black/60 transition-all text-white group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="max-w-[90rem] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <img src={getPosterUrl(movie.poster_path)} alt={movie.title} className="w-56 rounded-lg shadow-2xl hidden md:block" />

          {/* Info */}
          <div className="flex-1 animate-fade-in">
            <h1 className="text-3xl md:text-5xl font-display tracking-wider mb-3">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-gold fill-gold" />
                <span className="text-gold font-bold text-lg">{(movie.vote_average ?? 0).toFixed(1)}</span>
              </div>
              <span className="text-muted-foreground">{movie.release_date?.substring(0, 4)}</span>
              {movie.runtime && (
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" /> {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </span>
              )}
              <span className="flex items-center gap-1 text-muted-foreground">
                <Globe className="w-3.5 h-3.5" /> {movie.original_language?.toUpperCase()}
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres?.map((g) => (
                <span key={g.id} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs">
                  {g.name}
                </span>
              ))}
            </div>

            <p className="text-muted-foreground mb-6 max-w-2xl leading-relaxed">{movie.overview}</p>

            {director && (
              <p className="text-sm mb-4">
                <span className="text-muted-foreground">Director:</span>{" "}
                <span className="font-medium">{director.name}</span>
              </p>
            )}

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              {trailer ? (
                <Button onClick={() => window.open(`https://www.youtube.com/watch?v=${trailer.key}`, "_blank")}>
                  <Play className="w-4 h-4 mr-1 fill-primary-foreground" /> Watch Trailer
                </Button>
              ) : (
                <Button variant="secondary" disabled>Trailer not available</Button>
              )}
              {user && (
                <Button
                  variant={fav ? "default" : "outline"}
                  onClick={() => toggleFavorite(movie.id, movie.title, movie.poster_path)}
                >
                  <Heart className={`w-4 h-4 mr-1 ${fav ? "fill-primary-foreground" : ""}`} />
                  {fav ? "Favorited" : "Add to Favorites"}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Cast */}
        {cast.length > 0 && (
          <section className="mt-8 mb-8 relative px-4 md:px-10">
            <h2 className="text-xl font-bold mb-4 md:-mx-10">Cast</h2>
            <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
              <CarouselContent className="-ml-4">
                {cast.map((c) => (
                  <CarouselItem key={c.id} className="pl-4 basis-auto">
                    <div className="w-[100px] text-center">
                      <img
                        src={c.profile_path ? getPosterUrl(c.profile_path) : "/placeholder.svg"}
                        alt={c.name}
                        className="w-20 h-20 rounded-full object-cover mx-auto mb-2 shadow-md"
                      />
                      <p className="text-xs font-medium truncate">{c.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{c.character}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious className="-left-10 bg-black/50 border-white/10 hover:bg-black/80 hover:text-white" />
                <CarouselNext className="-right-10 bg-black/50 border-white/10 hover:bg-black/80 hover:text-white" />
              </div>
            </Carousel>
          </section>
        )}

        {/* Similar */}
        {similar.length > 0 && (
          <section className="mb-12 relative px-4 md:px-10">
            <h2 className="text-xl font-bold mb-4 md:-mx-10">Similar Movies</h2>
            <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
              <CarouselContent className="-ml-3">
                {similar.map((m) => (
                  <CarouselItem key={m.id} className="pl-3 basis-auto">
                    <div className="w-[150px]">
                      <MovieCard movie={m} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious className="-left-10 bg-black/50 border-white/10 hover:bg-black/80 hover:text-white" />
                <CarouselNext className="-right-10 bg-black/50 border-white/10 hover:bg-black/80 hover:text-white" />
              </div>
            </Carousel>
          </section>
        )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
