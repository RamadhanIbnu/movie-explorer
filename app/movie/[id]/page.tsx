import Image from "next/image";
import { tmdbFetch } from "@/lib/tmdb";
import { backdropUrl, posterUrl } from "@/types/tmdb";
import FavoriteButton from "@/components/FavoriteButton";
import type { Movie } from "@/types/tmdb";
import { notFound } from "next/navigation";

type MovieDetail = {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  runtime?: number;
  vote_average: number;
  genres?: { id: number; name: string }[];
};

export default async function MoviePage({ params }: { params: Promise<{ id: string }>}) {
  const { id } = await params;
  if (!id || id === "undefined" || id === "null") {
    notFound();
  }

  const movie = await tmdbFetch<MovieDetail>(`/movie/${id}`, { language: "en-US" }, 300);
  const title = movie.title ?? movie.name ?? "Untitled";
  const poster = posterUrl(movie.poster_path, "w500");
  const backdrop = backdropUrl(movie.backdrop_path, "w1280");
  const movieForFavorite: Movie = {
    id: movie.id,
    title: movie.title ?? movie.name,
    overview: movie.overview,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    genre_ids: [],
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="relative mb-6 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
        {backdrop && (
          <div className="w-full overflow-hidden rounded-t-xl">
            <Image
              src={backdrop}
              alt={title}
              width={1280}
              height={720}
              sizes="(max-width: 640px) 100vw, 1280px"
              className="block w-full object-cover"
              loading="eager"
            />
            <div className="-mt-6 h-24 w-full bg-linear-to-t from-black/60 to-transparent" aria-hidden />
          </div>
        )}
        <div className="p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            {poster && (
              <div className="mx-auto w-40 overflow-hidden rounded-lg border border-zinc-200 shadow-sm dark:border-zinc-700 sm:mx-0 sm:w-48">
                <Image
                  src={poster}
                  alt={title}
                  width={320}
                  height={480}
                  sizes="(max-width: 640px) 40vw, 320px"
                  className="block w-full object-cover"
                  loading="eager"
                />
              </div>
            )}
            <div className="sm:flex-1">
              <div className="flex items-start justify-between gap-2">
                <h1 className="text-2xl font-semibold leading-tight dark:text-zinc-50">{title}</h1>
                <FavoriteButton movie={movieForFavorite} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                {movie.release_date && <span>{new Date(movie.release_date).toLocaleDateString()}</span>}
                {movie.runtime ? <span>{movie.runtime} min</span> : null}
                {movie.vote_average ? <span>⭐ {movie.vote_average.toFixed(1)}</span> : null}
              </div>
              {movie.genres && movie.genres.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  {movie.genres.map((g) => (
                    <span key={g.id} className="rounded-full border border-zinc-200 px-2 py-0.5 dark:border-zinc-700">
                      {g.name}
                    </span>
                  ))}
                </div>
              )}
              <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{movie.overview}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
