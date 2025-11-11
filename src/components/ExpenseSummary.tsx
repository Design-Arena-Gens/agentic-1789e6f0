import type { Expense } from "@/data/expense-data";
import { formatCurrency, getCategoryTotals, projectNextMonth } from "@/lib/expense-utils";
import { BanknotesIcon, CalculatorIcon, SparklesIcon } from "@heroicons/react/24/outline";

interface ExpenseSummaryProps {
  expenses: Expense[];
}

const summaryCards = [
  {
    title: "Total Spent",
    icon: BanknotesIcon
  },
  {
    title: "Average per Expense",
    icon: CalculatorIcon
  },
  {
    title: "Next Month Projection",
    icon: SparklesIcon
  }
];

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const average = expenses.length ? total / expenses.length : 0;
  const projection = projectNextMonth(expenses);
  const categoryTotals = getCategoryTotals(expenses);
  const topCategories = Array.from(categoryTotals.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const values = [total, average, projection];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {summaryCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <article
            key={card.title}
            className="rounded-2xl border border-white/5 bg-card/60 p-5 shadow-lg shadow-black/30 backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm uppercase tracking-widest text-white/60">{card.title}</h3>
                <p className="mt-3 text-3xl font-semibold text-white">{formatCurrency(values[index])}</p>
              </div>
              <span className="rounded-full bg-accent/20 p-3 text-accent">
                <Icon className="h-6 w-6" />
              </span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {topCategories.map(([category, amount]) => (
                <li key={category} className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent"></span>
                  <span className="flex-1">{category}</span>
                  <span>{formatCurrency(amount)}</span>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}
