import { useApp } from "../../context/AppContext";
import { useFilteredTransactions } from "../../hooks/useFinanceData";
import { CAT_MAP } from "../../data/mockData";
import { fmtINR, fmtDate } from "../../utils/helpers";
import { IconEdit, IconTrash } from "../UI/Icons";
import { useToast } from "../UI/Toast";

export default function TransactionTable({ onEdit }) {
  const { state, dispatch } = useApp();
  const filtered = useFilteredTransactions();
  const toast    = useToast();
  const isAdmin  = state.role === "admin";

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
    toast("Transaction deleted", "info");
  };

  const setSortBy = (col) => {
    const current = state.filters.sortBy;
    const next =
      current === `${col}-desc` ? `${col}-asc` : `${col}-desc`;
    dispatch({ type: "SET_FILTER", payload: { sortBy: next } });
  };

  if (filtered.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <div className="empty-text">No transactions match your filters.</div>
        <button
          className="btn btn-ghost btn-sm"
          style={{ marginTop: 12 }}
          onClick={() => dispatch({ type: "RESET_FILTERS" })}
        >
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <div className="tx-table-wrap">
      <table className="tx-table">
        <thead>
          <tr>
            <th
              onClick={() => setSortBy("date")}
              className={state.filters.sortBy.startsWith("date") ? "sorted" : ""}
            >
              Date {state.filters.sortBy === "date-desc" ? "↓" : state.filters.sortBy === "date-asc" ? "↑" : ""}
            </th>
            <th>Description</th>
            <th>Category</th>
            <th
              onClick={() => setSortBy("amount")}
              className={state.filters.sortBy.startsWith("amount") ? "sorted" : ""}
            >
              Amount {state.filters.sortBy === "amount-desc" ? "↓" : state.filters.sortBy === "amount-asc" ? "↑" : ""}
            </th>
            <th>Type</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filtered.map((tx) => {
            const catInfo = CAT_MAP[tx.category];
            return (
              <tr key={tx.id} className="tx-row">
                <td>
                  <span style={{ fontFamily: "DM Mono, monospace", fontSize: "0.8rem", color: "var(--text2)" }}>
                    {fmtDate(tx.date)}
                  </span>
                </td>
                <td style={{ maxWidth: 200 }}>
                  <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {tx.desc}
                  </span>
                </td>
                <td>
                  <span
                    className="pill"
                    style={{
                      background: (catInfo?.color || "#6b7280") + "18",
                      color: catInfo?.color || "#6b7280",
                    }}
                  >
                    {catInfo?.icon} {tx.category}
                  </span>
                </td>
                <td>
                  <span
                    style={{
                      fontFamily: "DM Mono, monospace",
                      fontWeight: 500,
                      color: tx.type === "income" ? "var(--accent)" : "var(--red)",
                    }}
                  >
                    {tx.type === "income" ? "+" : "−"}{fmtINR(tx.amount)}
                  </span>
                </td>
                <td>
                  <span className={`pill ${tx.type === "income" ? "pill-green" : "pill-red"}`}>
                    {tx.type === "income" ? "Income" : "Expense"}
                  </span>
                </td>
                {isAdmin && (
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => onEdit(tx)}
                        aria-label="Edit"
                      >
                        <IconEdit size={13} /> Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(tx.id)}
                        aria-label="Delete"
                      >
                        <IconTrash size={13} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
