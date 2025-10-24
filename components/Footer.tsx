export default function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-200/60 bg-white/50 py-6 text-sm text-zinc-600 dark:border-zinc-800/60 dark:bg-black/50 dark:text-zinc-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="text-center sm:text-left">
            <div className="font-medium">Movie Explorer</div>
            <div className="mt-1">Quickly browse and favorite movies from TMDB.</div>
          </div>
          <div className="text-center sm:text-right">
            <div>
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-800 hover:underline dark:text-zinc-200"
              >
                Data provided by TMDB
              </a>
            </div>
            <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">This product uses the TMDb API but is not endorsed or certified by TMDb.</div>
          </div>
        </div>
        <div className="mt-4 text-center text-xs text-zinc-500">© {new Date().getFullYear()} Movie Explorer. All rights reserved.</div>
      </div>
    </footer>
  );
}
