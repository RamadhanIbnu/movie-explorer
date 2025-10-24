import { NextResponse } from "next/server";
import { tmdbFetch } from "@/lib/tmdb";
import type { PaginatedResponse, Movie } from "@/types/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") || 1);

  try {
    // Trending movies of the week for a nice default feed
    const data = await tmdbFetch<PaginatedResponse<Movie>>("/trending/movie/week", { page, language: "en-US" });
    return NextResponse.json(data, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
