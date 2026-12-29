import toast from 'react-hot-toast';
import { formatCurrency } from './format';

// Returns how much of the budget is used and which "level" the progress bar should show
export const getBudgetStatus = (spent, budget) => {
  if (!budget || budget <= 0) return { percent: 0, level: 'none' };
  const percent = (spent / budget) * 100;
  if (percent > 100) return { percent, level: 'exceeded' };
  if (percent >= 80) return { percent, level: 'warning' };
  return { percent, level: 'ok' };
};

// Show the "over budget" toast at most once per session, unless forced
// (we force it right after the user saves an expense).
let hasWarned = false;

export const warnIfOverBudget = (spent, budget, { force = false } = {}) => {
  if (getBudgetStatus(spent, budget).level !== 'exceeded') return;
  if (hasWarned && !force) return;
  hasWarned = true;

  toast(`You're ${formatCurrency(spent - budget)} over your monthly budget`, {
    id: 'budget-warning', // same id = replace instead of stacking duplicates
    icon: '⚠️',
    duration: 5000,
  });
};
