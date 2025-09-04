export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 mb-4"></div>
        <p className="text-zinc-600">Loading project...</p>
      </div>
    </div>
  );
}
