import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import CategoryIcon from './CategoryIcon';
import { formatCurrency, formatDate } from '../../utils/format';

// One row in a transaction list. Edit/delete buttons only render when handlers are passed.
const TransactionItem = ({ transaction, index = 0, onEdit, onDelete }) => {
  const { title, amount, type, category, date, note } = transaction;
  const isIncome = type === 'income';

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ delay: index * 0.04 }} // stagger rows so the list fades in one by one
      className="group flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-slate-50 sm:px-3 dark:hover:bg-slate-800/50"
    >
      <CategoryIcon category={category} />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
          {category} · {formatDate(date)}
          {note && <span className="hidden sm:inline"> · {note}</span>}
        </p>
      </div>

      <p
        className={`shrink-0 text-sm font-semibold tabular-nums ${
          isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
        }`}
      >
        {isIncome ? '+' : '−'}
        {formatCurrency(amount)}
      </p>

      {(onEdit || onDelete) && (
        <div className="flex shrink-0 gap-1 sm:opacity-0 sm:transition sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(transaction)}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-500/10"
              aria-label={`Edit ${title}`}
            >
              <FiEdit2 className="h-4 w-4" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(transaction)}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
              aria-label={`Delete ${title}`}
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </motion.li>
  );
};

export default TransactionItem;
