import type { Expense, ExpenseCategory } from "@/data/expense-data";
import { useState } from "react";
import { v4 as uuid } from "uuid";

const categories: ExpenseCategory[] = [
  "Housing",
  "Food",
  "Transport",
  "Utilities",
  "Health",
  "Leisure",
  "Other"
];

interface AddExpenseFormProps {
  onAdd: (expense: Expense) => void;
}

export function AddExpenseForm({ onAdd }: AddExpenseFormProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("Food");
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !amount) return;

    onAdd({
      id: uuid(),
      name,
      amount: Number(amount),
      category,
      date,
      notes: notes.trim() ? notes.trim() : undefined
    });

    setName("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
    setNotes("");
  }

  return (
    <section className="rounded-2xl border border-white/5 bg-card/70 p-6 shadow-lg shadow-black/30 backdrop-blur">
      <h2 className="text-xl font-semibold text-white">Log New Expense</h2>
      <p className="text-sm text-white/60">Capture spending quickly to keep your tracking accurate.</p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="uppercase tracking-widest text-white/50">Name</span>
          <input
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            placeholder="Expense name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        <label className="grid gap-2 text-sm">
          <span className="uppercase tracking-widest text-white/50">Amount</span>
          <input
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            type="number"
            min={0}
            step={0.01}
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </label>

        <label className="grid gap-2 text-sm">
          <span className="uppercase tracking-widest text-white/50">Category</span>
          <select
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            value={category}
            onChange={(event) => setCategory(event.target.value as ExpenseCategory)}
          >
            {categories.map((option) => (
              <option key={option} value={option} className="text-slate-900">
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm">
          <span className="uppercase tracking-widest text-white/50">Date</span>
          <input
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </label>

        <label className="md:col-span-2 grid gap-2 text-sm">
          <span className="uppercase tracking-widest text-white/50">Notes</span>
          <textarea
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            rows={3}
            placeholder="Optional details"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          ></textarea>
        </label>

        <div className="md:col-span-2 flex items-center justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-accentMuted hover:text-white"
          >
            Add Expense
          </button>
        </div>
      </form>
    </section>
  );
}
