"use client";

import { useFavorites } from "@/store/favorites";
import type { Movie } from "@/types/tmdb";

export default function FavoriteButton({ movie, className = "" }: { movie: Movie; className?: string }) {
  const toggle = useFavorites((s) => s.toggle);
  const isFav = useFavorites((s) => s.isFavorite(movie.id));

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        toggle(movie);
      }}
      aria-pressed={isFav}
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium shadow-sm transition hover:shadow ${
        isFav
          ? "border-yellow-400/50 bg-yellow-400/20 text-yellow-700 dark:border-yellow-400/30 dark:bg-yellow-400/15 dark:text-yellow-300"
          : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
      } ${className}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" className="h-4 w-4">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a5.25 5.25 0 0 0-7.43 7.43L12 18.879l7.95-7.95a5.25 5.25 0 1 0-7.43-7.43l-.69.69-.69-.69Z" />
      </svg>
      {isFav ? "Favorited" : "Favorite"}
    </button>
  );
}
