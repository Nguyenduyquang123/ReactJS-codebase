import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiHome, FiInfo, FiGrid } from 'react-icons/fi';
import { cn } from '@/utils/cn';

export const Sidebar = () => {
  const { t } = useTranslation();

  const navItems = [
    { to: '/', label: t('nav.home'), icon: FiHome },
    { to: '/dashboard', label: t('nav.dashboard'), icon: FiGrid },
    { to: '/about', label: t('nav.about'), icon: FiInfo },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 hidden md:block">
      <nav className="p-4 space-y-2 sticky top-16">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium text-sm',
                isActive
                  ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
