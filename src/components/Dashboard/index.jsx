import SummaryCards from "./SummaryCards";
import TrendChart from "./TrendChart";
import SpendingBreakdown from "./SpendingBreakdown";

export default function Dashboard() {
  return (
    <div>
      <SummaryCards />
      <div className="charts-grid">
        <TrendChart />
        <SpendingBreakdown />
      </div>
    </div>
  );
}
