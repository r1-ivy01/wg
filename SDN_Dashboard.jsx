import { useState, useEffect, useRef } from "react";

const SDN_PALETTE = {
  bg: "#050d1a",
  surface: "#0a1628",
  surfaceAlt: "#0d1e35",
  border: "#162b4a",
  borderLight: "#1e3a5f",
  accent: "#00b4d8",
  accentDim: "#0077a8",
  accentGlow: "rgba(0,180,216,0.15)",
  teal: "#0d9488",
  tealGlow: "rgba(13,148,136,0.15)",
  alert: "#f43f5e",
  alertDim: "rgba(244,63,94,0.15)",
  warn: "#f59e0b",
  warnDim: "rgba(245,158,11,0.12)",
  safe: "#10b981",
  safeDim: "rgba(16,185,129,0.12)",
  text: "#e2eaf4",
  textMid: "#8ba4c0",
  textDim: "#4d6a8a",
  purple: "#8b5cf6",
  purpleDim: "rgba(139,92,246,0.12)",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: ${SDN_PALETTE.bg};
    --surface: ${SDN_PALETTE.surface};
    --surface-alt: ${SDN_PALETTE.surfaceAlt};
    --border: ${SDN_PALETTE.border};
    --border-light: ${SDN_PALETTE.borderLight};
    --accent: ${SDN_PALETTE.accent};
    --accent-glow: ${SDN_PALETTE.accentGlow};
    --teal: ${SDN_PALETTE.teal};
    --alert: ${SDN_PALETTE.alert};
    --warn: ${SDN_PALETTE.warn};
    --safe: ${SDN_PALETTE.safe};
    --text: ${SDN_PALETTE.text};
    --text-mid: ${SDN_PALETTE.textMid};
    --text-dim: ${SDN_PALETTE.textDim};
    --purple: ${SDN_PALETTE.purple};
  }

  html, body { height: 100%; background: var(--bg); color: var(--text); font-family: 'Inter', sans-serif; overflow: hidden; }

  #root { height: 100%; }

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border-light); border-radius: 2px; }

  @keyframes pulse-ring {
    0% { transform: scale(1); opacity: 0.8; }
    100% { transform: scale(2.5); opacity: 0; }
  }

  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-4px); }
  }

  .fade-in { animation: fadeInUp 0.4s ease forwards; }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .card:hover {
    border-color: var(--border-light);
    box-shadow: 0 0 20px rgba(0,180,216,0.06);
  }

  .card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,180,216,0.4), transparent);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 8px;
    border: 1px solid var(--border-light);
    background: var(--surface-alt);
    color: var(--text-mid);
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.02em;
  }

  .btn:hover {
    background: rgba(0,180,216,0.1);
    border-color: var(--accent);
    color: var(--accent);
  }

  .btn-primary {
    background: var(--accent);
    border-color: var(--accent);
    color: #000;
    font-weight: 600;
  }

  .btn-primary:hover {
    background: #00cfff;
    border-color: #00cfff;
    color: #000;
  }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .tag-high { background: rgba(244,63,94,0.15); color: #f87171; border: 1px solid rgba(244,63,94,0.3); }
  .tag-medium { background: rgba(245,158,11,0.12); color: #fbbf24; border: 1px solid rgba(245,158,11,0.3); }
  .tag-low { background: rgba(16,185,129,0.12); color: #34d399; border: 1px solid rgba(16,185,129,0.3); }

  .mono { font-family: 'JetBrains Mono', monospace; }
  .syne { font-family: 'Syne', sans-serif; }

  .alert-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--alert);
    position: relative;
    animation: float 2s ease-in-out infinite;
  }

  .alert-dot::after {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    border: 1px solid var(--alert);
    animation: pulse-ring 1.5s ease-out infinite;
  }

  .sidebar-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-mid);
    position: relative;
  }

  .sidebar-item:hover { background: rgba(255,255,255,0.04); color: var(--text); }

  .sidebar-item.active {
    background: var(--accent-glow);
    color: var(--accent);
    border: 1px solid rgba(0,180,216,0.2);
  }

  .sidebar-item.active::before {
    content: '';
    position: absolute;
    left: 0; top: 20%; bottom: 20%;
    width: 3px;
    background: var(--accent);
    border-radius: 0 2px 2px 0;
  }

  .progress-bar {
    height: 4px;
    border-radius: 2px;
    background: var(--border);
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    border-radius: 2px;
    transition: width 1s cubic-bezier(0.4,0,0.2,1);
  }

  table { width: 100%; border-collapse: collapse; }
  th { font-size: 11px; font-weight: 600; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.08em; padding: 10px 14px; text-align: left; border-bottom: 1px solid var(--border); }
  td { padding: 12px 14px; font-size: 13px; color: var(--text-mid); border-bottom: 1px solid rgba(22,43,74,0.5); }
  tr:hover td { background: rgba(255,255,255,0.02); color: var(--text); }

  .heatmap-cell {
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
  }

  .heatmap-cell:hover {
    transform: scale(1.1);
    box-shadow: 0 0 12px currentColor;
    z-index: 2;
  }

  .nav-tab {
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    color: var(--text-dim);
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .nav-tab:hover { color: var(--text-mid); }
  .nav-tab.active { background: var(--surface-alt); border-color: var(--border-light); color: var(--text); }

  .glitch-text {
    position: relative;
  }

  .risk-ring {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .risk-ring svg {
    transform: rotate(-90deg);
  }

  .live-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 20px;
    background: rgba(244,63,94,0.1);
    border: 1px solid rgba(244,63,94,0.3);
    font-size: 11px;
    font-weight: 700;
    color: #f87171;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .live-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #f87171;
    animation: blink 1s ease infinite;
  }

  input, select {
    background: var(--surface-alt);
    border: 1px solid var(--border-light);
    border-radius: 8px;
    color: var(--text);
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    padding: 8px 12px;
    outline: none;
    transition: border-color 0.2s;
  }

  input:focus, select:focus { border-color: var(--accent); }
  input::placeholder { color: var(--text-dim); }
  select option { background: var(--surface); }
`;

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    shield: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7l-9-5z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
    dashboard: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke={color} strokeWidth="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke={color} strokeWidth="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke={color} strokeWidth="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke={color} strokeWidth="1.8"/></svg>,
    alert: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/><line x1="12" y1="9" x2="12" y2="13" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="17" r="0.5" fill={color} stroke={color} strokeWidth="1.5"/></svg>,
    map: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/><line x1="8" y1="2" x2="8" y2="18" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="16" y1="6" x2="16" y2="22" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>,
    brain: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M9.5 2A2.5 2.5 0 007 4.5v.5H6a4 4 0 00-4 4v1a4 4 0 004 4h.5v3.5a3 3 0 003 3h5a3 3 0 003-3V14H18a4 4 0 004-4V9a4 4 0 00-4-4h-1v-.5A2.5 2.5 0 0014.5 2h-5z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
    users: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.8"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>,
    case: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/><polyline points="14 2 14 8 20 8" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/><line x1="16" y1="13" x2="8" y2="13" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="16" y1="17" x2="8" y2="17" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><polyline points="10 9 9 9 8 9" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
    lock: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" stroke={color} strokeWidth="1.8"/><path d="M7 11V7a5 5 0 0110 0v4" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>,
    trend: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><polyline points="17 6 23 6 23 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    settings: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.8"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" stroke={color} strokeWidth="1.8"/></svg>,
    bell: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    search: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" stroke={color} strokeWidth="1.8"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>,
    activity: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    chevron: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    eye: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke={color} strokeWidth="1.8"/><circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.8"/></svg>,
    download: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    filter: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/></svg>,
    info: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8"/><line x1="12" y1="16" x2="12" y2="12" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="12" y1="8" x2="12.01" y2="8" stroke={color} strokeWidth="2.5" strokeLinecap="round"/></svg>,
    plus: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>,
    radio: <svg width={size} height={size} fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2" fill={color}/><path d="M4.93 4.93a10 10 0 000 14.14M19.07 4.93a10 10 0 010 14.14M7.76 7.76a6 6 0 000 8.49M16.24 7.76a6 6 0 010 8.49" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>,
  };
  return icons[name] || null;
};

// ─── MINI SPARKLINE ───────────────────────────────────────────────────────────
const Sparkline = ({ data, color = "#00b4d8", height = 40, filled = false }) => {
  const w = 120, h = height;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  });
  const path = `M${pts.join("L")}`;
  const area = `${path}L${w},${h}L0,${h}Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none">
      {filled && <path d={area} fill={color} opacity="0.12"/>}
      <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={pts[pts.length-1].split(",")[0]} cy={pts[pts.length-1].split(",")[1]} r="3" fill={color}/>
    </svg>
  );
};

// ─── RING CHART ───────────────────────────────────────────────────────────────
const RingChart = ({ value, max = 100, color, size = 80, label }) => {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const fill = (value / max) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)", position: "absolute" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={SDN_PALETTE.border} strokeWidth="6"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div className="mono" style={{ fontSize: 16, fontWeight: 700, color }}>{value}</div>
        {label && <div style={{ fontSize: 9, color: SDN_PALETTE.textDim, marginTop: 1 }}>{label}</div>}
      </div>
    </div>
  );
};

// ─── BAR CHART ────────────────────────────────────────────────────────────────
const BarChart = ({ data, height = 100 }) => {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height, padding: "8px 0 0" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%", justifyContent: "flex-end" }}>
          <div style={{
            width: "100%", borderRadius: "4px 4px 2px 2px",
            height: `${(d.value / max) * (height - 24)}px`,
            background: `linear-gradient(to top, ${d.color}44, ${d.color})`,
            transition: "height 0.8s cubic-bezier(0.4,0,0.2,1)",
            boxShadow: `0 0 8px ${d.color}44`,
            position: "relative",
          }}>
            <div style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)", fontSize: 9, color: d.color, fontFamily: "JetBrains Mono", fontWeight: 700 }}>{d.value}</div>
          </div>
          <div style={{ fontSize: 9, color: SDN_PALETTE.textDim, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%", textAlign: "center" }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
};

// ─── FEAR INDEX GAUGE ─────────────────────────────────────────────────────────
const FearGauge = ({ value }) => {
  const pct = value / 100;
  const angle = -140 + pct * 280;
  const color = value > 70 ? SDN_PALETTE.alert : value > 45 ? SDN_PALETTE.warn : SDN_PALETTE.safe;
  const label = value > 70 ? "CRITICAL" : value > 45 ? "ELEVATED" : "STABLE";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="160" height="100" viewBox="0 0 160 100">
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={SDN_PALETTE.safe}/>
            <stop offset="50%" stopColor={SDN_PALETTE.warn}/>
            <stop offset="100%" stopColor={SDN_PALETTE.alert}/>
          </linearGradient>
        </defs>
        <path d="M 20 90 A 60 60 0 0 1 140 90" fill="none" stroke={SDN_PALETTE.border} strokeWidth="10" strokeLinecap="round"/>
        <path d="M 20 90 A 60 60 0 0 1 140 90" fill="none" stroke="url(#gaugeGrad)" strokeWidth="10" strokeLinecap="round" opacity="0.9"/>
        <line
          x1="80" y1="90"
          x2={80 + 48 * Math.cos(((angle - 90) * Math.PI) / 180)}
          y2={90 + 48 * Math.sin(((angle - 90) * Math.PI) / 180)}
          stroke={color} strokeWidth="2.5" strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
        <circle cx="80" cy="90" r="6" fill={color} style={{ filter: `drop-shadow(0 0 8px ${color})` }}/>
        <text x="80" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill={color} fontFamily="Syne">{value}</text>
        <text x="80" y="84" textAnchor="middle" fontSize="9" fill={SDN_PALETTE.textDim} fontFamily="Inter">FEAR INDEX</text>
      </svg>
      <div className="tag" style={{ background: `${color}18`, color, border: `1px solid ${color}40`, marginTop: -8 }}>{label}</div>
    </div>
  );
};

// ─── HEATMAP ──────────────────────────────────────────────────────────────────
const HeatmapGrid = () => {
  const regions = ["North", "South", "East", "West", "Central"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const [hovered, setHovered] = useState(null);

  const data = [
    [22,28,35,42,58,67,71,65,54,43,38,30],
    [45,52,61,70,78,82,85,79,68,60,50,42],
    [18,22,29,34,41,48,52,46,38,31,25,20],
    [55,62,69,75,83,88,91,86,78,70,62,55],
    [33,38,44,51,60,68,73,66,57,48,41,35],
  ];

  const getColor = (v) => {
    if (v >= 75) return { bg: "rgba(244,63,94,0.85)", text: "#fff" };
    if (v >= 55) return { bg: "rgba(245,158,11,0.75)", text: "#fff" };
    if (v >= 35) return { bg: "rgba(0,180,216,0.45)", text: "#e2eaf4" };
    return { bg: "rgba(13,148,136,0.35)", text: "#e2eaf4" };
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: `64px repeat(12, 1fr)`, gap: 3, marginBottom: 4 }}>
        <div/>
        {months.map(m => <div key={m} style={{ fontSize: 9, color: SDN_PALETTE.textDim, textAlign: "center", fontWeight: 600 }}>{m}</div>)}
      </div>
      {regions.map((region, ri) => (
        <div key={region} style={{ display: "grid", gridTemplateColumns: `64px repeat(12, 1fr)`, gap: 3, marginBottom: 3 }}>
          <div style={{ fontSize: 10, color: SDN_PALETTE.textMid, display: "flex", alignItems: "center", fontWeight: 600 }}>{region}</div>
          {data[ri].map((v, ci) => {
            const { bg, text } = getColor(v);
            const key = `${ri}-${ci}`;
            return (
              <div key={ci}
                className="heatmap-cell"
                style={{ height: 28, background: bg, color: text, position: "relative" }}
                onMouseEnter={() => setHovered({ region, month: months[ci], value: v })}
                onMouseLeave={() => setHovered(null)}
              >
                {v}
              </div>
            );
          })}
        </div>
      ))}
      {hovered && (
        <div style={{ marginTop: 8, padding: "6px 12px", background: SDN_PALETTE.surfaceAlt, border: `1px solid ${SDN_PALETTE.borderLight}`, borderRadius: 8, fontSize: 12, color: SDN_PALETTE.textMid }}>
          <span style={{ color: SDN_PALETTE.text, fontWeight: 600 }}>{hovered.region} · {hovered.month}</span> — Risk Index: <span style={{ color: hovered.value >= 75 ? SDN_PALETTE.alert : hovered.value >= 55 ? SDN_PALETTE.warn : SDN_PALETTE.accent, fontWeight: 700 }}>{hovered.value}</span>
        </div>
      )}
    </div>
  );
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function SDNDashboard() {
  const [activeNav, setActiveNav] = useState("overview");
  const [activeTab, setActiveTab] = useState("national");
  const [fearIndex, setFearIndex] = useState(67);
  const [alertCount, setAlertCount] = useState(14);
  const [time, setTime] = useState(new Date());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(new Date());
      setFearIndex(prev => Math.max(30, Math.min(95, prev + (Math.random() - 0.5) * 3)));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const sparkData = {
    fear: [48,52,55,58,62,59,64,67,71,68,72,67],
    cases: [120,135,128,142,155,148,162,170,158,175,168,180],
    reports: [90,85,78,72,68,65,60,58,55,52,48,45],
  };

  const statCards = [
    { label: "Fear Index", value: Math.round(fearIndex), unit: "/100", color: fearIndex > 65 ? SDN_PALETTE.alert : SDN_PALETTE.warn, spark: sparkData.fear, icon: "activity", delta: "+4.2%", neg: true },
    { label: "Active Alerts", value: alertCount, unit: "", color: SDN_PALETTE.alert, spark: [8,10,9,12,11,14,13,15,14,16,15,14], icon: "bell", delta: "+2 today", neg: true },
    { label: "Cases Tracked", value: "1,847", unit: "", color: SDN_PALETTE.accent, spark: sparkData.cases, icon: "case", delta: "+23 this week", neg: false },
    { label: "Report Drop", value: "31%", unit: "", color: SDN_PALETTE.warn, spark: sparkData.reports, icon: "trend", delta: "vs last month", neg: true },
    { label: "Regions Covered", value: "247", unit: "", color: SDN_PALETTE.teal, spark: [190,200,210,218,225,232,237,240,243,245,246,247], icon: "map", delta: "+12 this month", neg: false },
    { label: "Data Sources", value: "34", unit: " active", color: SDN_PALETTE.purple, spark: [28,29,30,31,31,32,32,33,33,34,34,34], icon: "radio", delta: "All operational", neg: false },
  ];

  const alerts = [
    { id: "SDN-0412", region: "Mumbai North", type: "Complaint Drop", risk: "High", score: 87, time: "14 min ago", source: "Police Records" },
    { id: "SDN-0411", region: "Delhi East", type: "Absenteeism Spike", risk: "High", score: 82, time: "31 min ago", source: "Workplace Data" },
    { id: "SDN-0410", region: "Bengaluru Central", type: "Injury Cluster", risk: "Medium", score: 65, time: "1h 12m ago", source: "Hospital Reports" },
    { id: "SDN-0409", region: "Chennai Port", type: "NGO Silence Pattern", risk: "Medium", score: 58, time: "2h 04m ago", source: "NGO Interface" },
    { id: "SDN-0408", region: "Kolkata South", type: "Survey Non-response", risk: "Low", score: 41, time: "3h 22m ago", source: "Survey Module" },
    { id: "SDN-0407", region: "Pune East", type: "Behavioral Shift", risk: "Medium", score: 62, time: "4h 50m ago", source: "Behavioral AI" },
  ];

  const interventions = [
    { region: "Mumbai North", status: "Deployed", officers: 4, type: "Crisis Support Team" },
    { region: "Delhi East", status: "En Route", officers: 2, type: "Field Investigation" },
    { region: "Bengaluru Central", status: "Monitoring", officers: 1, type: "Digital Surveillance" },
  ];

  const navItems = [
    { id: "overview", label: "Overview", icon: "dashboard" },
    { id: "heatmap", label: "Risk Heatmap", icon: "map" },
    { id: "ai", label: "AI Insights", icon: "brain" },
    { id: "alerts", label: "Alert Center", icon: "alert" },
    { id: "cases", label: "Case Panel", icon: "case" },
    { id: "field", label: "Field Officers", icon: "users" },
    { id: "settings", label: "Access Control", icon: "lock" },
  ];

  const barData = [
    { label: "Complaints", value: 42, color: SDN_PALETTE.alert },
    { label: "Injuries", value: 78, color: SDN_PALETTE.warn },
    { label: "Absent.", value: 65, color: SDN_PALETTE.purple },
    { label: "NGO", value: 31, color: SDN_PALETTE.accent },
    { label: "Survey", value: 24, color: SDN_PALETTE.teal },
  ];

  const aiInsights = [
    { title: "Anomaly Cluster Detected", desc: "Pattern deviation identified in 3 connected districts — North-East corridor showing coordinated suppression indicators.", confidence: 91, type: "alert", model: "AnomalyNet v2.1" },
    { title: "Fear Index Forecast", desc: "Time-series model projects 12% increase in fear index over next 14 days for Western Zone if no intervention.", confidence: 84, type: "warn", model: "LSTM Forecaster" },
    { title: "Cross-Source Correlation", desc: "Hospital admissions and complaint drops show inverse correlation (r=0.87) in 5 urban districts.", confidence: 78, type: "info", model: "Correlation Engine" },
    { title: "Risk Reclassification", desc: "Pune East upgraded from LOW to MEDIUM based on behavioral signal integration from 4 data sources.", confidence: 72, type: "warn", model: "Risk Classifier v3" },
  ];

  const renderContent = () => {
    switch (activeNav) {
      case "overview": return <OverviewPanel statCards={statCards} sparkData={sparkData} fearIndex={fearIndex} barData={barData} alerts={alerts} />;
      case "heatmap": return <HeatmapPanel />;
      case "ai": return <AIPanel aiInsights={aiInsights} fearIndex={fearIndex} />;
      case "alerts": return <AlertsPanel alerts={alerts} interventions={interventions} />;
      case "cases": return <CasesPanel />;
      case "field": return <FieldPanel interventions={interventions} />;
      case "settings": return <AccessPanel />;
      default: return <OverviewPanel statCards={statCards} sparkData={sparkData} fearIndex={fearIndex} barData={barData} alerts={alerts} />;
    }
  };

  return (
    <>
      <style>{css}</style>
      <div style={{ display: "flex", height: "100vh", background: SDN_PALETTE.bg, overflow: "hidden" }}>

        {/* SIDEBAR */}
        <div style={{
          width: sidebarCollapsed ? 60 : 220,
          background: SDN_PALETTE.surface,
          borderRight: `1px solid ${SDN_PALETTE.border}`,
          display: "flex",
          flexDirection: "column",
          transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)",
          flexShrink: 0,
          overflow: "hidden",
          zIndex: 10,
        }}>
          {/* Logo */}
          <div style={{ padding: "20px 16px 16px", borderBottom: `1px solid ${SDN_PALETTE.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: `linear-gradient(135deg, ${SDN_PALETTE.accent}, ${SDN_PALETTE.teal})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: `0 0 16px ${SDN_PALETTE.accentGlow}`,
              }}>
                <Icon name="shield" size={18} color="#000"/>
              </div>
              {!sidebarCollapsed && (
                <div>
                  <div className="syne" style={{ fontWeight: 800, fontSize: 14, color: SDN_PALETTE.text, lineHeight: 1.1 }}>SDN</div>
                  <div style={{ fontSize: 9, color: SDN_PALETTE.textDim, letterSpacing: "0.1em", textTransform: "uppercase" }}>Silent Distress Network</div>
                </div>
              )}
            </div>
          </div>

          {/* Nav */}
          <div style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
            {navItems.map(item => (
              <div key={item.id} className={`sidebar-item ${activeNav === item.id ? "active" : ""}`}
                onClick={() => setActiveNav(item.id)}
                title={sidebarCollapsed ? item.label : ""}
                style={{ justifyContent: sidebarCollapsed ? "center" : "flex-start" }}>
                <Icon name={item.icon} size={16} color={activeNav === item.id ? SDN_PALETTE.accent : "currentColor"}/>
                {!sidebarCollapsed && <span>{item.label}</span>}
                {item.id === "alerts" && !sidebarCollapsed && (
                  <span style={{ marginLeft: "auto", background: SDN_PALETTE.alert, color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 10, padding: "1px 7px" }}>{alertCount}</span>
                )}
              </div>
            ))}
          </div>

          {/* User */}
          <div style={{ padding: "12px 8px", borderTop: `1px solid ${SDN_PALETTE.border}` }}>
            <div className="sidebar-item" style={{ justifyContent: sidebarCollapsed ? "center" : "flex-start" }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, #4f46e5, #7c3aed)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0 }}>AG</div>
              {!sidebarCollapsed && (
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: SDN_PALETTE.text }}>A. Gupta</div>
                  <div style={{ fontSize: 10, color: SDN_PALETTE.textDim }}>Gov. Authority</div>
                </div>
              )}
            </div>
            <div className="sidebar-item" style={{ marginTop: 4, justifyContent: sidebarCollapsed ? "center" : "flex-start" }}
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
              <div style={{ transform: sidebarCollapsed ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s" }}>
                <Icon name="chevron" size={14}/>
              </div>
              {!sidebarCollapsed && <span style={{ fontSize: 12 }}>Collapse</span>}
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* TOPBAR */}
          <div style={{
            height: 56, borderBottom: `1px solid ${SDN_PALETTE.border}`,
            display: "flex", alignItems: "center", padding: "0 20px", gap: 12,
            background: SDN_PALETTE.surface, flexShrink: 0,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
              <div style={{ position: "relative" }}>
                <Icon name="search" size={14} color={SDN_PALETTE.textDim}/>
                <div style={{ position: "absolute", top: "50%", left: 0, transform: "translateY(-50%)" }}/>
              </div>
              <input placeholder="Search regions, cases, alerts..." style={{ width: 260, border: "none", background: "transparent", padding: "6px 8px 6px 20px", fontSize: 13 }}/>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="live-badge"><span className="live-dot"/>Live</div>
              <div style={{ fontSize: 11, color: SDN_PALETTE.textDim, fontFamily: "JetBrains Mono" }}>
                {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </div>
              <select style={{ padding: "5px 10px", fontSize: 12 }}>
                <option>National View</option>
                <option>State: Maharashtra</option>
                <option>State: Delhi</option>
                <option>State: Karnataka</option>
              </select>
              <button className="btn"><Icon name="download" size={12}/>Export</button>
              <button className="btn btn-primary"><Icon name="plus" size={12}/>New Alert</button>
            </div>
          </div>

          {/* PAGE CONTENT */}
          <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
            {/* Page title */}
            <div style={{ marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div className="syne" style={{ fontSize: 22, fontWeight: 800, color: SDN_PALETTE.text }}>
                  {navItems.find(n => n.id === activeNav)?.label}
                </div>
                <div style={{ fontSize: 12, color: SDN_PALETTE.textDim, marginTop: 2 }}>
                  Last updated: {time.toLocaleString()} · Jurisdiction: National
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn"><Icon name="filter" size={12}/>Filter</button>
                <button className="btn"><Icon name="settings" size={12}/>Configure</button>
              </div>
            </div>

            <div className="fade-in" key={activeNav}>
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── OVERVIEW PANEL ───────────────────────────────────────────────────────────
function OverviewPanel({ statCards, sparkData, fearIndex, barData, alerts }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
        {statCards.map((card, i) => (
          <div key={i} className="card" style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div style={{ color: SDN_PALETTE.textDim }}><Icon name={card.icon} size={14}/></div>
              <div style={{ fontSize: 10, color: card.neg ? SDN_PALETTE.alert : SDN_PALETTE.safe, fontWeight: 600 }}>{card.delta}</div>
            </div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: card.color, lineHeight: 1.1 }}>
              {card.value}<span style={{ fontSize: 11, color: SDN_PALETTE.textDim }}>{card.unit}</span>
            </div>
            <div style={{ fontSize: 11, color: SDN_PALETTE.textMid, marginBottom: 8 }}>{card.label}</div>
            <Sparkline data={card.spark} color={card.color} height={28}/>
          </div>
        ))}
      </div>

      {/* Row 2 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {/* Fear Index */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: SDN_PALETTE.textMid, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.06em" }}>National Fear Index</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <FearGauge value={Math.round(fearIndex)}/>
            <div style={{ flex: 1, paddingLeft: 20 }}>
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: SDN_PALETTE.textDim }}>Complaint Drop</span>
                  <span className="mono" style={{ fontSize: 11, color: SDN_PALETTE.alert }}>-31%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: "69%", background: SDN_PALETTE.alert }}/>
                </div>
              </div>
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: SDN_PALETTE.textDim }}>Absenteeism</span>
                  <span className="mono" style={{ fontSize: 11, color: SDN_PALETTE.warn }}>+24%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: "24%", background: SDN_PALETTE.warn }}/>
                </div>
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: SDN_PALETTE.textDim }}>Injury Reports</span>
                  <span className="mono" style={{ fontSize: 11, color: SDN_PALETTE.warn }}>+18%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: "18%", background: SDN_PALETTE.purple }}/>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Signal Sources */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: SDN_PALETTE.textMid, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>Signal Source Activity</div>
          <div style={{ fontSize: 10, color: SDN_PALETTE.textDim, marginBottom: 14 }}>Proxy indicator contributions</div>
          <BarChart data={barData} height={110}/>
        </div>

        {/* Risk Distribution */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: SDN_PALETTE.textMid, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.06em" }}>Risk Distribution</div>
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
            <RingChart value={23} color={SDN_PALETTE.alert} size={84} label="HIGH"/>
            <RingChart value={48} max={100} color={SDN_PALETTE.warn} size={84} label="MED"/>
            <RingChart value={29} max={100} color={SDN_PALETTE.safe} size={84} label="LOW"/>
          </div>
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: 8 }}>
            {[{l:"High Risk", v:23, c:SDN_PALETTE.alert},{l:"Medium",v:48,c:SDN_PALETTE.warn},{l:"Stable",v:29,c:SDN_PALETTE.safe}].map(d=>(
              <div key={d.l} style={{ textAlign:"center" }}>
                <div className="mono" style={{ fontSize:14, fontWeight:700, color:d.c }}>{d.v}%</div>
                <div style={{ fontSize:10, color:SDN_PALETTE.textDim }}>{d.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3 */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        {/* Trend */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: SDN_PALETTE.textMid, textTransform: "uppercase", letterSpacing: "0.06em" }}>12-Month Trend Analysis</div>
              <div style={{ fontSize: 10, color: SDN_PALETTE.textDim, marginTop: 2 }}>Fear Index vs Complaint Volume</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {["3M","6M","1Y","All"].map(t=>(
                <button key={t} className="btn" style={{ padding: "4px 10px", fontSize: 11 }}>{t}</button>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ marginBottom: 4 }}>
              <div style={{ fontSize: 10, color: SDN_PALETTE.alert, marginBottom: 2, display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 20, height: 2, background: SDN_PALETTE.alert, borderRadius: 1 }}/>Fear Index
              </div>
              <Sparkline data={sparkData.fear} color={SDN_PALETTE.alert} height={60} filled/>
            </div>
            <div>
              <div style={{ fontSize: 10, color: SDN_PALETTE.accent, marginBottom: 2, display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 20, height: 2, background: SDN_PALETTE.accent, borderRadius: 1 }}/>Complaint Drop %
              </div>
              <Sparkline data={sparkData.reports} color={SDN_PALETTE.accent} height={60} filled/>
            </div>
          </div>
        </div>

        {/* Live Alerts */}
        <div className="card" style={{ padding: 20, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: SDN_PALETTE.textMid, textTransform: "uppercase", letterSpacing: "0.06em" }}>Live Alerts</div>
            <div className="alert-dot"/>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, overflowY: "auto" }}>
            {alerts.slice(0,5).map((a, i) => (
              <div key={i} style={{ padding: "8px 10px", background: SDN_PALETTE.surfaceAlt, borderRadius: 8, border: `1px solid ${SDN_PALETTE.border}`, cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span className="mono" style={{ fontSize: 10, color: SDN_PALETTE.textDim }}>{a.id}</span>
                  <span className={`tag tag-${a.risk.toLowerCase()}`} style={{ fontSize: 9, padding: "1px 6px" }}>{a.risk}</span>
                </div>
                <div style={{ fontSize: 12, color: SDN_PALETTE.text, fontWeight: 500, marginBottom: 2 }}>{a.region}</div>
                <div style={{ fontSize: 10, color: SDN_PALETTE.textDim }}>{a.type} · {a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HEATMAP PANEL ────────────────────────────────────────────────────────────
function HeatmapPanel() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="card" style={{ padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: SDN_PALETTE.text }}>Region × Month Risk Heatmap</div>
            <div style={{ fontSize: 11, color: SDN_PALETTE.textDim, marginTop: 2 }}>Fear Index score per zone over 12 months</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {[{l:"Stable",c:SDN_PALETTE.teal},{l:"Moderate",c:SDN_PALETTE.accent},{l:"Elevated",c:SDN_PALETTE.warn},{l:"Critical",c:SDN_PALETTE.alert}].map(d=>(
              <div key={d.l} style={{ display:"flex", alignItems:"center", gap:5 }}>
                <div style={{ width:12, height:12, borderRadius:2, background:d.c, opacity:0.7 }}/>
                <span style={{ fontSize:11, color:SDN_PALETTE.textDim }}>{d.l}</span>
              </div>
            ))}
          </div>
        </div>
        <HeatmapGrid/>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 14 }}>Top Risk Regions</div>
          {[
            { region: "West Zone", score: 88, city: "Mumbai + Pune" },
            { region: "North Zone", score: 82, city: "Delhi + Noida" },
            { region: "South-Central", score: 71, city: "Hyderabad + Vijaywada" },
            { region: "East Zone", score: 58, city: "Kolkata + Bhubaneswar" },
            { region: "South Zone", score: 44, city: "Chennai + Coimbatore" },
          ].map((r, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text }}>{r.region}</span>
                  <span style={{ fontSize: 11, color: SDN_PALETTE.textDim, marginLeft: 8 }}>{r.city}</span>
                </div>
                <span className="mono" style={{ fontSize: 13, color: r.score > 70 ? SDN_PALETTE.alert : r.score > 50 ? SDN_PALETTE.warn : SDN_PALETTE.safe, fontWeight: 700 }}>{r.score}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${r.score}%`, background: r.score > 70 ? SDN_PALETTE.alert : r.score > 50 ? SDN_PALETTE.warn : SDN_PALETTE.safe }}/>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 14 }}>Industry-wise Risk</div>
          {[
            { sector: "Textile & Manufacturing", score: 79, icon: "⚙️" },
            { sector: "Domestic Household", score: 73, icon: "🏠" },
            { sector: "Construction", score: 68, icon: "🏗️" },
            { sector: "Healthcare Support", score: 52, icon: "🏥" },
            { sector: "IT & Services", score: 38, icon: "💻" },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <span style={{ fontSize: 18 }}>{s.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: SDN_PALETTE.textMid }}>{s.sector}</span>
                  <span className="mono" style={{ fontSize: 12, color: s.score > 65 ? SDN_PALETTE.alert : s.score > 45 ? SDN_PALETTE.warn : SDN_PALETTE.safe, fontWeight: 700 }}>{s.score}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${s.score}%`, background: s.score > 65 ? SDN_PALETTE.alert : s.score > 45 ? SDN_PALETTE.warn : SDN_PALETTE.safe }}/>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AI PANEL ─────────────────────────────────────────────────────────────────
function AIPanel({ aiInsights, fearIndex }) {
  const models = [
    { name: "AnomalyNet v2.1", status: "Active", accuracy: 94, lastRun: "2 min ago", type: "Anomaly Detection" },
    { name: "LSTM Forecaster", status: "Active", accuracy: 87, lastRun: "5 min ago", type: "Time-series Forecast" },
    { name: "Risk Classifier v3", status: "Active", accuracy: 91, lastRun: "8 min ago", type: "Classification" },
    { name: "Correlation Engine", status: "Idle", accuracy: 82, lastRun: "15 min ago", type: "Cross-source Analysis" },
    { name: "Federated Aggregator", status: "Syncing", accuracy: 88, lastRun: "1 min ago", type: "Federated Learning" },
  ];

  const typeColor = { alert: SDN_PALETTE.alert, warn: SDN_PALETTE.warn, info: SDN_PALETTE.accent };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* AI Insights */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {aiInsights.map((ins, i) => (
          <div key={i} className="card" style={{ padding: 18, borderColor: `${typeColor[ins.type]}30` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontSize: 10, color: typeColor[ins.type], fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {ins.type === "alert" ? "⚠ Critical Finding" : ins.type === "warn" ? "△ Warning" : "ⓘ Insight"}
              </div>
              <div className="mono" style={{ fontSize: 10, color: SDN_PALETTE.textDim }}>{ins.model}</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: SDN_PALETTE.text, marginBottom: 6 }}>{ins.title}</div>
            <div style={{ fontSize: 12, color: SDN_PALETTE.textMid, lineHeight: 1.6, marginBottom: 12 }}>{ins.desc}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 11, color: SDN_PALETTE.textDim }}>Confidence</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div className="progress-bar" style={{ width: 80 }}>
                  <div className="progress-fill" style={{ width: `${ins.confidence}%`, background: typeColor[ins.type] }}/>
                </div>
                <span className="mono" style={{ fontSize: 12, color: typeColor[ins.type], fontWeight: 700 }}>{ins.confidence}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Model Status */}
      <div className="card" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 16 }}>AI Model Status</div>
        <table>
          <thead>
            <tr>
              <th>Model</th><th>Type</th><th>Accuracy</th><th>Status</th><th>Last Inference</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {models.map((m, i) => (
              <tr key={i}>
                <td style={{ color: SDN_PALETTE.text, fontWeight: 500 }}>{m.name}</td>
                <td>{m.type}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div className="progress-bar" style={{ width: 60 }}>
                      <div className="progress-fill" style={{ width: `${m.accuracy}%`, background: SDN_PALETTE.accent }}/>
                    </div>
                    <span className="mono" style={{ fontSize: 12, color: SDN_PALETTE.accent }}>{m.accuracy}%</span>
                  </div>
                </td>
                <td>
                  <span className={`tag ${m.status === "Active" ? "tag-low" : m.status === "Syncing" ? "tag-medium" : "tag-high"}`}
                    style={{ fontSize: 10 }}>
                    {m.status}
                  </span>
                </td>
                <td className="mono" style={{ fontSize: 11 }}>{m.lastRun}</td>
                <td>
                  <button className="btn" style={{ padding: "4px 10px", fontSize: 11 }}>View Output</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Data Pipeline */}
      <div className="card" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 16 }}>Federated Data Pipeline</div>
        <div style={{ display: "flex", alignItems: "center", gap: 0, overflowX: "auto" }}>
          {[
            { label: "Hospital Systems", sub: "14 sources", color: SDN_PALETTE.teal },
            { label: "Police Records", sub: "8 stations", color: SDN_PALETTE.accent },
            { label: "NGO Reports", sub: "22 orgs", color: SDN_PALETTE.purple },
            { label: "Workplace API", sub: "67 firms", color: SDN_PALETTE.warn },
            { label: "Survey Module", sub: "3,200 resp.", color: SDN_PALETTE.alert },
            { label: "AI Aggregator", sub: "Federated", color: SDN_PALETTE.text },
            { label: "Risk Engine", sub: "Output", color: SDN_PALETTE.safe },
          ].map((step, i, arr) => (
            <div key={i} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
              <div style={{
                padding: "10px 14px", borderRadius: 10,
                background: `${step.color}15`, border: `1px solid ${step.color}40`,
                textAlign: "center", minWidth: 100,
              }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: step.color }}>{step.label}</div>
                <div style={{ fontSize: 10, color: SDN_PALETTE.textDim, marginTop: 2 }}>{step.sub}</div>
              </div>
              {i < arr.length - 1 && (
                <div style={{ width: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ height: 1, width: "100%", background: `linear-gradient(to right, ${step.color}60, ${arr[i+1].color}60)`, position: "relative" }}>
                    <div style={{ position: "absolute", right: -3, top: -4, color: arr[i+1].color, fontSize: 10 }}>▶</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: "8px 12px", background: SDN_PALETTE.surfaceAlt, borderRadius: 8, fontSize: 11, color: SDN_PALETTE.textDim }}>
          🔒 <strong style={{ color: SDN_PALETTE.textMid }}>Privacy-Preserving:</strong> Raw data never leaves source systems. Only encrypted model gradients are transmitted. Differential privacy (ε=0.1) applied at each node.
        </div>
      </div>
    </div>
  );
}

// ─── ALERTS PANEL ─────────────────────────────────────────────────────────────
function AlertsPanel({ alerts, interventions }) {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 16 }}>
      <div className="card" style={{ overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${SDN_PALETTE.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text }}>Active Alerts ({alerts.length})</div>
          <div style={{ display: "flex", gap: 6 }}>
            {["All","High","Medium","Low"].map(f => (
              <button key={f} className="btn" style={{ padding: "4px 10px", fontSize: 11 }}>{f}</button>
            ))}
          </div>
        </div>
        <table>
          <thead>
            <tr><th>Alert ID</th><th>Region</th><th>Type</th><th>Risk</th><th>Score</th><th>Source</th><th>Time</th><th></th></tr>
          </thead>
          <tbody>
            {alerts.map((a, i) => (
              <tr key={i} onClick={() => setSelected(a)} style={{ cursor: "pointer", background: selected?.id === a.id ? "rgba(0,180,216,0.05)" : "transparent" }}>
                <td className="mono" style={{ fontSize: 11, color: SDN_PALETTE.accent }}>{a.id}</td>
                <td style={{ color: SDN_PALETTE.text, fontWeight: 500 }}>{a.region}</td>
                <td>{a.type}</td>
                <td><span className={`tag tag-${a.risk.toLowerCase()}`}>{a.risk}</span></td>
                <td className="mono" style={{ color: a.score > 70 ? SDN_PALETTE.alert : a.score > 50 ? SDN_PALETTE.warn : SDN_PALETTE.safe, fontWeight: 700 }}>{a.score}</td>
                <td style={{ fontSize: 11 }}>{a.source}</td>
                <td className="mono" style={{ fontSize: 11 }}>{a.time}</td>
                <td><button className="btn" style={{ padding: "4px 10px", fontSize: 11 }}><Icon name="eye" size={11}/>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {selected ? (
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div className="mono" style={{ fontSize: 11, color: SDN_PALETTE.accent, marginBottom: 4 }}>{selected.id}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: SDN_PALETTE.text }}>{selected.region}</div>
              </div>
              <span className={`tag tag-${selected.risk.toLowerCase()}`}>{selected.risk}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
              {[["Type", selected.type],["Risk Score", selected.score],["Source", selected.source],["Detected", selected.time]].map(([k,v])=>(
                <div key={k} style={{ padding: "8px 10px", background: SDN_PALETTE.surfaceAlt, borderRadius: 8 }}>
                  <div style={{ fontSize: 10, color: SDN_PALETTE.textDim }}>{k}</div>
                  <div style={{ fontSize: 13, color: SDN_PALETTE.text, fontWeight: 500, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>Dispatch Team</button>
              <button className="btn" style={{ flex: 1, justifyContent: "center" }}>Open Case</button>
            </div>
          </div>
        ) : (
          <div className="card" style={{ padding: 20, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 160 }}>
            <div style={{ textAlign: "center", color: SDN_PALETTE.textDim }}>
              <Icon name="eye" size={28} color={SDN_PALETTE.textDim}/>
              <div style={{ marginTop: 8, fontSize: 12 }}>Select an alert to view details</div>
            </div>
          </div>
        )}

        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 12 }}>Active Interventions</div>
          {interventions.map((r, i) => (
            <div key={i} style={{ marginBottom: 10, padding: "10px 12px", background: SDN_PALETTE.surfaceAlt, borderRadius: 8, border: `1px solid ${SDN_PALETTE.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text }}>{r.region}</span>
                <span className={`tag ${r.status === "Deployed" ? "tag-low" : r.status === "En Route" ? "tag-medium" : "tag-high"}`} style={{ fontSize: 10 }}>{r.status}</span>
              </div>
              <div style={{ fontSize: 11, color: SDN_PALETTE.textDim }}>{r.type} · {r.officers} officers</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CASES PANEL ─────────────────────────────────────────────────────────────
function CasesPanel() {
  const cases = [
    { id: "CASE-2847", region: "Mumbai West", status: "Investigation", opened: "2025-04-18", priority: "High", assigned: "Unit-7", signals: 5 },
    { id: "CASE-2846", region: "Delhi NCR", status: "Monitoring", opened: "2025-04-15", priority: "High", assigned: "Unit-3", signals: 8 },
    { id: "CASE-2845", region: "Pune North", status: "Resolved", opened: "2025-04-10", priority: "Medium", assigned: "Unit-5", signals: 3 },
    { id: "CASE-2844", region: "Chennai East", status: "Monitoring", opened: "2025-04-08", priority: "Medium", assigned: "Unit-2", signals: 4 },
    { id: "CASE-2843", region: "Bengaluru", status: "Investigation", opened: "2025-04-03", priority: "Low", assigned: "Unit-9", signals: 2 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[
          { label: "Total Cases", value: "284", color: SDN_PALETTE.accent },
          { label: "Under Investigation", value: "47", color: SDN_PALETTE.alert },
          { label: "Monitoring", value: "128", color: SDN_PALETTE.warn },
          { label: "Resolved (YTD)", value: "109", color: SDN_PALETTE.safe },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: 16 }}>
            <div className="mono" style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: SDN_PALETTE.textDim, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${SDN_PALETTE.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text }}>Case Investigation Panel</div>
            <div style={{ display: "flex", gap: 6 }}>
              <input placeholder="Search cases..." style={{ width: 180 }}/>
              <button className="btn"><Icon name="filter" size={12}/>Filter</button>
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr><th>Case ID</th><th>Region</th><th>Priority</th><th>Status</th><th>Signals</th><th>Assigned</th><th>Opened</th><th>Access</th></tr>
          </thead>
          <tbody>
            {cases.map((c, i) => (
              <tr key={i}>
                <td className="mono" style={{ fontSize: 12, color: SDN_PALETTE.accent }}>{c.id}</td>
                <td style={{ color: SDN_PALETTE.text, fontWeight: 500 }}>{c.region}</td>
                <td><span className={`tag tag-${c.priority.toLowerCase()}`}>{c.priority}</span></td>
                <td>
                  <span style={{ fontSize: 12, color: c.status === "Investigation" ? SDN_PALETTE.alert : c.status === "Resolved" ? SDN_PALETTE.safe : SDN_PALETTE.warn, fontWeight: 600 }}>{c.status}</span>
                </td>
                <td className="mono" style={{ fontSize: 12 }}>{c.signals}</td>
                <td style={{ fontSize: 12 }}>{c.assigned}</td>
                <td className="mono" style={{ fontSize: 11 }}>{c.opened}</td>
                <td>
                  <button className="btn" style={{ padding: "4px 10px", fontSize: 11 }}>
                    <Icon name="lock" size={11}/>Restricted
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── FIELD PANEL ─────────────────────────────────────────────────────────────
function FieldPanel({ interventions }) {
  const officers = [
    { name: "Priya Sharma", unit: "Unit-3", region: "Delhi NCR", status: "Active", cases: 3, role: "Senior Investigator" },
    { name: "Anjali Mehta", unit: "Unit-7", region: "Mumbai West", status: "En Route", cases: 2, role: "Field Officer" },
    { name: "Kavita Singh", unit: "Unit-5", region: "Pune North", status: "Available", cases: 1, role: "NGO Coordinator" },
    { name: "Rekha Nair", unit: "Unit-2", region: "Chennai East", status: "Active", cases: 4, role: "Field Officer" },
    { name: "Sunita Rao", unit: "Unit-9", region: "Bengaluru", status: "Active", cases: 2, role: "Crisis Counselor" },
  ];

  const statusColor = { Active: SDN_PALETTE.safe, "En Route": SDN_PALETTE.warn, Available: SDN_PALETTE.accent };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {[
          { label: "Officers Active", value: "34", color: SDN_PALETTE.safe },
          { label: "NGOs Connected", value: "22", color: SDN_PALETTE.accent },
          { label: "Pending Deployments", value: "7", color: SDN_PALETTE.warn },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 16 }}>
            <div className="mono" style={{ fontSize: 32, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 13, color: SDN_PALETTE.textMid }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${SDN_PALETTE.border}`, fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text }}>Field Officers Directory</div>
        <table>
          <thead>
            <tr><th>Officer</th><th>Unit</th><th>Role</th><th>Region</th><th>Cases</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {officers.map((o, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${SDN_PALETTE.teal}, ${SDN_PALETTE.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>
                      {o.name.split(" ").map(n=>n[0]).join("")}
                    </div>
                    <span style={{ color: SDN_PALETTE.text, fontWeight: 500, fontSize: 13 }}>{o.name}</span>
                  </div>
                </td>
                <td className="mono" style={{ fontSize: 12, color: SDN_PALETTE.accent }}>{o.unit}</td>
                <td style={{ fontSize: 12 }}>{o.role}</td>
                <td style={{ fontSize: 12 }}>{o.region}</td>
                <td className="mono" style={{ fontSize: 12 }}>{o.cases}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor[o.status] }}/>
                    <span style={{ fontSize: 12, color: statusColor[o.status], fontWeight: 600 }}>{o.status}</span>
                  </div>
                </td>
                <td>
                  <button className="btn" style={{ padding: "4px 10px", fontSize: 11 }}>Assign Case</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── ACCESS PANEL ─────────────────────────────────────────────────────────────
function AccessPanel() {
  const roles = [
    { role: "Government Authority", permissions: ["Full Dashboard", "Identifiable Data", "Case Management", "Export"], users: 12, color: SDN_PALETTE.alert },
    { role: "NGO Coordinator", permissions: ["Area Insights", "Anonymized Data", "Incident Reports", "Field Interface"], users: 34, color: SDN_PALETTE.warn },
    { role: "Field Officer", permissions: ["Field Interface", "Area Alerts", "Case View (Limited)"], users: 87, color: SDN_PALETTE.accent },
    { role: "Data Analyst", permissions: ["Analytics Dashboard", "Anonymized Data", "Export (Sanitized)"], users: 23, color: SDN_PALETTE.purple },
    { role: "System Admin", permissions: ["Full System Access", "User Management", "Audit Logs"], users: 4, color: SDN_PALETTE.teal },
  ];

  const auditLog = [
    { user: "A. Gupta", action: "Accessed Case CASE-2847", time: "10:24:31", level: "Authority", sensitiveData: true },
    { user: "P. Sharma", action: "Exported Alert Report", time: "10:18:05", level: "Officer", sensitiveData: false },
    { user: "K. Singh", action: "Updated Case Status", time: "09:55:12", level: "NGO", sensitiveData: false },
    { user: "System", action: "Model Inference Run", time: "09:50:00", level: "System", sensitiveData: false },
    { user: "A. Gupta", action: "Viewed Identifiable Record", time: "09:42:18", level: "Authority", sensitiveData: true },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 16 }}>Role-Based Access Control (RBAC)</div>
          {roles.map((r, i) => (
            <div key={i} style={{ marginBottom: 14, padding: "12px 14px", background: SDN_PALETTE.surfaceAlt, borderRadius: 10, border: `1px solid ${r.color}20` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: r.color }}>{r.role}</div>
                <span style={{ fontSize: 11, color: SDN_PALETTE.textDim }}>{r.users} users</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {r.permissions.map((p, j) => (
                  <span key={j} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: `${r.color}15`, color: r.color, border: `1px solid ${r.color}30` }}>{p}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 8 }}>Security Status</div>
            {[
              { label: "End-to-End Encryption", status: "Active", color: SDN_PALETTE.safe },
              { label: "Differential Privacy (ε=0.1)", status: "Enabled", color: SDN_PALETTE.safe },
              { label: "Federated Learning", status: "Syncing", color: SDN_PALETTE.warn },
              { label: "Audit Log Integrity", status: "Verified", color: SDN_PALETTE.safe },
              { label: "Data Anonymization", status: "Active", color: SDN_PALETTE.safe },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < 4 ? `1px solid ${SDN_PALETTE.border}` : "none" }}>
                <span style={{ fontSize: 12, color: SDN_PALETTE.textMid }}>{s.label}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: s.color }}>● {s.status}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 20, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: SDN_PALETTE.text, marginBottom: 12 }}>Audit Log</div>
            {auditLog.map((l, i) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: i < auditLog.length - 1 ? `1px solid ${SDN_PALETTE.border}` : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                  <span style={{ fontSize: 12, color: SDN_PALETTE.text, fontWeight: 500 }}>{l.user}</span>
                  <span className="mono" style={{ fontSize: 10, color: SDN_PALETTE.textDim }}>{l.time}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: SDN_PALETTE.textMid }}>{l.action}</span>
                  {l.sensitiveData && (
                    <span style={{ fontSize: 10, color: SDN_PALETTE.alert, background: SDN_PALETTE.alertDim, padding: "1px 6px", borderRadius: 4, fontWeight: 600 }}>SENSITIVE</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
