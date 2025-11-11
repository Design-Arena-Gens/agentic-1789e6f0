import type { Expense } from "@/data/expense-data";
import { formatCurrency, generateChartData } from "@/lib/expense-utils";

interface ExpenseTrendChartProps {
  expenses: Expense[];
}

export function ExpenseTrendChart({ expenses }: ExpenseTrendChartProps) {
  const chartData = generateChartData(expenses);
  const maxValue = Math.max(1, ...chartData.map((item) => item.total));

  return (
    <section className="rounded-2xl border border-white/5 bg-card/70 p-6 shadow-lg shadow-black/30 backdrop-blur">
      <header className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Spending Trend</h2>
          <p className="text-sm text-white/60">Track how your spending evolves month to month.</p>
        </div>
        <span className="text-sm text-accent">{formatCurrency(maxValue)} max</span>
      </header>

      <div className="mt-8 grid grid-cols-3 gap-6 text-sm">
        {chartData.map((item) => (
          <div key={item.month} className="flex flex-col items-center gap-3">
            <div className="flex h-40 w-16 items-end justify-center rounded-xl bg-white/5 p-2">
              <div
                className="w-full rounded-lg bg-gradient-to-t from-accentMuted to-accent transition-all duration-500"
                style={{ height: `${Math.max((item.total / maxValue) * 100, 1)}%` }}
              ></div>
            </div>
            <div className="text-xs uppercase tracking-widest text-white/50">{item.month}</div>
            <div className="font-medium text-white/80">{formatCurrency(item.total)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
