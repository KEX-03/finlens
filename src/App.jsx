import { useState } from "react";
import { useApp } from "./context/AppContext";
import Sidebar from "./components/Layout/Sidebar";
import Topbar  from "./components/Layout/Topbar";
import { MobileTopbar, MobileBottomNav } from "./components/Layout/MobileNav";
import Dashboard    from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights     from "./components/Insights";

function PageContent({ section }) {
  switch (section) {
    case "dashboard":    return <Dashboard />;
    case "transactions": return <Transactions />;
    case "insights":     return <Insights />;
    default:             return <Dashboard />;
  }
}

export default function App() {
  const { state } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main-area">
        {/* Desktop topbar */}
        <Topbar />

        {/* Mobile topbar */}
        <MobileTopbar onMenuOpen={() => setSidebarOpen(true)} />

        {/* Page */}
        <main className="page-content">
          <PageContent section={state.activeSection} />
        </main>

        {/* Mobile bottom nav */}
        <MobileBottomNav />
      </div>
    </div>
  );
}
