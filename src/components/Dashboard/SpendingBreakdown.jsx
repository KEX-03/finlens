import { useEffect, useRef } from "react";
import { useDashboardStats } from "../../hooks/useFinanceData";
import { CAT_MAP } from "../../data/mockData";
import { fmtINR } from "../../utils/helpers";

function drawDonut(canvas, catTotals, theme) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width  = rect.width  * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const W = rect.width;
  const H = rect.height;
  ctx.clearRect(0, 0, W, H);

  if (!catTotals.length) return;

  const cx = W / 2, cy = H / 2;
  const r  = Math.min(cx, cy) * 0.78;
  const ir = r * 0.6;

  const total = catTotals.reduce((s, c) => s + c.total, 0);
  let startAngle = -Math.PI / 2;

  catTotals.forEach((cat) => {
    const slice = (cat.total / total) * Math.PI * 2;
    const color = CAT_MAP[cat.name]?.color || "#6b7280";
    const isDark = theme === "dark";

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, startAngle + slice);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = isDark ? "#18181b" : "#fff";
    ctx.lineWidth = 3;
    ctx.stroke();

    startAngle += slice;
  });

  // Inner hole
  ctx.beginPath();
  ctx.arc(cx, cy, ir, 0, Math.PI * 2);
  ctx.fillStyle = theme === "dark" ? "#18181b" : "#fff";
  ctx.fill();

  // Center text
  ctx.textAlign    = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle    = theme === "dark" ? "#fafafa" : "#18181b";
  ctx.font         = `500 14px DM Mono, monospace`;
  ctx.fillText(fmtINR(total), cx, cy - 8);
  ctx.font      = `400 11px Outfit, sans-serif`;
  ctx.fillStyle = theme === "dark" ? "#a1a1aa" : "#52525b";
  ctx.fillText("total spent", cx, cy + 10);
}

export default function SpendingBreakdown() {
  const canvasRef = useRef(null);
  const { catTotals } = useDashboardStats();
  const top5 = catTotals.slice(0, 5);
  const totalExp = catTotals.reduce((s, c) => s + c.total, 0);
  const themeRef = useRef(document.documentElement.getAttribute("data-theme") || "dark");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    themeRef.current = theme;

    const draw = () => drawDonut(canvas, top5, themeRef.current);
    draw();

    const ro = new ResizeObserver(draw);
    ro.observe(canvas);

    const obs = new MutationObserver(() => {
      themeRef.current = document.documentElement.getAttribute("data-theme") || "dark";
      draw();
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => { ro.disconnect(); obs.disconnect(); };
  }, [top5]);

  return (
    <div className="chart-card anim-fade-up" style={{ animationDelay: "240ms" }}>
      <div className="chart-card-header">
        <div>
          <div className="chart-title">Spending Breakdown</div>
          <div className="chart-subtitle">By category</div>
        </div>
      </div>

      {top5.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <div className="empty-text">No expense data</div>
        </div>
      ) : (
        <>
          <canvas
            ref={canvasRef}
            style={{ width: "100%", height: 180, display: "block", marginBottom: 16 }}
          />
          <div>
            {top5.map((cat) => {
              const info = CAT_MAP[cat.name];
              const pct = totalExp > 0 ? (cat.total / totalExp) * 100 : 0;
              return (
                <div key={cat.name} className="cat-row">
                  <div className="cat-dot" style={{ background: info?.color || "#6b7280" }} />
                  <div className="cat-name">{info?.icon} {cat.name}</div>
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
        </>
      )}
    </div>
  );
}
