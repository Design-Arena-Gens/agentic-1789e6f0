"use client";

import { useMemo, useState } from "react";
import { AddExpenseForm } from "@/components/AddExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseSummary } from "@/components/ExpenseSummary";
import { ExpenseTrendChart } from "@/components/ExpenseTrendChart";
import { FilterBar } from "@/components/FilterBar";
import { InsightCards } from "@/components/InsightCards";
import { defaultExpenses, type Expense, type ExpenseCategory } from "@/data/expense-data";

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>(defaultExpenses);
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | "All">("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((expense) => categoryFilter === "All" || expense.category === categoryFilter)
      .filter((expense) => {
        if (!searchTerm.trim()) return true;
        const lower = searchTerm.toLowerCase();
        return (
          expense.name.toLowerCase().includes(lower) ||
          expense.notes?.toLowerCase().includes(lower) ||
          expense.category.toLowerCase().includes(lower)
        );
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [expenses, categoryFilter, searchTerm]);

  const favoriteCategory = useMemo(() => {
    const counts = new Map<ExpenseCategory, number>();
    expenses.forEach((expense) => {
      counts.set(expense.category, (counts.get(expense.category) ?? 0) + 1);
    });
    const top = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0];
    return top ? top[0] : null;
  }, [expenses]);

  function handleAddExpense(expense: Expense) {
    setExpenses((previous) => [expense, ...previous]);
  }

  function handleRemoveExpense(id: string) {
    setExpenses((previous) => previous.filter((expense) => expense.id !== id));
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-foreground to-background px-5 pb-20 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="rounded-3xl border border-white/5 bg-card/60 p-8 shadow-xl shadow-black/40 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Personal Spending</p>
          <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Minimal Expense Dashboard</h1>
          <p className="mt-4 max-w-2xl text-sm text-white/70">
            Stay in control of your budget with a calm, focused overview. Track spending by category, monitor habits,
            and log new expenses in seconds.
          </p>
          {favoriteCategory ? (
            <p className="mt-6 text-xs uppercase tracking-widest text-white/50">
              Most frequent category: <span className="text-accent">{favoriteCategory}</span>
            </p>
          ) : null}
        </header>

        <ExpenseSummary expenses={expenses} />

        <InsightCards expenses={expenses} />

        <ExpenseTrendChart expenses={expenses} />

        <section className="rounded-3xl border border-white/5 bg-card/40 p-6 shadow-lg shadow-black/30 backdrop-blur">
          <FilterBar
            selectedCategory={categoryFilter}
            onCategoryChange={setCategoryFilter}
            search={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_3fr]">
            <AddExpenseForm onAdd={handleAddExpense} />
            <ExpenseList expenses={filteredExpenses} onRemove={handleRemoveExpense} />
          </div>
        </section>
      </div>
    </main>
  );
}
