"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Movie } from "@/types/tmdb";

type FavoritesState = {
  items: Record<number, Movie>;
  add: (movie: Movie) => void;
  remove: (id: number) => void;
  toggle: (movie: Movie) => void;
  isFavorite: (id: number) => boolean;
  list: () => Movie[];
  clear: () => void;
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: {},
      add: (movie) => set((it) => ({ items: { ...it.items, [movie.id]: movie } })),
      remove: (id) => set((it) => {
        const copy = { ...it.items };
        delete copy[id];
        return { items: copy };
      }),
      toggle: (movie) => {
        const { isFavorite, add, remove } = get();
        if (isFavorite(movie.id)) {
          remove(movie.id);
        } else {
          add(movie);
        }
      },
      isFavorite: (id) => Boolean(get().items[id]),
      list: () => Object.values(get().items),
      clear: () => set({ items: {} }),
    }),
    { name: "favorites" }
  )
);
