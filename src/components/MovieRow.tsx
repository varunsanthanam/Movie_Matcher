import type { Movie } from "@/lib/tmdb";
import { MovieCard } from "./MovieCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface MovieRowProps {
  title: string;
  movies: Movie[];
  loading?: boolean;
}

export function MovieRow({ title, movies, loading }: MovieRowProps) {
  return (
    <section className="mb-8 relative px-4 md:px-12 group/row">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {loading ? (
        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="min-w-[150px] aspect-[2/3] rounded-lg bg-muted animate-shimmer"
              style={{ backgroundImage: "linear-gradient(90deg, hsl(var(--muted)) 0%, hsl(var(--surface)) 50%, hsl(var(--muted)) 100%)", backgroundSize: "200% 100%" }} />
          ))}
        </div>
      ) : (
        <Carousel opts={{ align: "start", dragFree: true, containScroll: "trimSnaps" }} className="w-full">
          <CarouselContent className="-ml-3">
            {movies.map((movie) => (
              <CarouselItem key={movie.id} className="pl-3 basis-auto">
                <div className="w-[150px]">
                  <MovieCard movie={movie} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 hidden md:block">
            <CarouselPrevious className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 h-10 w-10 bg-black/60 border-white/10 hover:bg-black/80 text-white z-20" />
            <CarouselNext className="absolute -right-4 md:-right-8 top-1/2 -translate-y-1/2 h-10 w-10 bg-black/60 border-white/10 hover:bg-black/80 text-white z-20" />
          </div>
        </Carousel>
      )}
    </section>
  );
}
