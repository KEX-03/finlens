import { useDashboardStats } from "../../hooks/useFinanceData";
import { fmtINR } from "../../utils/helpers";
import { IconTrendUp, IconTrendDown } from "../UI/Icons";

function StatCard({ label, amount, change, colorClass, icon, delay = 0 }) {
  const isPos = change === null ? null : change >= 0;

  return (
    <div
      className="stat-card anim-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="stat-card-header">
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-icon" style={{ background: `var(--${colorClass}-soft)` }}>
          {icon}
        </div>
      </div>

      <div className="stat-card-amount" style={{ color: `var(--${colorClass})` }}>
        {fmtINR(amount)}
      </div>

      <div className="stat-card-change">
        {change !== null ? (
          <>
            <span className={`pill ${isPos ? "pill-green" : "pill-red"}`}>
              {isPos ? <IconTrendUp size={10} /> : <IconTrendDown size={10} />}
              {Math.abs(change).toFixed(1)}%
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--text3)" }}>vs prev period</span>
          </>
        ) : (
          <span style={{ fontSize: "0.75rem", color: "var(--text3)" }}>No prior data</span>
        )}
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { income, expense, balance, incomeChg, expenseChg } = useDashboardStats();

  return (
    <div className="cards-grid">
      <StatCard
        label="Total Balance"
        amount={balance}
        change={null}
        colorClass={balance >= 0 ? "accent" : "red"}
        icon={<span style={{ fontSize: "0.9rem" }}>◈</span>}
        delay={0}
      />
      <StatCard
        label="Total Income"
        amount={income}
        change={incomeChg}
        colorClass="accent"
        icon={<span style={{ fontSize: "0.9rem" }}>↑</span>}
        delay={60}
      />
      <StatCard
        label="Total Expenses"
        amount={expense}
        change={expenseChg}
        colorClass="red"
        icon={<span style={{ fontSize: "0.9rem" }}>↓</span>}
        delay={120}
      />
    </div>
  );
}
