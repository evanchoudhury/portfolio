import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-tl from-zinc-900/0 via-zinc-900 to-zinc-900/0 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-zinc-100 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-zinc-300 mb-4">Page Not Found</h2>
        <p className="text-zinc-400 mb-6">
          The page you're looking for doesn't exist.
        </p>
        <Link 
          href="/"
          className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors inline-block"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
