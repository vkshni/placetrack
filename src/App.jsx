import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const COLLEGES = ["IIT Delhi", "BITS Pilani", "NIT Trichy", "VIT Vellore", "DTU Delhi", "NSUT Delhi"];
const BRANCHES = ["CSE", "IT", "ECE", "EEE", "Mech", "Civil"];

const COMPANIES = [
  { id: 1, name: "Google", logo: "G", color: "#4285F4", sector: "Product", package: 45, cgpa: 8.0, branches: ["CSE", "IT", "ECE"], rounds: 4, status: "open", deadline: "2024-04-10", hires: { "IIT Delhi": 8, "BITS Pilani": 5, "NIT Trichy": 3, "VIT Vellore": 2, "DTU Delhi": 4, "NSUT Delhi": 2 } },
  { id: 2, name: "Microsoft", logo: "M", color: "#00A4EF", sector: "Product", package: 42, cgpa: 7.5, branches: ["CSE", "IT"], rounds: 4, status: "open", deadline: "2024-04-15", hires: { "IIT Delhi": 6, "BITS Pilani": 4, "NIT Trichy": 4, "VIT Vellore": 3, "DTU Delhi": 5, "NSUT Delhi": 3 } },
  { id: 3, name: "Amazon", logo: "A", color: "#FF9900", sector: "Product", package: 38, cgpa: 7.5, branches: ["CSE", "IT", "ECE"], rounds: 5, status: "upcoming", deadline: "2024-05-01", hires: { "IIT Delhi": 12, "BITS Pilani": 8, "NIT Trichy": 6, "VIT Vellore": 5, "DTU Delhi": 7, "NSUT Delhi": 4 } },
  { id: 4, name: "Goldman Sachs", logo: "GS", color: "#0066CC", sector: "Finance", package: 30, cgpa: 7.0, branches: ["CSE", "IT", "ECE", "EEE", "Mech"], rounds: 3, status: "open", deadline: "2024-04-08", hires: { "IIT Delhi": 4, "BITS Pilani": 3, "NIT Trichy": 2, "VIT Vellore": 1, "DTU Delhi": 3, "NSUT Delhi": 2 } },
  { id: 5, name: "Flipkart", logo: "F", color: "#2874F0", sector: "Product", package: 32, cgpa: 7.0, branches: ["CSE", "IT"], rounds: 4, status: "open", deadline: "2024-04-20", hires: { "IIT Delhi": 5, "BITS Pilani": 4, "NIT Trichy": 3, "VIT Vellore": 4, "DTU Delhi": 6, "NSUT Delhi": 3 } },
  { id: 6, name: "Deloitte", logo: "D", color: "#86BC25", sector: "Consulting", package: 8, cgpa: 6.0, branches: ["CSE", "IT", "ECE", "EEE", "Mech", "Civil"], rounds: 2, status: "closed", deadline: "2024-03-15", hires: { "IIT Delhi": 20, "BITS Pilani": 18, "NIT Trichy": 22, "VIT Vellore": 35, "DTU Delhi": 25, "NSUT Delhi": 28 } },
  { id: 7, name: "Infosys", logo: "IN", color: "#007CC3", sector: "Service", package: 6.5, cgpa: 6.5, branches: ["CSE", "IT", "ECE", "EEE", "Mech", "Civil"], rounds: 2, status: "open", deadline: "2024-04-25", hires: { "IIT Delhi": 15, "BITS Pilani": 12, "NIT Trichy": 30, "VIT Vellore": 60, "DTU Delhi": 40, "NSUT Delhi": 45 } },
  { id: 8, name: "Zomato", logo: "Z", color: "#E23744", sector: "Product", package: 28, cgpa: 7.0, branches: ["CSE", "IT"], rounds: 3, status: "upcoming", deadline: "2024-05-05", hires: { "IIT Delhi": 3, "BITS Pilani": 2, "NIT Trichy": 2, "VIT Vellore": 2, "DTU Delhi": 3, "NSUT Delhi": 2 } },
  { id: 9, name: "Paytm", logo: "P", color: "#00BAF2", sector: "Product", package: 22, cgpa: 6.5, branches: ["CSE", "IT", "ECE"], rounds: 3, status: "open", deadline: "2024-04-18", hires: { "IIT Delhi": 4, "BITS Pilani": 3, "NIT Trichy": 4, "VIT Vellore": 5, "DTU Delhi": 6, "NSUT Delhi": 4 } },
  { id: 10, name: "TCS", logo: "T", color: "#CC0000", sector: "Service", package: 7, cgpa: 6.0, branches: ["CSE", "IT", "ECE", "EEE", "Mech", "Civil"], rounds: 2, status: "closed", deadline: "2024-03-20", hires: { "IIT Delhi": 10, "BITS Pilani": 8, "NIT Trichy": 45, "VIT Vellore": 80, "DTU Delhi": 55, "NSUT Delhi": 60 } },
];

const MONTHLY_TREND = [
  { month: "Aug", offers: 2, shortlists: 8, applications: 18 },
  { month: "Sep", offers: 5, shortlists: 15, applications: 32 },
  { month: "Oct", offers: 8, shortlists: 22, applications: 45 },
  { month: "Nov", offers: 12, shortlists: 30, applications: 58 },
  { month: "Dec", offers: 15, shortlists: 35, applications: 62 },
  { month: "Jan", offers: 18, shortlists: 40, applications: 70 },
  { month: "Feb", offers: 22, shortlists: 48, applications: 78 },
  { month: "Mar", offers: 28, shortlists: 55, applications: 85 },
];

const SECTOR_DATA = [
  { sector: "Product", avg: 36, count: 6, color: "#6366F1" },
  { sector: "Finance", avg: 28, count: 2, color: "#F59E0B" },
  { sector: "Consulting", avg: 12, count: 2, color: "#10B981" },
  { sector: "Service", avg: 7, count: 4, color: "#3B82F6" },
];

const BRANCH_PLACEMENT = [
  { branch: "CSE", pct: 94, avg: 28, total: 240 },
  { branch: "IT", pct: 89, avg: 24, total: 180 },
  { branch: "ECE", pct: 82, avg: 18, total: 200 },
  { branch: "EEE", pct: 76, avg: 14, total: 160 },
  { branch: "Mech", pct: 68, avg: 9, total: 190 },
  { branch: "Civil", pct: 61, avg: 7, total: 150 },
];

const MY_APPLICATIONS = [
  { company: "Google", status: "shortlisted", date: "Mar 2", package: 45 },
  { company: "Microsoft", status: "applied", date: "Mar 5", package: 42 },
  { company: "Goldman Sachs", status: "rejected", date: "Feb 20", package: 30 },
  { company: "Deloitte", status: "offer", date: "Mar 10", package: 8 },
  { company: "Flipkart", status: "applied", date: "Mar 12", package: 32 },
  { company: "Paytm", status: "shortlisted", date: "Mar 14", package: 22 },
];

const STATUS_CFG = {
  applied: { color: "#60A5FA", bg: "rgba(96,165,250,0.12)", label: "Applied" },
  shortlisted: { color: "#A78BFA", bg: "rgba(167,139,250,0.12)", label: "Shortlisted" },
  offer: { color: "#34D399", bg: "rgba(52,211,153,0.12)", label: "Offer 🎉" },
  rejected: { color: "#F87171", bg: "rgba(248,113,113,0.12)", label: "Rejected" },
};

const daysLeft = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);
const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

// ─── MINI CHART COMPONENTS ────────────────────────────────────────────────────
function BarChart({ data, valueKey, labelKey, color = "#6366F1", height = 120 }) {
  const max = Math.max(...data.map(d => d[valueKey]));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height, paddingTop: 8 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ fontSize: 10, color: "#555", fontWeight: 600 }}>{d[valueKey]}</div>
          <div style={{ width: "100%", background: color, borderRadius: "4px 4px 0 0", height: `${(d[valueKey] / max) * 80}%`, minHeight: 4, transition: "height 1s ease", opacity: 0.7 + (i / data.length) * 0.3 }} />
          <div style={{ fontSize: 10, color: "#666", whiteSpace: "nowrap" }}>{d[labelKey]}</div>
        </div>
      ))}
    </div>
  );
}

function LineChart({ data, keys, colors, height = 120 }) {
  const allVals = data.flatMap(d => keys.map(k => d[k]));
  const max = Math.max(...allVals);
  const w = 100 / (data.length - 1);
  return (
    <div style={{ position: "relative", height, paddingTop: 8 }}>
      <svg width="100%" height={height} style={{ overflow: "visible" }}>
        {keys.map((key, ki) => {
          const points = data.map((d, i) => `${i * w}%,${height - (d[key] / max) * (height - 20)}`).join(" ");
          return (
            <g key={key}>
              <polyline points={points} fill="none" stroke={colors[ki]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
              {data.map((d, i) => (
                <circle key={i} cx={`${i * w}%`} cy={height - (d[key] / max) * (height - 20)} r="3" fill={colors[ki]} />
              ))}
            </g>
          );
        })}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        {data.map((d, i) => <span key={i} style={{ fontSize: 10, color: "#555" }}>{d.month}</span>)}
      </div>
    </div>
  );
}

function DonutChart({ segments, size = 120 }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  let cumulative = 0;
  const r = 40; const cx = size / 2; const cy = size / 2;
  const paths = segments.map(seg => {
    const startAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
    cumulative += seg.value;
    const endAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle); const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle); const y2 = cy + r * Math.sin(endAngle);
    const largeArc = seg.value / total > 0.5 ? 1 : 0;
    return { path: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`, color: seg.color, label: seg.label, value: seg.value };
  });
  return (
    <svg width={size} height={size}>
      {paths.map((p, i) => <path key={i} d={p.path} fill={p.color} opacity="0.85" />)}
      <circle cx={cx} cy={cy} r={r * 0.55} fill="#0D0D18" />
    </svg>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("analytics");
  const [college, setCollege] = useState("VIT Vellore");
  const [branch, setBranch] = useState("CSE");
  const [cgpa, setCgpa] = useState(8.2);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [sectorFilter, setSectorFilter] = useState("all");
  const [onboarded, setOnboarded] = useState(false);
  const [obStep, setObStep] = useState(0);
  const [obCollege, setObCollege] = useState("VIT Vellore");
  const [obBranch, setObBranch] = useState("CSE");
  const [obCgpa, setObCgpa] = useState("8.2");

  const eligible = COMPANIES.filter(c => c.branches.includes(branch) && c.cgpa <= cgpa);
  const myApps = MY_APPLICATIONS;
  const offers = myApps.filter(a => a.status === "offer");
  const shortlisted = myApps.filter(a => a.status === "shortlisted");
  const applied = myApps.filter(a => ["applied", "shortlisted", "offer"].includes(a.status));
  const convRate = applied.length ? Math.round((offers.length / applied.length) * 100) : 0;
  const collegeHires = COMPANIES.reduce((sum, c) => sum + (c.hires[college] || 0), 0);
  const avgPkg = Math.round(offers.reduce((s, a) => s + a.package, 0) / (offers.length || 1));

  // Onboarding
  if (!onboarded) {
    return (
      <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#08081   2", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800&family=Cabinet+Grotesk:wght@700;800;900&display=swap');*{box-sizing:border-box;margin:0;padding:0}`}</style>
        <div style={{ width: "100%", maxWidth: 480, padding: 40 }}>
          {/* Progress */}
          <div style={{ display: "flex", gap: 6, marginBottom: 40 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ flex: 1, height: 3, borderRadius: 3, background: i <= obStep ? "#6366F1" : "#1C1C30", transition: "background .3s" }} />
            ))}
          </div>

          {obStep === 0 && (
            <div>
              <div style={{ fontSize: 40, marginBottom: 16 }}>🎯</div>
              <h1 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 32, fontWeight: 900, color: "#F0F0FF", lineHeight: 1.1, marginBottom: 12 }}>
                Track your placement.<br />Beat your batch.
              </h1>
              <p style={{ color: "#666", fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
                PlaceTrack gives you real analytics on companies visiting your college, your odds of getting shortlisted, and what your seniors experienced.
              </p>
              <button onClick={() => setObStep(1)} style={{ width: "100%", background: "linear-gradient(135deg,#6366F1,#8B5CF6)", color: "#fff", border: "none", borderRadius: 14, padding: "15px 24px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                Get Started — It's Free →
              </button>
            </div>
          )}

          {obStep === 1 && (
            <div>
              <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 26, fontWeight: 900, color: "#F0F0FF", marginBottom: 8 }}>Your college & branch</h2>
              <p style={{ color: "#666", fontSize: 14, marginBottom: 28 }}>We'll show you only companies that visit your campus.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
                <div>
                  <label style={{ fontSize: 12, color: "#888", fontWeight: 600, letterSpacing: ".5px", textTransform: "uppercase", display: "block", marginBottom: 8 }}>College</label>
                  <select value={obCollege} onChange={e => setObCollege(e.target.value)}
                    style={{ width: "100%", background: "#13131F", border: "1px solid #2A2A3E", color: "#F0F0FF", borderRadius: 12, padding: "13px 16px", fontSize: 15, outline: "none", fontFamily: "inherit", appearance: "none" }}>
                    {COLLEGES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#888", fontWeight: 600, letterSpacing: ".5px", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Branch</label>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                    {BRANCHES.map(b => (
                      <button key={b} onClick={() => setObBranch(b)}
                        style={{ background: obBranch === b ? "linear-gradient(135deg,#6366F1,#8B5CF6)" : "#13131F", border: obBranch === b ? "none" : "1px solid #2A2A3E", color: obBranch === b ? "#fff" : "#888", borderRadius: 10, padding: "10px 8px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={() => setObStep(2)} style={{ width: "100%", background: "linear-gradient(135deg,#6366F1,#8B5CF6)", color: "#fff", border: "none", borderRadius: 14, padding: "15px 24px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                Next →
              </button>
            </div>
          )}

          {obStep === 2 && (
            <div>
              <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 26, fontWeight: 900, color: "#F0F0FF", marginBottom: 8 }}>Your CGPA</h2>
              <p style={{ color: "#666", fontSize: 14, marginBottom: 28 }}>We'll show your eligibility and predict shortlist chances.</p>
              <div style={{ background: "#13131F", border: "1px solid #2A2A3E", borderRadius: 16, padding: 28, textAlign: "center", marginBottom: 32 }}>
                <div style={{ fontSize: 64, fontWeight: 800, color: "#6366F1", fontFamily: "'Cabinet Grotesk', sans-serif", lineHeight: 1 }}>{obCgpa}</div>
                <input type="range" min="5" max="10" step="0.1" value={obCgpa} onChange={e => setObCgpa(e.target.value)}
                  style={{ width: "100%", marginTop: 20, accentColor: "#6366F1" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#555", marginTop: 4 }}>
                  <span>5.0</span><span>10.0</span>
                </div>
              </div>
              <button onClick={() => { setCollege(obCollege); setBranch(obBranch); setCgpa(parseFloat(obCgpa)); setOnboarded(true); }}
                style={{ width: "100%", background: "linear-gradient(135deg,#6366F1,#8B5CF6)", color: "#fff", border: "none", borderRadius: 14, padding: "15px 24px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                Show My Dashboard 🚀
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─── MAIN APP ───
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#080812", minHeight: "100vh", color: "#E0E0F0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800&family=Cabinet+Grotesk:wght@700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#0a0a14}::-webkit-scrollbar-thumb{background:#1e1e30;border-radius:4px}
        .card{background:#0E0E1C;border:1px solid #18182A;border-radius:18px}
        .hover{transition:all .2s;cursor:pointer}.hover:hover{border-color:#6366F1!important;transform:translateY(-2px);box-shadow:0 8px 30px rgba(99,102,241,.12)}
        .inp{background:#13131F;border:1px solid #1E1E30;color:#E0E0F0;border-radius:10px;padding:9px 14px;font-size:13px;outline:none;font-family:inherit;transition:border .2s}.inp:focus{border-color:#6366F1}
        select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath fill='%23555' d='M5 6L0 0h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center;padding-right:28px!important}
        .tab{padding:8px 16px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:600;transition:all .2s;color:#555;border:none;background:none;font-family:inherit;white-space:nowrap}
        .tab.on{background:#13131F;color:#E0E0F0;border:1px solid #1E1E30}
        .tab:hover:not(.on){color:#A0A0C0}
        .btn{background:linear-gradient(135deg,#6366F1,#8B5CF6);color:#fff;border:none;border-radius:10px;padding:9px 18px;cursor:pointer;font-weight:700;font-size:13px;transition:all .2s;font-family:inherit}
        .btn:hover{transform:translateY(-1px);box-shadow:0 4px 20px rgba(99,102,241,.35)}
        .badge{border-radius:20px;padding:3px 11px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.4px}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .ani{animation:fadeUp .35s ease}
        @keyframes countUp{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
        .count{animation:countUp .5s ease}
        .glow{box-shadow:0 0 0 1px #6366F133,0 8px 32px rgba(99,102,241,.15)}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{ background: "#0A0A16", borderBottom: "1px solid #14142A", padding: "0 28px", display: "flex", alignItems: "center", gap: 20, height: 58, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 8 }}>
          <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#6366F1,#8B5CF6)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🎯</div>
          <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 900, fontSize: 17, letterSpacing: "-0.5px" }}>PlaceTrack</span>
        </div>
        <div style={{ display: "flex", gap: 4, flex: 1, overflowX: "auto" }}>
          {[["analytics", "📊 Analytics"], ["companies", "🏢 Companies"], ["compare", "⚡ Compare"], ["tracker", "✅ My Apps"]].map(([id, label]) => (
            <button key={id} className={`tab ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
          <select className="inp" value={college} onChange={e => setCollege(e.target.value)} style={{ fontSize: 12 }}>{COLLEGES.map(c => <option key={c}>{c}</option>)}</select>
          <select className="inp" value={branch} onChange={e => setBranch(e.target.value)} style={{ width: 76, fontSize: 12 }}>{BRANCHES.map(b => <option key={b}>{b}</option>)}</select>
          <div style={{ display: "flex", alignItems: "center", gap: 5, background: "#13131F", border: "1px solid #1E1E30", borderRadius: 10, padding: "5px 12px" }}>
            <span style={{ fontSize: 11, color: "#555" }}>CGPA</span>
            <input type="number" value={cgpa} onChange={e => setCgpa(parseFloat(e.target.value) || 0)} step="0.1" min="0" max="10"
              style={{ background: "none", border: "none", color: "#E0E0F0", width: 36, fontSize: 13, fontWeight: 700, outline: "none" }} />
          </div>
        </div>
      </nav>

      <div style={{ padding: "24px 28px", maxWidth: 1440, margin: "0 auto" }}>

        {/* ══════════ ANALYTICS TAB ══════════ */}
        {tab === "analytics" && (
          <div className="ani">
            {/* Header */}
            <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <h1 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 28, fontWeight: 900, letterSpacing: "-0.5px", lineHeight: 1, marginBottom: 6 }}>
                  Your Placement Analytics
                </h1>
                <p style={{ color: "#555", fontSize: 14 }}>
                  {college} · {branch} · CGPA {cgpa} · <span style={{ color: "#6366F1", fontWeight: 600 }}>{eligible.length} companies eligible</span>
                </p>
              </div>
              <div style={{ background: "linear-gradient(135deg,#6366F133,#8B5CF611)", border: "1px solid #6366F133", borderRadius: 12, padding: "10px 18px", textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "#888", marginBottom: 2 }}>Placement Season</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#A5B4FC" }}>Aug 2023 – May 2024</div>
              </div>
            </div>

            {/* KPI Row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 14, marginBottom: 20 }}>
              {[
                { l: "Eligible", v: eligible.length, sub: "companies", c: "#6366F1", i: "🏢" },
                { l: "Applied", v: applied.length, sub: "this season", c: "#60A5FA", i: "📤" },
                { l: "Shortlisted", v: shortlisted.length, sub: "waiting on you", c: "#A78BFA", i: "⭐" },
                { l: "Offers", v: offers.length, sub: "in hand", c: "#34D399", i: "🎉" },
                { l: "Conv. Rate", v: `${convRate}%`, sub: "app → offer", c: "#FBBF24", i: "📈" },
                { l: "Best Package", v: `${offers.length ? Math.max(...offers.map(a => a.package)) : 0} LPA`, sub: "highest offer", c: "#F472B6", i: "💰" },
              ].map(s => (
                <div key={s.l} className="card count" style={{ padding: 18, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 12, right: 14, fontSize: 20, opacity: .25 }}>{s.i}</div>
                  <div style={{ fontSize: 11, color: "#555", fontWeight: 600, letterSpacing: ".4px", textTransform: "uppercase", marginBottom: 8 }}>{s.l}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: s.c, fontFamily: "'Cabinet Grotesk', sans-serif", lineHeight: 1 }}>{s.v}</div>
                  <div style={{ fontSize: 11, color: "#444", marginTop: 5 }}>{s.sub}</div>
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${s.c}44,transparent)` }} />
                </div>
              ))}
            </div>

            {/* Charts Row 1 */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 18, marginBottom: 18 }}>
              {/* Trend Line Chart */}
              <div className="card" style={{ padding: 22 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <h3 style={{ fontWeight: 700, fontSize: 15 }}>Season Trend</h3>
                  <div style={{ display: "flex", gap: 12, fontSize: 11 }}>
                    {[["Applications", "#6366F1"], ["Shortlists", "#A78BFA"], ["Offers", "#34D399"]].map(([l, c]) => (
                      <span key={l} style={{ display: "flex", alignItems: "center", gap: 4, color: "#777" }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "inline-block" }} />{l}
                      </span>
                    ))}
                  </div>
                </div>
                <LineChart data={MONTHLY_TREND} keys={["applications", "shortlists", "offers"]} colors={["#6366F1", "#A78BFA", "#34D399"]} height={130} />
              </div>

              {/* Sector Donut */}
              <div className="card" style={{ padding: 22 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>By Sector</h3>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <DonutChart segments={SECTOR_DATA.map(s => ({ value: s.count, color: s.color, label: s.sector }))} size={100} />
                  <div style={{ flex: 1 }}>
                    {SECTOR_DATA.map(s => (
                      <div key={s.sector} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 7 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: "#888", flex: 1 }}>{s.sector}</span>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{s.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* College hires */}
              <div className="card" style={{ padding: 22 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Your College</h3>
                <p style={{ fontSize: 12, color: "#555", marginBottom: 16 }}>Total hires this season</p>
                <div style={{ fontSize: 48, fontWeight: 900, color: "#6366F1", fontFamily: "'Cabinet Grotesk', sans-serif", lineHeight: 1, marginBottom: 8 }}>
                  {collegeHires}
                </div>
                <div style={{ fontSize: 12, color: "#555", marginBottom: 16 }}>students placed at {college}</div>
                <div style={{ background: "#13131F", borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 11, color: "#555", marginBottom: 4 }}>Your branch avg package</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#34D399" }}>
                    {BRANCH_PLACEMENT.find(b => b.branch === branch)?.avg || 0} LPA
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Row 2 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
              {/* Branch placement % */}
              <div className="card" style={{ padding: 22 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Branch-wise Placement %</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {BRANCH_PLACEMENT.map(b => (
                    <div key={b.branch} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 600, width: 32, color: b.branch === branch ? "#6366F1" : "#888" }}>{b.branch}</span>
                      <div style={{ flex: 1, background: "#13131F", borderRadius: 4, height: 8, position: "relative" }}>
                        <div style={{ width: `${b.pct}%`, height: "100%", background: b.branch === branch ? "linear-gradient(90deg,#6366F1,#8B5CF6)" : "#2A2A40", borderRadius: 4 }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, width: 32, textAlign: "right", color: b.branch === branch ? "#A5B4FC" : "#666" }}>{b.pct}%</span>
                      <span style={{ fontSize: 12, color: "#555", width: 50 }}>{b.avg} LPA</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Package distribution */}
              <div className="card" style={{ padding: 22 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Package Distribution</h3>
                <p style={{ fontSize: 12, color: "#555", marginBottom: 16 }}>Avg package by sector</p>
                <BarChart data={SECTOR_DATA} valueKey="avg" labelKey="sector" height={150}
                  color="#6366F1" />
                <div style={{ display: "flex", justifyContent: "center", gap: 4, marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: "#555" }}>Average Package in LPA</span>
                </div>
              </div>
            </div>

            {/* Eligibility insight */}
            <div className="card glow" style={{ padding: 22, background: "linear-gradient(135deg,#0E0E1C,#13132A)", border: "1px solid #6366F133" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 15 }}>🔮 Your Eligibility Snapshot</h3>
                  <p style={{ fontSize: 12, color: "#555", marginTop: 2 }}>Based on your CGPA {cgpa} · Branch {branch} · {college}</p>
                </div>
                <button className="btn" style={{ fontSize: 12 }} onClick={() => setTab("companies")}>View All Companies →</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
                {eligible.slice(0, 6).map(c => {
                  const d = daysLeft(c.deadline);
                  return (
                    <div key={c.id} style={{ background: "#0A0A16", border: "1px solid #1A1A2E", borderRadius: 12, padding: 14 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                        <div style={{ width: 32, height: 32, background: c.color + "22", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: c.color, fontWeight: 800, fontSize: 12 }}>{c.logo}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</div>
                          <div style={{ fontSize: 11, color: "#555" }}>{c.package} LPA</div>
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: d < 0 ? "#F87171" : d <= 5 ? "#FBBF24" : "#34D399", fontWeight: 600 }}>
                        {d < 0 ? "Closed" : d === 0 ? "Closes TODAY" : `${d} days left`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ══════════ COMPANIES TAB ══════════ */}
        {tab === "companies" && (
          <div className="ani" style={{ display: "grid", gridTemplateColumns: selected ? "1fr 400px" : "1fr", gap: 20, alignItems: "start" }}>
            <div>
              <div style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap", alignItems: "center" }}>
                <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 22, fontWeight: 900, flex: 1 }}>Companies</h2>
                <input className="inp" placeholder="🔍 Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 180 }} />
                <select className="inp" value={sectorFilter} onChange={e => setSectorFilter(e.target.value)} style={{ width: 130 }}>
                  {["all", "Product", "Finance", "Consulting", "Service"].map(s => <option key={s} value={s}>{s === "all" ? "All Sectors" : s}</option>)}
                </select>
                <span style={{ fontSize: 12, color: "#555" }}>{eligible.filter(c => sectorFilter === "all" || c.sector === sectorFilter).filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase())).length} results</span>
              </div>

              <div style={{ display: "grid", gap: 10 }}>
                {eligible
                  .filter(c => sectorFilter === "all" || c.sector === sectorFilter)
                  .filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()))
                  .map(c => {
                    const d = daysLeft(c.deadline);
                    const isOn = selected?.id === c.id;
                    const myApp = myApps.find(a => a.company === c.name);
                    return (
                      <div key={c.id} className="card hover" onClick={() => setSelected(isOn ? null : c)}
                        style={{ padding: 18, border: isOn ? "1px solid #6366F1" : "1px solid #18182A" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                          <div style={{ width: 48, height: 48, background: c.color + "22", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: c.color, fontWeight: 900, fontSize: 14, flexShrink: 0, border: `1px solid ${c.color}22` }}>{c.logo}</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                              <span style={{ fontSize: 16, fontWeight: 700 }}>{c.name}</span>
                              <span style={{ background: "#13131F", border: "1px solid #1E1E30", borderRadius: 6, padding: "1px 8px", fontSize: 11, color: "#666" }}>{c.sector}</span>
                              <span style={{ fontSize: 11, fontWeight: 600, color: c.status === "open" ? "#34D399" : c.status === "upcoming" ? "#FBBF24" : "#F87171" }}>● {c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span>
                            </div>
                            <div style={{ fontSize: 13, color: "#777" }}>
                              <span style={{ color: "#34D399", fontWeight: 700 }}>{c.package} LPA</span>
                              {" · "}{c.rounds} rounds{" · "}Min CGPA <span style={{ color: cgpa >= c.cgpa ? "#34D399" : "#F87171", fontWeight: 600 }}>{c.cgpa}</span>
                            </div>
                          </div>
                          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                            <div style={{ textAlign: "center" }}>
                              <div style={{ fontSize: 10, color: "#555" }}>HIRES HERE</div>
                              <div style={{ fontSize: 18, fontWeight: 800, color: "#A5B4FC" }}>{c.hires[college]}</div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                              <div style={{ fontSize: 10, color: "#555" }}>DEADLINE</div>
                              <div style={{ fontSize: 13, fontWeight: 600, color: d <= 3 ? "#F87171" : d <= 7 ? "#FBBF24" : "#888" }}>
                                {d < 0 ? "Closed" : d === 0 ? "TODAY" : fmt(c.deadline)}
                              </div>
                            </div>
                            {myApp && (
                              <span className="badge" style={{ background: STATUS_CFG[myApp.status]?.bg, color: STATUS_CFG[myApp.status]?.color }}>
                                {STATUS_CFG[myApp.status]?.label}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Sidebar */}
            {selected && (
              <div className="card ani" style={{ padding: 24, position: "sticky", top: 72 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ width: 52, height: 52, background: selected.color + "22", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: selected.color, fontWeight: 900, fontSize: 18, border: `1px solid ${selected.color}33` }}>{selected.logo}</div>
                    <div>
                      <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 20, fontWeight: 900 }}>{selected.name}</h2>
                      <p style={{ fontSize: 12, color: "#555" }}>{selected.sector} · {selected.package} LPA</p>
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ background: "#13131F", border: "1px solid #1E1E30", color: "#888", borderRadius: 8, width: 30, height: 30, cursor: "pointer", fontSize: 16 }}>×</button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, marginBottom: 18 }}>
                  {[
                    { l: "Package", v: `${selected.package} LPA`, c: "#34D399" },
                    { l: "Min CGPA", v: selected.cgpa, c: cgpa >= selected.cgpa ? "#34D399" : "#F87171" },
                    { l: "Rounds", v: selected.rounds, c: "#A5B4FC" },
                    { l: "Hires Here", v: selected.hires[college], c: "#FBBF24" },
                  ].map(item => (
                    <div key={item.l} style={{ background: "#0A0A16", borderRadius: 10, padding: 12 }}>
                      <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: ".4px", marginBottom: 4 }}>{item.l}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: item.c }}>{item.v}</div>
                    </div>
                  ))}
                </div>

                {/* Hires across colleges */}
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".4px" }}>Hires Across Colleges</div>
                  {Object.entries(selected.hires).map(([col, n]) => {
                    const max = Math.max(...Object.values(selected.hires));
                    return (
                      <div key={col} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                        <span style={{ fontSize: 11, color: col === college ? "#A5B4FC" : "#666", width: 80, flexShrink: 0, fontWeight: col === college ? 700 : 400 }}>{col.split(" ")[0]}</span>
                        <div style={{ flex: 1, background: "#13131F", borderRadius: 3, height: 6 }}>
                          <div style={{ width: `${(n / max) * 100}%`, height: "100%", background: col === college ? "linear-gradient(90deg,#6366F1,#8B5CF6)" : "#2A2A40", borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 600, color: col === college ? "#A5B4FC" : "#555", width: 20, textAlign: "right" }}>{n}</span>
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".4px" }}>Eligible Branches</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {selected.branches.map(b => (
                      <span key={b} style={{ background: b === branch ? "linear-gradient(135deg,#6366F133,#8B5CF633)" : "#13131F", border: `1px solid ${b === branch ? "#6366F1" : "#1E1E30"}`, borderRadius: 8, padding: "4px 10px", fontSize: 12, color: b === branch ? "#A5B4FC" : "#666", fontWeight: b === branch ? 700 : 400 }}>{b}</span>
                    ))}
                  </div>
                </div>

                <div style={{ background: "linear-gradient(135deg,#6366F111,#8B5CF611)", border: "1px solid #6366F133", borderRadius: 12, padding: 14, marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>Your shortlist probability</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: "#A5B4FC", fontFamily: "'Cabinet Grotesk', sans-serif" }}>
                    {cgpa >= selected.cgpa ? Math.min(95, Math.round(30 + (cgpa - selected.cgpa) * 15)) : 0}%
                  </div>
                  <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>Based on your CGPA vs cutoff</div>
                </div>

                <button className="btn" style={{ width: "100%" }}>Mark as Applied ✓</button>
              </div>
            )}
          </div>
        )}

        {/* ══════════ COMPARE TAB ══════════ */}
        {tab === "compare" && (
          <div className="ani">
            <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 22, fontWeight: 900, marginBottom: 4 }}>College Comparison</h2>
            <p style={{ color: "#555", fontSize: 14, marginBottom: 24 }}>See how your college stacks up against others for each company</p>

            <div style={{ display: "grid", gap: 14 }}>
              {COMPANIES.slice(0, 6).map(c => {
                const sortedHires = Object.entries(c.hires).sort((a, b) => b[1] - a[1]);
                const maxHires = sortedHires[0][1];
                return (
                  <div key={c.id} className="card" style={{ padding: 22 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                      <div style={{ width: 40, height: 40, background: c.color + "22", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: c.color, fontWeight: 900, fontSize: 14 }}>{c.logo}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{c.name}</div>
                        <div style={{ fontSize: 12, color: "#555" }}>{c.sector} · {c.package} LPA</div>
                      </div>
                      <div style={{ marginLeft: "auto", textAlign: "right" }}>
                        <div style={{ fontSize: 11, color: "#555" }}>Your college rank</div>
                        <div style={{ fontSize: 18, fontWeight: 800, color: "#A5B4FC" }}>
                          #{sortedHires.findIndex(([col]) => col === college) + 1}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "grid", gap: 6 }}>
                      {sortedHires.map(([col, n], i) => (
                        <div key={col} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 12, color: "#555", width: 14, flexShrink: 0 }}>#{i + 1}</span>
                          <span style={{ fontSize: 12, color: col === college ? "#A5B4FC" : "#888", width: 100, flexShrink: 0, fontWeight: col === college ? 700 : 400 }}>{col.replace(" Delhi", "").replace(" Pilani", "").replace(" Trichy", "").replace(" Vellore", "")}</span>
                          <div style={{ flex: 1, background: "#0A0A16", borderRadius: 4, height: 7 }}>
                            <div style={{ width: `${(n / maxHires) * 100}%`, height: "100%", borderRadius: 4, background: col === college ? "linear-gradient(90deg,#6366F1,#8B5CF6)" : i === 0 ? "#34D399" : "#1E1E30", transition: "width 1s ease" }} />
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 700, color: col === college ? "#A5B4FC" : "#666", width: 24, textAlign: "right" }}>{n}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══════════ TRACKER TAB ══════════ */}
        {tab === "tracker" && (
          <div className="ani">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div>
                <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 22, fontWeight: 900, marginBottom: 4 }}>My Applications</h2>
                <p style={{ color: "#555", fontSize: 14 }}>Track every application, every status, in one place</p>
              </div>
              <button className="btn">+ Add Application</button>
            </div>

            {/* Pipeline view */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
              {[
                { key: "applied", label: "Applied", emoji: "📤" },
                { key: "shortlisted", label: "Shortlisted", emoji: "⭐" },
                { key: "offer", label: "Offers", emoji: "🎉" },
                { key: "rejected", label: "Rejected", emoji: "❌" },
              ].map(col => {
                const apps = myApps.filter(a => a.status === col.key);
                return (
                  <div key={col.key} className="card" style={{ padding: 18 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: STATUS_CFG[col.key]?.color }}>{col.emoji} {col.label}</span>
                      <span style={{ background: STATUS_CFG[col.key]?.bg, color: STATUS_CFG[col.key]?.color, borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>{apps.length}</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {apps.map((a, i) => (
                        <div key={i} style={{ background: "#0A0A16", border: "1px solid #14142A", borderRadius: 10, padding: 12 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{a.company}</div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                            <span style={{ color: "#555" }}>{a.date}</span>
                            <span style={{ color: "#34D399", fontWeight: 600 }}>{a.package} LPA</span>
                          </div>
                        </div>
                      ))}
                      {apps.length === 0 && <div style={{ fontSize: 12, color: "#333", textAlign: "center", padding: "12px 0" }}>None yet</div>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
              <div className="card" style={{ padding: 22 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Application Timeline</h3>
                <BarChart data={myApps.map(a => ({ company: a.company.slice(0, 5), package: a.package }))} valueKey="package" labelKey="company" height={130} color="#6366F1" />
              </div>
              <div className="card" style={{ padding: 22 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>My Stats</h3>
                {[
                  { l: "Total Applied", v: myApps.length },
                  { l: "Shortlist Rate", v: `${myApps.length ? Math.round((myApps.filter(a => a.status === "shortlisted" || a.status === "offer").length / myApps.length) * 100) : 0}%` },
                  { l: "Offer Rate", v: `${myApps.length ? Math.round((myApps.filter(a => a.status === "offer").length / myApps.length) * 100) : 0}%` },
                  { l: "Best Offer", v: `${myApps.filter(a => a.status === "offer").length ? Math.max(...myApps.filter(a => a.status === "offer").map(a => a.package)) : 0} LPA` },
                ].map(s => (
                  <div key={s.l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #14142A" }}>
                    <span style={{ fontSize: 13, color: "#777" }}>{s.l}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#E0E0F0" }}>{s.v}</span>
                  </div>
                ))}
              </div>
              <div className="card" style={{ padding: 22, background: "linear-gradient(135deg,#0E0E1C,#13132A)", border: "1px solid #6366F133" }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>🔮 Prediction</h3>
                <p style={{ fontSize: 12, color: "#555", marginBottom: 16 }}>Based on your profile and batch trends</p>
                <div style={{ fontSize: 42, fontWeight: 900, color: "#A5B4FC", fontFamily: "'Cabinet Grotesk', sans-serif", marginBottom: 4 }}>
                  {Math.min(98, 60 + Math.round(cgpa * 4))}%
                </div>
                <div style={{ fontSize: 13, color: "#777", marginBottom: 16 }}>chance of getting placed this season</div>
                <div style={{ background: "#0A0A16", borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 11, color: "#555", marginBottom: 3 }}>Predicted package range</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#34D399" }}>
                    {Math.round(cgpa * 2)} – {Math.round(cgpa * 5)} LPA
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}