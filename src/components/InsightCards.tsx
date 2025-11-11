import type { Expense } from "@/data/expense-data";
import { formatCurrency, getCategoryTotals } from "@/lib/expense-utils";
import { BoltIcon, FireIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

interface InsightCardsProps {
  expenses: Expense[];
}

export function InsightCards({ expenses }: InsightCardsProps) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const categoryTotals = getCategoryTotals(expenses);
  const highestCategory = Array.from(categoryTotals.entries()).sort((a, b) => b[1] - a[1])[0];
  const discretionary = (categoryTotals.get("Leisure") ?? 0) + (categoryTotals.get("Other") ?? 0);
  const essentials = total - discretionary;
  const essentialsRatio = total ? Math.round((essentials / total) * 100) : 0;

  const cards = [
    {
      title: "Top Category",
      description: highestCategory ? `${highestCategory[0]} spending is leading this month.` : "Log expenses to see trends.",
      icon: FireIcon,
      value: highestCategory ? formatCurrency(highestCategory[1]) : "-",
      hint: highestCategory ? "Consider setting a soft cap for this category." : ""
    },
    {
      title: "Essentials vs Extras",
      description: "Track how much you dedicate to essentials compared to discretionary items.",
      icon: ShieldCheckIcon,
      value: `${essentialsRatio}% essentials`,
      hint: essentialsRatio > 70 ? "Solid balance. Keep prioritizing essentials." : "Review extra spending to stay on track."
    },
    {
      title: "Quick Win",
      description: "Target a small recurring cost and redirect it toward savings.",
      icon: BoltIcon,
      value: discretionary ? formatCurrency(discretionary / Math.max(expenses.length, 1)) : formatCurrency(0),
      hint: discretionary ? "Trim one leisure purchase each week to boost savings." : "Add discretionary expenses to analyze potential cuts."
    }
  ];

    return (
      <section className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="rounded-2xl border border-white/5 bg-card/50 p-5 shadow-lg shadow-black/30 backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-white/60">{card.title}</h3>
                  <p className="mt-3 text-2xl font-semibold text-white">{card.value}</p>
                </div>
                <span className="rounded-full bg-accent/15 p-3 text-accent">
                  <Icon className="h-6 w-6" />
                </span>
              </div>
              <p className="mt-4 text-sm text-white/70">{card.description}</p>
              {card.hint ? <p className="mt-3 text-xs uppercase tracking-widest text-white/40">{card.hint}</p> : null}
            </article>
          );
        })}
      </section>
    );
}
