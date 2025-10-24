export type Movie = {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  genre_ids?: number[];
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export function getMovieTitle(m: Movie) {
  return m.title || m.name || m.original_title || "Untitled";
}

export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";
export function posterUrl(path: string | null, size: "w92" | "w154" | "w185" | "w342" | "w500" | "w780" | "original" = "w342") {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;
}
export function backdropUrl(path: string | null, size: "w300" | "w780" | "w1280" | "original" = "w780") {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;
}
