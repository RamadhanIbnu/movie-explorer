import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/types/tmdb";
import { getMovieTitle, posterUrl } from "@/types/tmdb";
import FavoriteButton from "./FavoriteButton";

export default function MovieCard({ movie }: { movie: Movie }) {
  const title = getMovieTitle(movie);
  const poster = posterUrl(movie.poster_path, "w342");

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group relative overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
  <div className="relative aspect-2/3 w-full bg-zinc-100 dark:bg-zinc-800">
        {poster ? (
          <Image
            src={poster}
            alt={title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover"
            priority={false}
            loading="eager"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-400">No image</div>
        )}
  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
        <div className="absolute right-2 top-2">
          <FavoriteButton movie={movie} />
        </div>
        {typeof movie.vote_average === "number" && (
          <div className="absolute left-2 top-2">
            <div
              className="flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-xs font-medium text-yellow-300 backdrop-blur"
              aria-label={`Rating ${movie.vote_average}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 text-yellow-400">
                <path d="M11.048 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 0 0 .95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.386 2.46a1 1 0 0 0-.364 1.118l1.287 3.966c.3.92-.755 1.688-1.54 1.118l-3.386-2.46a1 1 0 0 0-1.176 0l-3.386 2.46c-.784.57-1.838-.197-1.539-1.118l1.286-3.966a1 1 0 0 0-.364-1.118L2.046 9.393c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 0 0 .95-.69l1.286-3.966z" />
              </svg>
              <span className="text-white">{movie.vote_average.toFixed(1)}</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
        <div>
        {movie.release_date && (
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{new Date(movie.release_date).getFullYear()}</p>
        )}

        </div>
      </div>
    </Link>
  );
}
