import { useDashboardStats } from "../../hooks/useFinanceData";
import { CAT_MAP } from "../../data/mockData";
import { fmtINR } from "../../utils/helpers";
import { useApp } from "../../context/AppContext";

function InsightCard({ label, children, full = false, delay = 0 }) {
  return (
    <div
      className={`insight-card anim-fade-up${full ? " full" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="insight-label">{label}</div>
      {children}
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const {
    income, expense, balance,
    topCat, catTotals, monthly,
    savingsRate, txCount,
  } = useDashboardStats();

  const topCatInfo = topCat ? CAT_MAP[topCat.name] : null;
  const topCatPct  = topCat && expense > 0 ? (topCat.total / expense) * 100 : 0;

  return (
    <div className="anim-fade-in">
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem", fontWeight: 400 }}>
          Financial Insights
        </h2>
        <p style={{ fontSize: "0.78rem", color: "var(--text2)", marginTop: 3 }}>
          Based on last {state.period} months of data
        </p>
      </div>

      <div className="insights-grid">
        {/* Top spending category */}
        <InsightCard label="Top Spending Category" delay={0}>
          {topCat ? (
            <>
              <div
                className="insight-value"
                style={{ color: topCatInfo?.color || "var(--accent)" }}
              >
                {topCatInfo?.icon} {topCat.name}
              </div>
              <div className="insight-desc">
                You spent{" "}
                <strong style={{ color: "var(--text)" }}>{fmtINR(topCat.total)}</strong> on{" "}
                {topCat.name} this period —{" "}
                <strong style={{ color: "var(--text)" }}>{topCatPct.toFixed(0)}%</strong> of
                total expenses.{" "}
                {topCatPct > 40
                  ? "This is quite high. Consider reviewing if it aligns with your goals."
                  : "Looks balanced relative to your total spending."}
              </div>
            </>
          ) : (
            <div className="insight-desc" style={{ color: "var(--text3)" }}>
              No expense data for this period.
            </div>
          )}
        </InsightCard>

        {/* Savings rate */}
        <InsightCard label="Savings Rate" delay={60}>
          <div
            className="insight-value"
            style={{ color: savingsRate >= 20 ? "var(--accent)" : "var(--red)" }}
          >
            {savingsRate.toFixed(1)}%
          </div>
          <div className="insight-desc">
            {savingsRate >= 30 ? (
              <>
                <strong style={{ color: "var(--accent)" }}>Excellent!</strong> You're saving
                over 30% of your income — well above the recommended 20%.
              </>
            ) : savingsRate >= 20 ? (
              <>
                <strong style={{ color: "var(--accent)" }}>On track.</strong> A 20%+ savings
                rate is a healthy benchmark. Keep it up!
              </>
            ) : savingsRate > 0 ? (
              <>
                <strong style={{ color: "var(--amber)" }}>Room to improve.</strong> Try to
                cut discretionary spending to reach a 20% savings rate.
              </>
            ) : (
              <>
                <strong style={{ color: "var(--red)" }}>Spending exceeds income.</strong>{" "}
                Review your expenses urgently to avoid debt.
              </>
            )}
            {" "}You saved{" "}
            <strong style={{ color: "var(--text)" }}>{fmtINR(income - expense)}</strong> out
            of <strong style={{ color: "var(--text)" }}>{fmtINR(income)}</strong> earned.
          </div>
        </InsightCard>

        {/* Period summary */}
        <InsightCard label="Period Summary" delay={120}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 4 }}>
            {[
              { label: "Transactions", val: txCount, mono: false },
              { label: "Net Balance",  val: fmtINR(balance), color: balance >= 0 ? "var(--accent)" : "var(--red)" },
              { label: "Total Earned", val: fmtINR(income),  color: "var(--accent)" },
              { label: "Total Spent",  val: fmtINR(expense), color: "var(--red)" },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontSize: "0.68rem", color: "var(--text3)", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: "1.1rem",
                    fontWeight: 500,
                    color: item.color || "var(--text)",
                  }}
                >
                  {item.val}
                </div>
              </div>
            ))}
          </div>
        </InsightCard>

        {/* Spending breakdown */}
        <InsightCard label="Expense Breakdown" delay={180}>
          {catTotals.length === 0 ? (
            <div style={{ color: "var(--text3)", fontSize: "0.82rem" }}>No expense data.</div>
          ) : (
            <div>
              {catTotals.slice(0, 6).map((cat) => {
                const info = CAT_MAP[cat.name];
                const pct  = expense > 0 ? (cat.total / expense) * 100 : 0;
                return (
                  <div key={cat.name} className="cat-row">
                    <div className="cat-dot" style={{ background: info?.color || "#6b7280" }} />
                    <div className="cat-name">
                      {info?.icon} {cat.name}
                    </div>
                    <div className="cat-bar-wrap">
                      <div
                        className="cat-bar"
                        style={{ width: `${pct}%`, background: info?.color || "#6b7280" }}
                      />
                    </div>
                    <div className="cat-amount">{fmtINR(cat.total)}</div>
                  </div>
                );
              })}
            </div>
          )}
        </InsightCard>

        {/* Monthly net comparison */}
        <InsightCard label="Monthly Net Balance" full delay={240}>
          {monthly.length === 0 ? (
            <div style={{ color: "var(--text3)", fontSize: "0.82rem" }}>No data.</div>
          ) : (
            <>
              <div className="insight-desc" style={{ marginBottom: 12 }}>
                Month-by-month net (Income − Expenses). Green = surplus, red = deficit.
              </div>
              <div className="monthly-blocks">
                {monthly.map((m) => (
                  <div key={m.label} className="month-block">
                    <div className="month-name">{m.label}</div>
                    <div
                      className="month-net"
                      style={{ color: m.net >= 0 ? "var(--accent)" : "var(--red)" }}
                    >
                      {m.net >= 0 ? "+" : "−"}{fmtINR(Math.abs(m.net))}
                    </div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text3)", marginTop: 4 }}>
                      {fmtINR(m.income)} / {fmtINR(m.expense)}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </InsightCard>

        {/* Observation */}
        <InsightCard label="Smart Observation" full delay={300}>
          <ObservationCard
            income={income}
            expense={expense}
            catTotals={catTotals}
            monthly={monthly}
            savingsRate={savingsRate}
          />
        </InsightCard>
      </div>
    </div>
  );
}

function ObservationCard({ income, expense, catTotals, monthly, savingsRate }) {
  const observations = [];

  if (savingsRate >= 30) {
    observations.push({
      icon: "🏆",
      text: `Outstanding savings rate of ${savingsRate.toFixed(0)}%. You're building wealth consistently.`,
      color: "var(--accent)",
    });
  } else if (savingsRate < 10 && income > 0) {
    observations.push({
      icon: "⚠️",
      text: `Your savings rate is only ${savingsRate.toFixed(0)}%. Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings.`,
      color: "var(--red)",
    });
  }

  if (catTotals.length >= 2) {
    const top = catTotals[0];
    const topPct = expense > 0 ? (top.total / expense) * 100 : 0;
    if (topPct > 40) {
      observations.push({
        icon: "📌",
        text: `${top.name} accounts for ${topPct.toFixed(0)}% of your spending. Diversifying expenses leads to better financial health.`,
        color: "var(--amber)",
      });
    }
  }

  const netValues = monthly.map((m) => m.net);
  const negMonths = netValues.filter((v) => v < 0).length;
  if (negMonths > 0) {
    observations.push({
      icon: "📉",
      text: `You had ${negMonths} month${negMonths > 1 ? "s" : ""} where expenses exceeded income. Track those months closely.`,
      color: "var(--red)",
    });
  } else if (netValues.length > 0) {
    observations.push({
      icon: "📈",
      text: `All tracked months show a positive net balance. You're consistently spending less than you earn — great habit!`,
      color: "var(--accent)",
    });
  }

  if (observations.length === 0) {
    observations.push({
      icon: "💡",
      text: "Add more transactions to unlock personalised financial observations.",
      color: "var(--text2)",
    });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {observations.map((obs, i) => (
        <div
          key={i}
          style={{
            display: "flex", alignItems: "flex-start", gap: 12,
            padding: "12px 14px",
            background: "var(--bg3)",
            borderRadius: "var(--radius-sm)",
            borderLeft: `3px solid ${obs.color}`,
          }}
        >
          <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{obs.icon}</span>
          <span style={{ fontSize: "0.85rem", lineHeight: 1.55, color: "var(--text)" }}>
            {obs.text}
          </span>
        </div>
      ))}
    </div>
  );
}
