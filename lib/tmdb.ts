export const TMDB_BASE_URL = "https://api.themoviedb.org/3/";

export function getTmdbApiKey() {
  const key = process.env.TMDB_API_KEY;
  if (!key) {
    throw new Error("TMDB_API_KEY is not set in environment.");
  }
  return key;
}

export async function tmdbFetch<T>(
  path: string,
  params: Record<string, string | number | boolean | null | undefined> = {},
  revalidate?: number
): Promise<T> {
  const apiKey = getTmdbApiKey();
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  const url = new URL(cleanPath, TMDB_BASE_URL);
  Object.entries({ ...params, api_key: apiKey }).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  });

  const res = await fetch(url.toString(), {
    next: revalidate ? { revalidate } : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`TMDB request failed: ${res.status} ${res.statusText} - ${text} - url: ${url.toString()}`);
  }
  return res.json();
}
