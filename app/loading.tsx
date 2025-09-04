export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-tl from-zinc-900/0 via-zinc-900 to-zinc-900/0 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-100 mb-4"></div>
        <p className="text-zinc-400">Loading...</p>
      </div>
    </div>
  );
}
