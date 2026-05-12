import { Link } from 'react-router-dom';
import { PageTransition } from '@/components/animations/PageTransition';

export default function NotFound() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <h1 className="text-9xl font-black text-gray-200 dark:text-gray-800">404</h1>
        <p className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Page not found
        </p>
        <p className="text-gray-500 dark:text-gray-400">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          Go back home
        </Link>
      </div>
    </PageTransition>
  );
}
