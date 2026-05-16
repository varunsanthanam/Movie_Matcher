import { getPosterUrl } from "@/lib/tmdb";
import type { Movie } from "@/lib/tmdb";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();

  return (
    <div
      className="movie-card group"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <img
        src={getPosterUrl(movie.poster_path)}
        alt={movie.title}
        className="w-full aspect-[2/3] object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 p-3 w-full">
          <h3 className="text-sm font-semibold truncate">{movie.title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-xs text-gold font-medium">{(movie.vote_average ?? 0).toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">
              {movie.release_date?.substring(0, 4)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
