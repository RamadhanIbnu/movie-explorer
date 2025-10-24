"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchBar from "./SearchBar";
import { Suspense } from "react";

export default function NavBar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/60 bg-white/70 backdrop-blur supports-backdrop-filter:bg-white/60 dark:border-zinc-800/60 dark:bg-black/50">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold tracking-tight">🎬 Movie Explorer</span>
        </Link>
        <nav className="hidden items-center gap-2 sm:flex">
          <Link
            href="/"
            className={`rounded-full px-3 py-1.5 text-sm ${isActive("/") ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black" : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
          >
            Home
          </Link>
          <Link
            href="/favorites"
            className={`rounded-full px-3 py-1.5 text-sm ${isActive("/favorites") ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black" : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
          >
            Favorites
          </Link>
        </nav>
        <div className="ml-auto flex-1 sm:flex-none">
          <Suspense fallback={null}>
            <SearchBar />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
