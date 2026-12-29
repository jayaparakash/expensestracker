import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowRight, FiCreditCard, FiPlus, FiTrendingDown, FiTrendingUp } from 'react-icons/fi';
import StatCard from '../components/dashboard/StatCard';
import CategoryChart from '../components/dashboard/CategoryChart';
import MonthlyChart from '../components/dashboard/MonthlyChart';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import TransactionItem from '../components/transactions/TransactionItem';
import TransactionFormModal from '../components/transactions/TransactionFormModal';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Skeleton, { ListSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { useAuth } from '../context/AuthContext';
import { transactionAPI, getErrorMessage } from '../services/api';
import { warnIfOverBudget } from '../utils/budget';

const Dashboard = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Load the summary and the 5 latest transactions in parallel
  const loadData = useCallback(async () => {
    try {
      const [summaryData, recentData] = await Promise.all([
        transactionAPI.summary(),
        transactionAPI.getAll({ limit: 5, sort: 'newest' }),
      ]);
      setSummary(summaryData);
      setRecent(recentData.transactions);
      return summaryData;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData().then((data) => data && warnIfOverBudget(data.currentMonthExpense, data.monthlyBudget));
  }, [loadData]);

  // After adding a transaction: refresh, and warn right away if an expense pushed us over budget
  const handleSaved = async (saved) => {
    const data = await loadData();
    if (data) warnIfOverBudget(data.currentMonthExpense, data.monthlyBudget, { force: saved.type === 'expense' });
  };

  const firstName = user?.name?.split(' ')[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Hi, {firstName} 👋</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Here&apos;s your financial overview.</p>
        </div>
        <Button icon={FiPlus} onClick={() => setIsFormOpen(true)}>
          Add transaction
        </Button>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-[118px] rounded-2xl" />)
        ) : (
          <>
            <StatCard title="Total balance" value={summary?.balance || 0} icon={FiCreditCard} tone="primary" />
            <StatCard title="Total income" value={summary?.totalIncome || 0} icon={FiTrendingUp} tone="income" />
            <StatCard title="Total expense" value={summary?.totalExpense || 0} icon={FiTrendingDown} tone="expense" />
          </>
        )}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        {loading ? (
          <>
            <Skeleton className="h-[380px] rounded-2xl lg:col-span-2" />
            <Skeleton className="h-[380px] rounded-2xl" />
          </>
        ) : (
          <>
            <div className="lg:col-span-2">
              <MonthlyChart data={summary?.monthly || []} />
            </div>
            <CategoryChart data={summary?.byCategory || []} />
          </>
        )}
      </div>

      {/* Recent transactions + budget */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-base font-semibold">Recent transactions</h2>
            <Link to="/transactions" className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              View all <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {loading ? (
            <ListSkeleton rows={5} />
          ) : recent.length === 0 ? (
            <EmptyState
              title="No transactions yet"
              message="Add your first income or expense to get started."
              action={<Button icon={FiPlus} onClick={() => setIsFormOpen(true)}>Add transaction</Button>}
            />
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {recent.map((t, i) => (
                <TransactionItem key={t._id} transaction={t} index={i} />
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold">Monthly budget</h2>
            <Link to="/budget" className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              {summary?.monthlyBudget ? 'Edit' : 'Set budget'}
            </Link>
          </div>
          {loading ? (
            <Skeleton className="h-28" />
          ) : summary?.monthlyBudget > 0 ? (
            <BudgetProgress spent={summary.currentMonthExpense} budget={summary.monthlyBudget} />
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You haven&apos;t set a monthly budget yet.{' '}
              <Link to="/budget" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
                Set one now
              </Link>{' '}
              to get alerts before you overspend.
            </p>
          )}
        </Card>
      </div>

      <TransactionFormModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} onSaved={handleSaved} />
    </div>
  );
};

export default Dashboard;
