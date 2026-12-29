import { motion } from 'framer-motion';
import { FiAlertOctagon, FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';
import { getBudgetStatus } from '../../utils/budget';
import { formatCurrency } from '../../utils/format';

// Bar color + label + icon for each level (status is never shown by color alone)
const LEVELS = {
  ok: { bar: 'bg-indigo-500', text: 'text-slate-600 dark:text-slate-300', icon: FiCheckCircle, label: 'On track' },
  warning: { bar: 'bg-orange-500', text: 'text-orange-600 dark:text-orange-400', icon: FiAlertTriangle, label: 'Nearing limit' },
  exceeded: { bar: 'bg-rose-500', text: 'text-rose-600 dark:text-rose-400', icon: FiAlertOctagon, label: 'Over budget' },
};

const BudgetProgress = ({ spent, budget }) => {
  const { percent, level } = getBudgetStatus(spent, budget);
  const style = LEVELS[level] || LEVELS.ok;
  const StatusIcon = style.icon;
  const remaining = budget - spent;

  return (
    <div>
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-2xl font-bold tabular-nums">{formatCurrency(spent)}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">of {formatCurrency(budget)} this month</p>
        </div>
        <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${style.text}`}>
          <StatusIcon className="h-4 w-4" aria-hidden="true" />
          {style.label}
        </span>
      </div>

      <div
        className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Monthly budget used"
      >
        <motion.div
          className={`h-full rounded-full ${style.bar}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percent, 100)}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      <div className="mt-2 flex justify-between text-sm text-slate-500 dark:text-slate-400">
        <span className="tabular-nums">{Math.round(percent)}% used</span>
        <span className="tabular-nums">
          {remaining >= 0 ? `${formatCurrency(remaining)} left` : `${formatCurrency(-remaining)} over`}
        </span>
      </div>
    </div>
  );
};

export default BudgetProgress;
