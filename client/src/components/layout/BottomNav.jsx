import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from './navItems';

// Mobile-only bottom tab bar
const BottomNav = () => (
  <nav
    aria-label="Main"
    className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg md:hidden dark:border-slate-800 dark:bg-slate-900/90"
  >
    <div className="grid grid-cols-3">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-2.5 text-xs font-medium transition ${
              isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
            }`
          }
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </div>
  </nav>
);

export default BottomNav;
