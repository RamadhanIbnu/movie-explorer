"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const qParam = searchParams.get("q") || "";
  const [q, setQ] = useState(qParam);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setQ(qParam);
  }, [qParam]);

  const createQueryString = useMemo(
    () =>
      (name: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) params.set(name, value);
        else params.delete(name);
        params.delete("page");
        return params.toString();
      },
    [searchParams]
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const qs = createQueryString("q", q.trim());
    setLoading(true);
    router.push(`/search${qs ? `?${qs}` : ""}`);
    setTimeout(() => setLoading(false), 900);
  }

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-xl">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search movies..."
        className="w-full rounded-full border border-zinc-300 bg-white/80 px-4 py-2 pr-10 text-sm shadow-sm outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-100 dark:focus:border-zinc-600 dark:focus:ring-zinc-800"
      />
      <button
        type="submit"
        aria-label="Search"
        disabled={loading}
        className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full p-1.5 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        {loading ? (
          <svg className="h-4 w-4 animate-spin text-zinc-600 dark:text-zinc-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 4.216 12.056l3.739 3.739a.75.75 0 1 0 1.06-1.06l-3.739-3.74A6.75 6.75 0 0 0 10.5 3.75ZM5.25 10.5a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z" clipRule="evenodd" />
          </svg>
        )}
      </button>
    </form>
  );
}
