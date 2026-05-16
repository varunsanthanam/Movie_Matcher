import { getBackdropUrl } from "@/lib/tmdb";
import type { Movie } from "@/lib/tmdb";
import { Star, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface HeroBannerProps {
  movie: Movie | null;
}

export function HeroBanner({ movie }: HeroBannerProps) {
  const navigate = useNavigate();
  if (!movie) return <div className="h-[70vh] bg-muted animate-shimmer" />;

  return (
    <div className="relative h-[70vh] w-full">
      <img
        src={getBackdropUrl(movie.backdrop_path)}
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="hero-gradient absolute inset-0" />
      <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-2xl animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-display tracking-wider mb-4">{movie.title}</h1>
        <div className="flex items-center gap-3 mb-4">
          <Star className="w-5 h-5 text-gold fill-gold" />
          <span className="text-gold font-semibold text-lg">{(movie.vote_average ?? 0).toFixed(1)}</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">{movie.release_date?.substring(0, 4)}</span>
        </div>
        <p className="text-sm md:text-base text-muted-foreground line-clamp-3 mb-6">{movie.overview}</p>
        <Button variant="default" size="lg" onClick={() => navigate(`/movie/${movie.id}`)}>
          <Play className="w-4 h-4 mr-1 fill-primary-foreground" /> More Info
        </Button>
      </div>
    </div>
  );
}
