"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import { Suspense, useEffect, useState } from "react";

export default function NavBar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOpen(false), 0);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/60 bg-white/70 backdrop-blur supports-backdrop-filter:bg-white/60 dark:border-zinc-800/60 dark:bg-black/50">
      <div className="mx-auto flex flex-wrap max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg dark:text-amber-50 font-semibold tracking-tight">🎬 Movie Explorer</span>
        </Link>
        
        <nav className="hidden sm:flex items-center gap-2">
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

        <div className="ml-auto flex items-center gap-3 sm:flex-none">
          <Suspense fallback={null}>
            <SearchBar />
          </Suspense>

         
          <ThemeToggle />

          
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white p-1 text-zinc-700 hover:bg-zinc-50 sm:hidden dark:border-zinc-800 dark:bg-black/50 dark:text-zinc-200"
          >
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`w-full overflow-hidden transition-[max-height] duration-200 sm:hidden ${open ? "max-h-60" : "max-h-0"}`}>
          <nav className="flex w-full flex-col gap-2 py-2">
            <Link
              href="/"
              className={`block rounded-full px-3 py-2 text-sm ${isActive("/") ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black" : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
            >
              Home
            </Link>
            <Link
              href="/favorites"
              className={`block rounded-full px-3 py-2 text-sm ${isActive("/favorites") ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black" : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
            >
              Favorites
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
