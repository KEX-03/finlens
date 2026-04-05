import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  filterByPeriod,
  sumBy,
  getMonthlyData,
  getCategoryTotals,
} from "../utils/helpers";

// ─── useFilteredTransactions ───────────────────────────────────────────────────
export function useFilteredTransactions() {
  const { state } = useApp();
  const { transactions, filters } = state;

  return useMemo(() => {
    const { search, type, category, sortBy } = filters;
    let arr = [...transactions];

    if (search)
      arr = arr.filter(
        (t) =>
          t.desc.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase())
      );
    if (type !== "all")     arr = arr.filter((t) => t.type === type);
    if (category !== "all") arr = arr.filter((t) => t.category === category);

    const [col, dir] = sortBy.split("-");
    arr.sort((a, b) => {
      let av = col === "date" ? new Date(a.date) : a.amount;
      let bv = col === "date" ? new Date(b.date) : b.amount;
      return dir === "desc" ? bv - av : av - bv;
    });

    return arr;
  }, [transactions, filters]);
}

// ─── useDashboardStats ─────────────────────────────────────────────────────────
export function useDashboardStats() {
  const { state } = useApp();
  const { transactions, period } = state;

  return useMemo(() => {
    const current  = filterByPeriod(transactions, period);
    const previous = filterByPeriod(transactions, period * 2).filter((t) => {
      const cutoff = new Date();
      cutoff.setMonth(cutoff.getMonth() - period);
      return new Date(t.date) < cutoff;
    });

    const income   = sumBy(current,  "income");
    const expense  = sumBy(current,  "expense");
    const balance  = income - expense;
    const pIncome  = sumBy(previous, "income");
    const pExpense = sumBy(previous, "expense");

    const pct = (curr, prev) =>
      prev === 0 ? null : ((curr - prev) / prev) * 100;

    const monthly   = getMonthlyData(transactions, period);
    const catTotals = getCategoryTotals(current);

    return {
      income, expense, balance,
      incomeChg:  pct(income,  pIncome),
      expenseChg: pct(expense, pExpense),
      monthly,
      catTotals,
      txCount: current.length,
      topCat:  catTotals[0] || null,
      savingsRate: income > 0 ? ((income - expense) / income) * 100 : 0,
    };
  }, [transactions, period]);
}
