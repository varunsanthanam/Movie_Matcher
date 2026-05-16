import { supabase } from "@/integrations/supabase/client";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export const getImageUrl = (path: string | null, size: string = "w500") => {
  if (!path) return "/placeholder.svg";
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

export const getBackdropUrl = (path: string | null) => getImageUrl(path, "original");
export const getPosterUrl = (path: string | null) => getImageUrl(path, "w500");

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  genre_ids?: number[];
  genres?: { id: number; name: string }[];
  release_date: string;
  overview: string;
  popularity: number;
  original_language: string;
  runtime?: number;
}

export interface MovieDetails extends Movie {
  runtime: number;
  genres: { id: number; name: string }[];
  credits?: {
    cast: { id: number; name: string; character: string; profile_path: string | null }[];
    crew: { id: number; name: string; job: string }[];
  };
  videos?: {
    results: { key: string; site: string; type: string; name: string }[];
  };
  similar?: {
    results: Movie[];
  };
}

export interface Genre {
  id: number;
  name: string;
}

async function tmdbFetch(endpoint: string, params: Record<string, string> = {}) {
  const { data, error } = await supabase.functions.invoke("tmdb-proxy", {
    body: { endpoint, params },
  });
  if (error) throw error;
  return data;
}

export async function getTrending(): Promise<Movie[]> {
  const data = await tmdbFetch("/trending/movie/week");
  return data.results;
}

export async function getTopRated(): Promise<Movie[]> {
  const data = await tmdbFetch("/movie/top_rated");
  return data.results;
}

export async function getNowPlaying(): Promise<Movie[]> {
  const data = await tmdbFetch("/movie/now_playing");
  return data.results;
}

export async function getMovieDetails(id: number): Promise<MovieDetails> {
  return tmdbFetch(`/movie/${id}`, { append_to_response: "credits,videos,similar" });
}

export async function searchMovies(query: string, page = 1): Promise<{ results: Movie[]; total_pages: number }> {
  return tmdbFetch("/search/movie", { query, page: String(page) });
}

export async function getGenres(): Promise<Genre[]> {
  const data = await tmdbFetch("/genre/movie/list");
  return data.genres;
}

export async function discoverMovies(params: Record<string, string>): Promise<{ results: Movie[]; total_pages: number }> {
  return tmdbFetch("/discover/movie", params);
}

export async function getRecommendations(genreIds: number[]): Promise<Movie[]> {
  const data = await tmdbFetch("/discover/movie", {
    with_genres: genreIds.join(","),
    sort_by: "vote_average.desc",
    "vote_count.gte": "100",
  });
  return data.results;
}
