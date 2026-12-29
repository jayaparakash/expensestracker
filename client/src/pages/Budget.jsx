import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiTarget } from 'react-icons/fi';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import { useAuth } from '../context/AuthContext';
import { transactionAPI, userAPI, getErrorMessage } from '../services/api';
import { warnIfOverBudget } from '../utils/budget';
import { CURRENCY } from '../utils/format';

const Budget = () => {
  const { user, setUser } = useAuth();
  const [spent, setSpent] = useState(0);
  const [amount, setAmount] = useState(user?.monthlyBudget ? String(user.monthlyBudget) : '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const budget = user?.monthlyBudget || 0;

  // We need this month's spending to draw the progress bar
  useEffect(() => {
    const load = async () => {
      try {
        const summary = await transactionAPI.summary();
        setSpent(summary.currentMonthExpense);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value = Number(amount);
    if (amount === '' || Number.isNaN(value) || value < 0) return setError('Enter a valid amount (0 or more)');

    setSaving(true);
    try {
      const data = await userAPI.updateBudget(value);
      setUser(data.user); // update the global user so the dashboard sees the new budget
      toast.success(value === 0 ? 'Budget removed' : 'Budget saved');
      warnIfOverBudget(spent, value, { force: true });
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const monthName = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Budget</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Set a monthly spending limit and track it in real time.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <h3 className="mb-1 text-base font-semibold">{monthName}</h3>
          <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">Expenses recorded this month</p>
          {loading ? (
            <Skeleton className="h-28" />
          ) : budget > 0 ? (
            <BudgetProgress spent={spent} budget={budget} />
          ) : (
            <div className="flex items-center gap-3 rounded-xl bg-indigo-50 p-4 text-sm text-indigo-800 dark:bg-indigo-500/10 dark:text-indigo-200">
              <FiTarget className="h-5 w-5 shrink-0" aria-hidden="true" />
              No budget set yet. Add one to see how much of it you&apos;ve used.
            </div>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-4 text-base font-semibold">{budget > 0 ? 'Update budget' : 'Set a budget'}</h3>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              id="monthlyBudget"
              type="number"
              min="0"
              step="100"
              inputMode="decimal"
              label={`Monthly budget (${CURRENCY})`}
              placeholder="e.g. 25000"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError('');
              }}
              error={error}
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The bar turns orange at 80% and red when you go over. Set 0 to remove the budget.
            </p>
            <Button type="submit" loading={saving} className="w-full">
              Save budget
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Budget;
