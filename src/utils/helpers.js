// ─── Formatting ───────────────────────────────────────────────────────────────
export function fmtINR(n) {
  return (
    "₹" +
    Math.abs(n).toLocaleString("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
  );
}

export function fmtDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function fmtMonth(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleString("default", { month: "short" }) + " '" + String(d.getFullYear()).slice(2);
}

// ─── Period helpers ────────────────────────────────────────────────────────────
export function cutoffDate(months) {
  const d = new Date();
  d.setMonth(d.getMonth() - months);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function filterByPeriod(txs, months) {
  const cutoff = cutoffDate(months);
  return txs.filter((t) => new Date(t.date) >= cutoff);
}

// ─── Aggregation helpers ───────────────────────────────────────────────────────
export function sumBy(txs, type) {
  return txs.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0);
}

export function getMonthlyData(txs, months) {
  const result = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const yr = d.getFullYear();
    const mo = d.getMonth();
    const label = fmtMonth(d.toISOString());
    const monthTx = txs.filter((t) => {
      const td = new Date(t.date);
      return td.getFullYear() === yr && td.getMonth() === mo;
    });
    const income  = sumBy(monthTx, "income");
    const expense = sumBy(monthTx, "expense");
    result.push({ label, income, expense, net: income - expense });
  }
  return result;
}

export function getCategoryTotals(txs) {
  const map = {};
  txs
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total);
}

// ─── ID generator ─────────────────────────────────────────────────────────────
export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ─── Export helpers ───────────────────────────────────────────────────────────
export function exportJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export function exportCSV(txs, filename) {
  const header = ["Date", "Description", "Category", "Type", "Amount"].join(",");
  const rows   = txs.map((t) =>
    [t.date, `"${t.desc}"`, t.category, t.type, t.amount].join(",")
  );
  const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
