import type { ExpenseCategory } from "@/data/expense-data";

interface FilterBarProps {
  selectedCategory: ExpenseCategory | "All";
  onCategoryChange: (category: ExpenseCategory | "All") => void;
  search: string;
  onSearchChange: (value: string) => void;
}

const categories: (ExpenseCategory | "All")[] = [
  "All",
  "Housing",
  "Food",
  "Transport",
  "Utilities",
  "Health",
  "Leisure",
  "Other"
];

export function FilterBar({ selectedCategory, onCategoryChange, search, onSearchChange }: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-widest transition ${
              selectedCategory === category
                ? "border-accent bg-accent text-slate-900"
                : "border-white/10 bg-card/50 text-white/60 hover:border-accent/40 hover:text-white"
            }`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div>
        <input
          className="w-full rounded-full border border-white/10 bg-card/70 px-4 py-2 text-sm text-white outline-none transition focus:border-accent focus:ring-1 focus:ring-accent md:w-64"
          placeholder="Search expenses..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
    </div>
  );
}
