import { useTranslation } from 'react-i18next';
import { PageTransition } from '@/components/animations/PageTransition';

export default function Home() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 dark:border-gray-800">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
            {t('home.title')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            {t('home.description')}
          </p>
          
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
              Get Started
            </button>
            <button className="px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium rounded-lg transition-colors">
              Documentation
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Vite & React 19', desc: 'Lightning fast HMR and modern features.' },
            { title: 'Tailwind V4', desc: 'Utility-first CSS framework for rapid UI development.' },
            { title: 'Zustand & React Query', desc: 'Robust global and server state management.' }
          ].map((feature, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
