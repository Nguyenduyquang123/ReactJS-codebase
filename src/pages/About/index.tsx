import { useTranslation } from 'react-i18next';
import { PageTransition } from '@/components/animations/PageTransition';

export default function About() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          {t('nav.about')}
        </h1>
        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
          <p className="text-lg">
            This is an enterprise-level React boilerplate designed for scalability and maintainability.
          </p>
          <ul className="mt-4 space-y-2 list-disc list-inside">
            <li>Clean architecture with feature-based folder structure</li>
            <li>Fully responsive mobile-first UI</li>
            <li>Built-in dark mode and i18n support</li>
            <li>Smooth page transitions using Framer Motion</li>
          </ul>
        </div>
      </div>
    </PageTransition>
  );
}
