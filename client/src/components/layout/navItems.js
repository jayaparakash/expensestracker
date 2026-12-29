import { FiGrid, FiList, FiTarget } from 'react-icons/fi';

// Single source of truth for navigation (used by Sidebar, BottomNav and Navbar title)
export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: FiGrid },
  { to: '/transactions', label: 'Transactions', icon: FiList },
  { to: '/budget', label: 'Budget', icon: FiTarget },
];
