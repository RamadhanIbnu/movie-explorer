"use client";

import useSWRInfinite from "swr/infinite";
import { useEffect, useMemo, useRef } from "react";
import type { Movie, PaginatedResponse } from "@/types/tmdb";
import MovieCard from "./MovieCard";
import SkeletonCard from "./SkeletonCard";
import Spinner from "./Spinner";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function InfiniteMovieGrid({ q }: { q?: string | null }) {
  const isSearching = Boolean(q && q.trim());

  const getKey = (pageIndex: number, previousPageData: PaginatedResponse<Movie> | null) => {
    if (previousPageData && previousPageData.page >= previousPageData.total_pages) return null;
    const page = pageIndex + 1;
    const base = isSearching ? "/api/tmdb/search" : "/api/tmdb/discover";
    const params = new URLSearchParams();
    params.set("page", String(page));
    if (isSearching && q) params.set("q", q);
    return `${base}?${params.toString()}`;
  };

  const { data, size, setSize, isValidating } = useSWRInfinite<PaginatedResponse<Movie>>(getKey, fetcher, {
    revalidateFirstPage: false,
  });

  const movies = useMemo(() => (data ? data.flatMap((it) => it.results) : []), [data]);
  const totalPages = data?.[0]?.total_pages || 0;
  const currentPage = data?.[data.length - 1]?.page || 0;
  const hasMore = totalPages === 0 ? false : currentPage < totalPages;

  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      const first = entries[0];
      if (first.isIntersecting && hasMore && !isValidating) {
        setSize(size + 1);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, isValidating, setSize, size]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      {!isSearching && (
        <h2 className="mb-4 text-xl font-semibold dark:text-amber-50">Trending this week</h2>
      )}
      {isSearching && (
        <h2 className="mb-4 text-xl font-semibold dark:text-amber-50">Search results</h2>
      )}
      {movies.length === 0 && isValidating ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : movies.length === 0 && !isValidating ? (
        <p className="text-sm text-zinc-500">No movies found.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {movies.map((it, i) => (
              <MovieCard key={i} movie={it} />
            ))}
          </div>
          {isValidating && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <Spinner className="h-5 w-5 text-zinc-400" />
              <div className="flex max-w-3xl gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="w-36">
                    <SkeletonCard />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      <div ref={loadMoreRef} className="h-12" />
      {isValidating && <p className="mt-4 text-center text-sm text-zinc-500">Loading…</p>}
      {!hasMore && movies.length > 0 && (
        <p className="mt-4 text-center text-sm text-zinc-400">End of results</p>
      )}
    </div>
  );
}
