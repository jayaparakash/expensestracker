import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
    <p className="text-6xl font-bold text-indigo-600 dark:text-indigo-400">404</p>
    <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
    <p className="mt-2 text-slate-500 dark:text-slate-400">The page you&apos;re looking for doesn&apos;t exist.</p>
    <Link
      to="/"
      className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
    >
      Back to dashboard
    </Link>
  </div>
);

export default NotFound;
