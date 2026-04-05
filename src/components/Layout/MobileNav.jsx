import { useApp } from "../../context/AppContext";
import { IconMenu, IconGrid, IconList, IconBarChart } from "../UI/Icons";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Overview",     Icon: IconGrid     },
  { id: "transactions", label: "Transactions",  Icon: IconList     },
  { id: "insights",     label: "Insights",      Icon: IconBarChart },
];

export function MobileTopbar({ onMenuOpen }) {
  const { state } = useApp();
  return (
    <div className="mobile-topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div className="logo-mark">
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="logo-text">Finlens</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span className={`pill ${state.role === "admin" ? "pill-green" : "pill-blue"}`}>
          {state.role === "admin" ? "Admin" : "Viewer"}
        </span>
        <button className="hamburger" onClick={onMenuOpen} aria-label="Open menu">
          <IconMenu size={20} />
        </button>
      </div>
    </div>
  );
}

export function MobileBottomNav() {
  const { state, dispatch } = useApp();
  return (
    <nav className="mobile-bottom-nav">
      <div className="mobile-bottom-nav-inner">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`mobile-nav-item${state.activeSection === id ? " active" : ""}`}
            onClick={() => dispatch({ type: "SET_SECTION", payload: id })}
          >
            <Icon size={20} />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
