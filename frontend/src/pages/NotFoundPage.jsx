import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
      <h1 className="text-6xl font-extrabold text-blue-600">404</h1>
      <h2 className="text-2xl font-bold text-slate-900">Page Not Found</h2>
      <p className="text-sm text-slate-500 max-w-md">
        The page you are looking for might have been moved or doesn&apos;t exist.
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </div>
  );
}
