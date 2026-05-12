import { useTranslation } from 'react-i18next';
import { PageTransition } from '@/components/animations/PageTransition';
import { useQuery } from '@tanstack/react-query';
import api from '@/api/axios';

// Example fetching
const fetchUsers = async () => {
  const { data } = await api.get('/users?_limit=3');
  return data;
};

export default function Dashboard() {
  const { t } = useTranslation();
  
  const { data: users, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  return (
    <PageTransition>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('nav.dashboard')}
        </h1>
        
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
            Recent Users (API Example)
          </h2>
          
          {isLoading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
              ))}
            </div>
          ) : error ? (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
              {t('common.error')}
            </div>
          ) : (
            <div className="space-y-4">
              {users?.map((user: any) => (
                <div key={user.id} className="p-4 rounded-lg border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-medium rounded-full">
                    Active
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
