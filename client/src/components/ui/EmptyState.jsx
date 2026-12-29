import { motion } from 'framer-motion';

// Friendly "nothing here yet" message with a small inline illustration
const EmptyState = ({ title, message, action }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center px-4 py-10 text-center"
  >
    <svg viewBox="0 0 120 96" className="mb-4 h-24 w-28" aria-hidden="true">
      <rect x="18" y="22" width="84" height="60" rx="10" className="fill-indigo-100 dark:fill-indigo-500/15" />
      <rect x="30" y="12" width="60" height="44" rx="8" className="fill-white stroke-indigo-200 dark:fill-slate-800 dark:stroke-slate-700" strokeWidth="2" />
      <rect x="40" y="24" width="30" height="5" rx="2.5" className="fill-indigo-300 dark:fill-indigo-400/50" />
      <rect x="40" y="35" width="40" height="5" rx="2.5" className="fill-slate-200 dark:fill-slate-700" />
      <circle cx="88" cy="70" r="14" className="fill-indigo-500" />
      <path d="M88 63v14M81 70h14" stroke="white" strokeWidth="3" strokeLinecap="round" />
    </svg>
    <h3 className="text-base font-semibold">{title}</h3>
    {message && <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">{message}</p>}
    {action && <div className="mt-4">{action}</div>}
  </motion.div>
);

export default EmptyState;
