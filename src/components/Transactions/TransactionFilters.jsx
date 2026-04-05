import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";
import { IconSearch } from "../UI/Icons";

const SORT_OPTIONS = [
  { value: "date-desc",   label: "Date ↓" },
  { value: "date-asc",    label: "Date ↑" },
  { value: "amount-desc", label: "Amount ↓" },
  { value: "amount-asc",  label: "Amount ↑" },
];

export default function TransactionFilters() {
  const { state, dispatch } = useApp();
  const { filters } = state;

  const set = (key, val) => dispatch({ type: "SET_FILTER", payload: { [key]: val } });

  const hasFilters =
    filters.search ||
    filters.type !== "all" ||
    filters.category !== "all" ||
    filters.sortBy !== "date-desc";

  return (
    <div className="controls-bar">
      {/* Search */}
      <div className="search-wrap">
        <span className="search-icon">
          <IconSearch size={14} />
        </span>
        <input
          type="text"
          placeholder="Search transactions…"
          value={filters.search}
          onChange={(e) => set("search", e.target.value)}
        />
      </div>

      {/* Type filter */}
      <select
        className="form-select"
        style={{ width: "auto", flex: "none" }}
        value={filters.type}
        onChange={(e) => set("type", e.target.value)}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category filter */}
      <select
        className="form-select"
        style={{ width: "auto", flex: "none" }}
        value={filters.category}
        onChange={(e) => set("category", e.target.value)}
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        className="form-select"
        style={{ width: "auto", flex: "none" }}
        value={filters.sortBy}
        onChange={(e) => set("sortBy", e.target.value)}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      {/* Reset */}
      {hasFilters && (
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => dispatch({ type: "RESET_FILTERS" })}
        >
          Clear
        </button>
      )}
    </div>
  );
}
