import { useEffect, useRef } from "react";
import { useDashboardStats } from "../../hooks/useFinanceData";
import { fmtINR } from "../../utils/helpers";

function drawChart(canvas, monthly, theme) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width  = rect.width  * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const W = rect.width;
  const H = rect.height;
  const pad = { top: 20, right: 20, bottom: 40, left: 60 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top  - pad.bottom;

  ctx.clearRect(0, 0, W, H);

  if (!monthly.length) return;

  const allVals = monthly.flatMap((m) => [m.income, m.expense]);
  const maxVal  = Math.max(...allVals) * 1.1 || 1;
  const minVal  = 0;

  const isDark = theme === "dark";
  const gridColor  = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
  const textColor  = isDark ? "#52525b" : "#a1a1aa";
  const incomeCol  = isDark ? "#4ade80" : "#16a34a";
  const expenseCol = isDark ? "#f87171" : "#dc2626";

  const xOf = (i) => pad.left + (i / (monthly.length - 1 || 1)) * chartW;
  const yOf = (v) => pad.top  + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;

  // Grid lines
  const gridLines = 4;
  ctx.strokeStyle = gridColor;
  ctx.lineWidth   = 1;
  ctx.font        = `11px DM Mono, monospace`;
  ctx.fillStyle   = textColor;
  ctx.textAlign   = "right";

  for (let i = 0; i <= gridLines; i++) {
    const y = pad.top + (i / gridLines) * chartH;
    const v = maxVal - (i / gridLines) * (maxVal - minVal);
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillText("₹" + (v / 1000).toFixed(0) + "k", pad.left - 8, y + 4);
  }

  // X labels
  ctx.textAlign = "center";
  ctx.fillStyle = textColor;
  monthly.forEach((m, i) => {
    ctx.fillText(m.label, xOf(i), H - 8);
  });

  // Draw area + line for income
  const drawLine = (data, color, key) => {
    const pts = data.map((m, i) => [xOf(i), yOf(m[key])]);

    // Filled area
    ctx.beginPath();
    ctx.moveTo(pts[0][0], yOf(0));
    pts.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.lineTo(pts[pts.length - 1][0], yOf(0));
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
    grad.addColorStop(0, color + "28");
    grad.addColorStop(1, color + "00");
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth   = 2.5;
    ctx.lineJoin    = "round";
    ctx.lineCap     = "round";
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();

    // Dots
    pts.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle   = color;
      ctx.fill();
      ctx.strokeStyle = isDark ? "#18181b" : "#fff";
      ctx.lineWidth   = 2;
      ctx.stroke();
    });
  };

  drawLine(monthly, incomeCol,  "income");
  drawLine(monthly, expenseCol, "expense");
}

export default function TrendChart() {
  const canvasRef = useRef(null);
  const { monthly } = useDashboardStats();
  const themeRef  = useRef(document.documentElement.getAttribute("data-theme") || "dark");

  useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    themeRef.current = theme;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => drawChart(canvas, monthly, themeRef.current);
    draw();

    const ro = new ResizeObserver(draw);
    ro.observe(canvas);

    // Re-draw on theme changes
    const obs = new MutationObserver(() => {
      themeRef.current = document.documentElement.getAttribute("data-theme") || "dark";
      draw();
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => { ro.disconnect(); obs.disconnect(); };
  }, [monthly]);

  return (
    <div className="chart-card anim-fade-up" style={{ animationDelay: "180ms" }}>
      <div className="chart-card-header">
        <div>
          <div className="chart-title">Balance Trend</div>
          <div className="chart-subtitle">Monthly income vs expenses</div>
        </div>
        <div className="legend">
          <div className="legend-item">
            <div className="legend-dot" style={{ background: "var(--accent)" }} />
            Income
          </div>
          <div className="legend-item">
            <div className="legend-dot" style={{ background: "var(--red)" }} />
            Expenses
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} style={{ width: "100%", height: 220, display: "block" }} />
    </div>
  );
}
