import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import { FiDownload, FiPlus } from 'react-icons/fi';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { ListSkeleton } from '../components/ui/Skeleton';
import TransactionItem from '../components/transactions/TransactionItem';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionFormModal from '../components/transactions/TransactionFormModal';
import Pagination from '../components/transactions/Pagination';
import useDebounce from '../hooks/useDebounce';
import { transactionAPI, getErrorMessage } from '../services/api';
import { exportTransactionsToCsv } from '../utils/exportCsv';
import { warnIfOverBudget } from '../utils/budget';

const LIMIT = 10;
const DEFAULT_FILTERS = { search: '', type: '', category: '', startDate: '', endDate: '', sort: 'newest' };

// Drop empty values so the URL stays clean: ?type=expense instead of ?search=&type=expense...
const cleanParams = (params) => Object.fromEntries(Object.entries(params).filter(([, v]) => v !== ''));

const Transactions = () => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ transactions: [], pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  // Modal state: which transaction is being edited / deleted
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Only the search text is debounced; dropdowns apply instantly
  const debouncedSearch = useDebounce(filters.search);
  const { type, category, startDate, endDate, sort } = filters;
  const queryFilters = { search: debouncedSearch, type, category, startDate, endDate, sort };

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = { search: debouncedSearch, type, category, startDate, endDate, sort, page, limit: LIMIT };
      setData(await transactionAPI.getAll(cleanParams(params)));
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, type, category, startDate, endDate, sort, page]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Changing any filter should jump back to page 1
  const handleFilterChange = (next) => {
    setFilters(next);
    setPage(1);
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (transaction) => {
    setEditing(transaction);
    setFormOpen(true);
  };

  const handleSaved = async (saved) => {
    fetchTransactions();
    if (saved.type === 'expense') {
      try {
        const summary = await transactionAPI.summary();
        warnIfOverBudget(summary.currentMonthExpense, summary.monthlyBudget, { force: true });
      } catch {
        /* budget check is a nice-to-have; ignore failures */
      }
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await transactionAPI.remove(deleting._id);
      toast.success('Transaction deleted');
      setDeleting(null);
      // If we deleted the last item on this page, step back one page
      if (data.transactions.length === 1 && page > 1) setPage(page - 1);
      else fetchTransactions();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setDeleteLoading(false);
    }
  };

  // Export every transaction matching the current filters (not just this page)
  const handleExport = async () => {
    setExporting(true);
    try {
      const result = await transactionAPI.getAll(cleanParams({ ...queryFilters, page: 1, limit: 1000 }));
      if (!result.transactions.length) return toast.error('Nothing to export');
      exportTransactionsToCsv(result.transactions, `transactions-${new Date().toISOString().slice(0, 10)}.csv`);
      toast.success(`Exported ${result.transactions.length} transactions`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setExporting(false);
    }
  };

  const hasFilters = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Transactions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Search, filter and manage all your records.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={FiDownload} onClick={handleExport} loading={exporting}>
            Export CSV
          </Button>
          <Button icon={FiPlus} onClick={openAdd}>
            Add
          </Button>
        </div>
      </div>

      <Card>
        <TransactionFilters filters={filters} onChange={handleFilterChange} onReset={() => handleFilterChange(DEFAULT_FILTERS)} />
      </Card>

      <Card className="space-y-4">
        {loading ? (
          <ListSkeleton rows={6} />
        ) : data.transactions.length === 0 ? (
          <EmptyState
            title={hasFilters ? 'No matching transactions' : 'No transactions yet'}
            message={hasFilters ? 'Try changing or clearing your filters.' : 'Add your first transaction to start tracking.'}
            action={
              hasFilters ? (
                <Button variant="secondary" onClick={() => handleFilterChange(DEFAULT_FILTERS)}>Clear filters</Button>
              ) : (
                <Button icon={FiPlus} onClick={openAdd}>Add transaction</Button>
              )
            }
          />
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            <AnimatePresence initial={false}>
              {data.transactions.map((t, i) => (
                <TransactionItem key={t._id} transaction={t} index={i} onEdit={openEdit} onDelete={setDeleting} />
              ))}
            </AnimatePresence>
          </ul>
        )}

        {!loading && (
          <Pagination page={page} pages={data.pages} total={data.total} limit={LIMIT} onPageChange={setPage} />
        )}
      </Card>

      <TransactionFormModal isOpen={formOpen} onClose={() => setFormOpen(false)} transaction={editing} onSaved={handleSaved} />

      <ConfirmDialog
        isOpen={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete transaction?"
        message={deleting ? `"${deleting.title}" will be permanently deleted. This can't be undone.` : ''}
      />
    </div>
  );
};

export default Transactions;
