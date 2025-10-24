import InfiniteMovieGrid from "@/components/InfiniteMovieGrid";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return <InfiniteMovieGrid q={q ?? null} />;
}
