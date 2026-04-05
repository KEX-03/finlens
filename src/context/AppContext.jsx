import React, { createContext, useContext, useReducer, useEffect } from "react";
import { SEED_TRANSACTIONS } from "../data/mockData";

// ─── Initial State ──────────────────────────────────────────────────────────
const initState = {
  transactions: [],
  role: "admin",       // "admin" | "viewer"
  theme: "dark",       // "dark"  | "light"
  period: 6,           // months to show
  activeSection: "dashboard",
  filters: {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date-desc",
  },
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "LOAD_TRANSACTIONS":
      return { ...state, transactions: action.payload };

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "SET_THEME":
      return { ...state, theme: action.payload };

    case "SET_PERIOD":
      return { ...state, period: action.payload };

    case "SET_SECTION":
      return { ...state, activeSection: action.payload };

    case "SET_FILTER":
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case "RESET_FILTERS":
      return { ...state, filters: initState.filters };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initState);

  // Load persisted data on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("fl_transactions");
      const savedRole = localStorage.getItem("fl_role");
      const savedTheme = localStorage.getItem("fl_theme");

      dispatch({
        type: "LOAD_TRANSACTIONS",
        payload: saved ? JSON.parse(saved) : SEED_TRANSACTIONS,
      });
      if (savedRole) dispatch({ type: "SET_ROLE", payload: savedRole });
      if (savedTheme) dispatch({ type: "SET_THEME", payload: savedTheme });
    } catch {
      dispatch({ type: "LOAD_TRANSACTIONS", payload: SEED_TRANSACTIONS });
    }
  }, []);

  // Persist transactions
  useEffect(() => {
    if (state.transactions.length)
      localStorage.setItem("fl_transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  // Persist role & theme
  useEffect(() => {
    localStorage.setItem("fl_role", state.role);
  }, [state.role]);

  useEffect(() => {
    localStorage.setItem("fl_theme", state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
