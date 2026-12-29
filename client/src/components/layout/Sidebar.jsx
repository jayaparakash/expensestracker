import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLogOut } from 'react-icons/fi';
import { NAV_ITEMS } from './navItems';
import Logo from './Logo';
import { useAuth } from '../../context/AuthContext';

// Desktop-only sidebar (hidden below the md breakpoint, where BottomNav takes over)
const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200/70 bg-white px-4 py-6 md:flex dark:border-slate-800 dark:bg-slate-900">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-10 flex-1 space-y-1" aria-label="Main">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* layoutId makes the highlight slide smoothly between links */}
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-indigo-50 dark:bg-indigo-500/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                <Icon className="relative h-5 w-5" aria-hidden="true" />
                <span className="relative">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={logout}
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
      >
        <FiLogOut className="h-5 w-5" aria-hidden="true" />
        Log out
      </button>
    </aside>
  );
};

export default Sidebar;
