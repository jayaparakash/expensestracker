import { formatCurrency } from '../../utils/format';

// Custom Recharts tooltip so it matches the app's card style in light and dark mode
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-slate-700 dark:bg-slate-800">
      {label && <p className="mb-1 font-medium">{label}</p>}
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.payload?.fill || entry.color }}
            aria-hidden="true"
          />
          <span className="capitalize text-slate-500 dark:text-slate-400">{entry.name}</span>
          <span className="ml-auto pl-3 font-semibold tabular-nums">{formatCurrency(entry.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default ChartTooltip;
