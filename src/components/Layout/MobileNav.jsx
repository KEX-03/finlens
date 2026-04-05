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
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer ring */}
              <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="0.7" opacity="0.3"/>
              {/* Lens ring */}
              <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.1"/>
              {/* Aperture ticks */}
              <g stroke="currentColor" strokeWidth="0.8" opacity="0.6" strokeLinecap="round">
                <line x1="12" y1="4"    x2="12" y2="1"/>
                <line x1="18.93" y1="8"  x2="21.39" y2="6.5"/>
                <line x1="18.93" y1="16" x2="21.39" y2="17.5"/>
                <line x1="12" y1="20"   x2="12" y2="23"/>
                <line x1="5.07" y1="16"  x2="2.61" y2="17.5"/>
                <line x1="5.07" y1="8"   x2="2.61" y2="6.5"/>
              </g>
              {/* Bar chart inside lens */}
              <rect x="6.5"  y="13.5" width="2" height="3.5" rx="0.4" fill="currentColor" opacity="0.7"/>
              <rect x="9.5"  y="11"   width="2" height="6"   rx="0.4" fill="currentColor" opacity="0.7"/>
              <rect x="12.5" y="12.5" width="2" height="4.5" rx="0.4" fill="currentColor" opacity="0.7"/>
              <rect x="15.5" y="8.5"  width="2" height="8.5" rx="0.4" fill="currentColor" opacity="0.7"/>
              {/* Trend line */}
              <polyline
                points="7.5,12.5 10.5,10 13.5,11.5 16.5,7.5"
                stroke="currentColor" strokeWidth="1.1"
                strokeLinecap="round" strokeLinejoin="round"
              />
              {/* Trend dot */}
              <circle cx="16.5" cy="7.5" r="1" fill="currentColor"/>
              {/* Glint arc */}
              <path d="M 18.5,8.25 A 8,8 0 0,1 20,12"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              {/* Center crosshair */}
              <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.4">
                <line x1="12" y1="8.5" x2="12" y2="15.5"/>
                <line x1="8.5" y1="12" x2="15.5" y2="12"/>
              </g>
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
