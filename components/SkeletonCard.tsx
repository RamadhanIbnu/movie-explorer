"use client";

export default function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="h-0 w-full pb-[150%] bg-zinc-200 dark:bg-zinc-700" />
      <div className="mt-2 h-3 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
      <div className="mt-1 h-2 w-1/2 rounded bg-zinc-200 dark:bg-zinc-700" />
    </div>
  );
}
