import { NextResponse } from "next/server";
import { tmdbFetch } from "@/lib/tmdb";
import type { PaginatedResponse, Movie } from "@/types/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") || 1);
  const q = searchParams.get("q") || "";
  if (!q.trim()) {
    return NextResponse.json({ page: 1, results: [], total_pages: 0, total_results: 0 } as PaginatedResponse<Movie>, { status: 200 });
  }

  try {
    const data = await tmdbFetch<PaginatedResponse<Movie>>("/search/movie", { query: q, page, include_adult: false, language: "en-US" }, 60);
    return NextResponse.json(data, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
