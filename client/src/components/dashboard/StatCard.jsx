import Card from '../ui/Card';
import useCountUp from '../../hooks/useCountUp';
import { formatCurrency } from '../../utils/format';

const TONES = {
  primary: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
  income: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  expense: 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400',
};

const StatCard = ({ title, value, icon: Icon, tone = 'primary', hint }) => {
  const animated = useCountUp(value);

  return (
    <Card hover>
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 truncate text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
            {formatCurrency(animated, { maximumFractionDigits: 0 })}
          </p>
          {/* Screen readers get the final value, not every animation frame */}
          <span className="sr-only">{formatCurrency(value)}</span>
          {hint && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${TONES[tone]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
