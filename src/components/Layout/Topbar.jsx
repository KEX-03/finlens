import { useApp } from "../../context/AppContext";
import { IconSun, IconMoon, IconDownload } from "../UI/Icons";
import { exportJSON, exportCSV } from "../../utils/helpers";
import { useToast } from "../UI/Toast";
import { useState } from "react";

const SECTION_TITLES = {
  dashboard:    { title: "Overview",      sub: "Financial summary at a glance" },
  transactions: { title: "Transactions",  sub: "All your financial activity" },
  insights:     { title: "Insights",      sub: "Patterns and observations" },
};

const PERIODS = [4, 6, 12];

export default function Topbar() {
  const { state, dispatch } = useApp();
  const toast = useToast();
  const [exportOpen, setExportOpen] = useState(false);

  const { title, sub } = SECTION_TITLES[state.activeSection] || {};

  const toggleTheme = () => {
    dispatch({ type: "SET_THEME", payload: state.theme === "dark" ? "light" : "dark" });
  };

  const handleExportJSON = () => {
    exportJSON({ exported: new Date().toISOString(), transactions: state.transactions }, "finlens-data.json");
    toast("Exported as JSON", "success");
    setExportOpen(false);
  };
  const handleExportCSV = () => {
    exportCSV(state.transactions, "finlens-transactions.csv");
    toast("Exported as CSV", "success");
    setExportOpen(false);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div>
          <div className="topbar-title">{title}</div>
          <div className="topbar-subtitle">{sub}</div>
        </div>
      </div>

      <div className="topbar-right">
        {/* Period tabs */}
        <div className="period-tabs">
          {PERIODS.map((p) => (
            <button
              key={p}
              className={`period-tab${state.period === p ? " active" : ""}`}
              onClick={() => dispatch({ type: "SET_PERIOD", payload: p })}
            >
              {p}M
            </button>
          ))}
        </div>

        {/* Theme toggle */}
        <button className="btn btn-ghost btn-sm" onClick={toggleTheme} aria-label="Toggle theme">
          {state.theme === "dark" ? <IconSun size={15} /> : <IconMoon size={15} />}
        </button>

        {/* Export dropdown */}
        <div style={{ position: "relative" }}>
          <button className="btn btn-ghost btn-sm" onClick={() => setExportOpen(!exportOpen)}>
            <IconDownload size={14} />
            Export
          </button>
          {exportOpen && (
            <>
              <div style={{ position: "fixed", inset: 0, zIndex: 10 }} onClick={() => setExportOpen(false)} />
              <div style={{
                position: "absolute", top: "calc(100% + 6px)", right: 0, zIndex: 20,
                background: "var(--bg2)", border: "1px solid var(--border2)",
                borderRadius: "var(--radius-sm)", padding: "6px", minWidth: 140,
                boxShadow: "var(--shadow-md)"
              }}>
                <button onClick={handleExportJSON} style={{
                  display: "block", width: "100%", textAlign: "left",
                  padding: "8px 12px", background: "none", border: "none",
                  color: "var(--text)", fontSize: "0.82rem", cursor: "pointer",
                  borderRadius: "6px", fontFamily: "inherit"
                }}
                  onMouseEnter={e => e.target.style.background = "var(--bg3)"}
                  onMouseLeave={e => e.target.style.background = "none"}
                >
                  Export JSON
                </button>
                <button onClick={handleExportCSV} style={{
                  display: "block", width: "100%", textAlign: "left",
                  padding: "8px 12px", background: "none", border: "none",
                  color: "var(--text)", fontSize: "0.82rem", cursor: "pointer",
                  borderRadius: "6px", fontFamily: "inherit"
                }}
                  onMouseEnter={e => e.target.style.background = "var(--bg3)"}
                  onMouseLeave={e => e.target.style.background = "none"}
                >
                  Export CSV
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
