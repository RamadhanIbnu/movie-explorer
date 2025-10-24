"use client";

import MovieCard from "@/components/MovieCard";
import { useFavorites } from "@/store/favorites";

export default function FavoritesPage() {
  const getFavorites = useFavorites((s) => s.list);
  const favorites = getFavorites ? getFavorites() : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <h1 className="mb-4 text-2xl font-semibold">Your Favorites</h1>
      {favorites.length === 0 ? (
        <p className="text-sm text-zinc-500">No favorite movies yet. Browse and add some!</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {favorites.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </div>
  );
}
