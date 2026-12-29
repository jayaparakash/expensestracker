import { FiSearch, FiX } from 'react-icons/fi';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { CATEGORY_NAMES } from '../../utils/categories';

const TYPE_OPTIONS = [
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'amount-high', label: 'Amount: high to low' },
  { value: 'amount-low', label: 'Amount: low to high' },
];

// Controlled filter bar - the parent owns the `filters` state
const TransactionFilters = ({ filters, onChange, onReset }) => {
  const update = (e) => onChange({ ...filters, [e.target.name]: e.target.value });
  const hasFilters = filters.search || filters.type || filters.category || filters.startDate || filters.endDate;

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          id="search"
          name="search"
          type="search"
          icon={FiSearch}
          placeholder="Search by title…"
          aria-label="Search transactions"
          value={filters.search}
          onChange={update}
          className="sm:col-span-2 lg:col-span-1"
        />
        <Select id="type" name="type" aria-label="Filter by type" placeholder="All types" options={TYPE_OPTIONS} value={filters.type} onChange={update} />
        <Select id="category-filter" name="category" aria-label="Filter by category" placeholder="All categories" options={CATEGORY_NAMES} value={filters.category} onChange={update} />
        <Select id="sort" name="sort" aria-label="Sort transactions" options={SORT_OPTIONS} value={filters.sort} onChange={update} />
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <Input id="startDate" name="startDate" type="date" label="From" value={filters.startDate} onChange={update} max={filters.endDate || undefined} className="w-full sm:w-44" />
        <Input id="endDate" name="endDate" type="date" label="To" value={filters.endDate} onChange={update} min={filters.startDate || undefined} className="w-full sm:w-44" />
        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <FiX className="h-4 w-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionFilters;
