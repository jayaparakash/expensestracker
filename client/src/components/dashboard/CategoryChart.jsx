import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import ChartTooltip from './ChartTooltip';
import { getCategory } from '../../utils/categories';
import { useTheme } from '../../context/ThemeContext';
import { formatCurrency } from '../../utils/format';

// Donut chart: where the money went, by category (expenses only)
const CategoryChart = ({ data }) => {
  const { isDark } = useTheme();
  const total = data.reduce((sum, d) => sum + d.total, 0);

  // Attach each category's fixed color (same color everywhere in the app)
  const chartData = data.map((d) => {
    const cat = getCategory(d.category);
    return { ...d, fill: isDark ? cat.darkColor : cat.color };
  });

  return (
    <Card className="flex flex-col">
      <h2 className="text-base font-semibold">Spending by category</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400">All-time expenses</p>

      {chartData.length === 0 ? (
        <EmptyState title="No expenses yet" message="Add an expense to see your spending breakdown." />
      ) : (
        <div className="mt-4 flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
          <div className="relative h-52 w-52 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="total"
                  nameKey="category"
                  innerRadius="64%"
                  outerRadius="100%"
                  // A 2px stroke in the card color creates a clean gap between slices
                  stroke={isDark ? '#0f172a' : '#ffffff'}
                  strokeWidth={2}
                  animationDuration={700}
                >
                  {chartData.map((d) => (
                    <Cell key={d.category} fill={d.fill} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Total in the middle of the donut */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-slate-500 dark:text-slate-400">Total</span>
              <span className="text-lg font-bold tabular-nums">{formatCurrency(total, { maximumFractionDigits: 0 })}</span>
            </div>
          </div>

          {/* Legend with values, so the chart never relies on color alone */}
          <ul className="w-full space-y-2.5">
            {chartData.map((d) => (
              <li key={d.category} className="flex items-center gap-2.5 text-sm">
                <span className="h-3 w-3 shrink-0 rounded-sm" style={{ backgroundColor: d.fill }} aria-hidden="true" />
                <span className="flex-1 text-slate-600 dark:text-slate-300">{d.category}</span>
                <span className="font-medium tabular-nums">{formatCurrency(d.total, { maximumFractionDigits: 0 })}</span>
                <span className="w-10 text-right text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  {Math.round((d.total / total) * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default CategoryChart;
