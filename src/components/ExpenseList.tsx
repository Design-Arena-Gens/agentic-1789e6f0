import type { Expense } from "@/data/expense-data";
import { formatCurrency } from "@/lib/expense-utils";
import { CalendarIcon } from "@heroicons/react/24/outline";
import { format } from "date-fns";

interface ExpenseListProps {
  expenses: Expense[];
  onRemove: (id: string) => void;
}

export function ExpenseList({ expenses, onRemove }: ExpenseListProps) {
  return (
    <section className="rounded-2xl border border-white/5 bg-card/60 shadow-lg shadow-black/30 backdrop-blur">
      <header className="flex items-center justify-between px-6 py-5">
        <div>
          <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
          <p className="text-sm text-white/60">Your latest spending at a glance.</p>
        </div>
        <span className="text-xs uppercase tracking-widest text-white/40">
          {expenses.length} {expenses.length === 1 ? "entry" : "entries"}
        </span>
      </header>

      <ul className="divide-y divide-white/5">
        {expenses.map((expense) => (
          <li
            key={expense.id}
            className="group flex items-center justify-between gap-6 px-6 py-4 transition hover:bg-white/3"
          >
            <div className="flex flex-1 items-center gap-4">
              <div className="rounded-lg border border-accent/30 bg-accent/10 p-2 text-accent">
                <CalendarIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{expense.name}</p>
                <p className="text-xs uppercase tracking-widest text-white/50">{expense.category}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-medium text-white/70">
                {format(new Date(expense.date), "MMM d, yyyy")}
              </p>
              {expense.notes ? (
                <p className="text-xs text-white/40">{expense.notes}</p>
              ) : null}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-lg font-semibold text-white">{formatCurrency(expense.amount)}</span>
              <button
                type="button"
                className="rounded-full border border-white/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-white/60 opacity-0 transition group-hover:opacity-100 hover:bg-red-500/10 hover:text-red-300"
                onClick={() => onRemove(expense.id)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
        {expenses.length === 0 ? (
          <li className="px-6 py-12 text-center text-sm text-white/50">No expenses recorded yet.</li>
        ) : null}
      </ul>
    </section>
  );
}
