import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../ui/Card';
import ChartTooltip from './ChartTooltip';
import { TYPE_COLORS } from '../../utils/categories';
import { useTheme } from '../../context/ThemeContext';
import { formatCompact, formatCurrency } from '../../utils/format';

// Grouped bar chart: income vs expense for the last 6 months
const MonthlyChart = ({ data }) => {
  const { isDark } = useTheme();
  const colors = TYPE_COLORS[isDark ? 'dark' : 'light'];
  const axisColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Income vs expense</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Last 6 months</p>
        </div>
        {/* Legend */}
        <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-300">
          {['income', 'expense'].map((key) => (
            <span key={key} className="flex items-center gap-1.5 capitalize">
              <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: colors[key] }} aria-hidden="true" />
              {key}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={2} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke={gridColor} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: axisColor, fontSize: 12 }} />
            <YAxis
              tickFormatter={formatCompact}
              tickLine={false}
              axisLine={false}
              width={64}
              tick={{ fill: axisColor, fontSize: 12 }}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: isDark ? '#1e293b' : '#f1f5f9', radius: 6 }} />
            <Bar dataKey="income" name="income" fill={colors.income} radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="expense" name="expense" fill={colors.expense} radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Same data as a table for screen readers */}
      <table className="sr-only">
        <caption>Income and expense per month, last 6 months</caption>
        <thead>
          <tr>
            <th>Month</th>
            <th>Income</th>
            <th>Expense</th>
          </tr>
        </thead>
        <tbody>
          {data.map((m) => (
            <tr key={m.key}>
              <td>{m.month}</td>
              <td>{formatCurrency(m.income)}</td>
              <td>{formatCurrency(m.expense)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};

export default MonthlyChart;
