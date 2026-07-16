import { useState, useEffect, useCallback } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";

// ── Palette & constants ────────────────────────────────────────────────────────
const C = {
  navy: "#0D2B55",
  navyLight: "#1A3D6E",
  green: "#1B6B3A",
  greenLight: "#2E8B57",
  gold: "#C8932A",
  cream: "#F8F6F0",
  white: "#FFFFFF",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray300: "#D1D5DB",
  gray500: "#6B7280",
  gray700: "#374151",
  red: "#DC2626",
  amber: "#D97706",
  blue: "#2563EB",
};

// ── Tamil Nadu Mock Data ───────────────────────────────────────────────────────
const MOCK_APPLICATIONS = [
  { id: "TN-2024-001", name: "Karthik Sundaram", district: "Coimbatore", business: "Value-Added Coconut Processing", budget: "₹4.5L", risk: 78, status: "Verified", scheme: "TNRTP" },
  { id: "TN-2024-002", name: "Meenakshi Devi", district: "Madurai", business: "Organic Turmeric Farming", budget: "₹2.2L", risk: 85, status: "Funded", scheme: "PMFME" },
  { id: "TN-2024-003", name: "Rajan Pillai", district: "Salem", business: "Goat Rearing Unit", budget: "₹1.8L", risk: 62, status: "Pending", scheme: "PMEGP" },
  { id: "TN-2024-004", name: "Priya Lakshmi", district: "Tirunelveli", business: "Banana Chips Processing", budget: "₹3.1L", risk: 80, status: "Verified", scheme: "NEEDS" },
  { id: "TN-2024-005", name: "Selvam Kumar", district: "Erode", business: "Mushroom Cultivation", budget: "₹90K", risk: 71, status: "Pending", scheme: "TNRTP" },
  { id: "TN-2024-006", name: "Kavitha Raj", district: "Thanjavur", business: "Paddy Mill Unit", budget: "₹6.5L", risk: 88, status: "Funded", scheme: "PMFME" },
  { id: "TN-2024-007", name: "Murugan Anand", district: "Vellore", business: "Poultry Farm", budget: "₹2.8L", risk: 55, status: "Rejected", scheme: "PMEGP" },
  { id: "TN-2024-008", name: "Saroja Devi", district: "Dindigul", business: "Vermicompost Unit", budget: "₹75K", risk: 90, status: "Verified", scheme: "TNRTP" },
  { id: "TN-2024-009", name: "Balaji Nair", district: "Kanyakumari", business: "Fish Drying & Processing", budget: "₹5.0L", risk: 73, status: "Funded", scheme: "NEEDS" },
  { id: "TN-2024-010", name: "Geetha Krishnan", district: "Namakkal", business: "Egg Grading Centre", budget: "₹3.4L", risk: 82, status: "Verified", scheme: "PMFME" },
  { id: "TN-2024-011", name: "Vijay Chandran", district: "Tiruppur", business: "Aloe Vera Processing", budget: "₹1.5L", risk: 68, status: "Pending", scheme: "TNRTP" },
  { id: "TN-2024-012", name: "Rani Muniasamy", district: "Cuddalore", business: "Seaweed Cultivation", budget: "₹2.0L", risk: 77, status: "Verified", scheme: "PMEGP" },
  { id: "TN-2024-013", name: "Suresh Babu", district: "Krishnagiri", business: "Mango Pickle Unit", budget: "₹1.2L", risk: 84, status: "Funded", scheme: "PMFME" },
  { id: "TN-2024-014", name: "Deepa Ponnusamy", district: "Pudukkottai", business: "Coconut Oil Cold Press", budget: "₹2.7L", risk: 79, status: "Pending", scheme: "TNRTP" },
  { id: "TN-2024-015", name: "Arumugam S.", district: "Villupuram", business: "Groundnut Processing", budget: "₹3.8L", risk: 66, status: "Verified", scheme: "NEEDS" },
];

const DISTRICT_DATA = [
  { district: "Coimbatore", mushroom: 34, poultry: 18, coconut: 45, paddy: 12 },
  { district: "Madurai", mushroom: 12, poultry: 29, coconut: 8, paddy: 41 },
  { district: "Salem", mushroom: 28, poultry: 22, coconut: 14, paddy: 19 },
  { district: "Thanjavur", mushroom: 6, poultry: 11, coconut: 9, paddy: 68 },
  { district: "Erode", mushroom: 41, poultry: 15, coconut: 31, paddy: 7 },
  { district: "Tirunelveli", mushroom: 9, poultry: 37, coconut: 22, paddy: 14 },
];

const SUBSIDY_TREND = [
  { month: "Jan", disbursed: 18.4, applications: 142 },
  { month: "Feb", disbursed: 23.1, applications: 189 },
  { month: "Mar", disbursed: 31.7, applications: 241 },
  { month: "Apr", disbursed: 27.4, applications: 203 },
  { month: "May", disbursed: 38.2, applications: 312 },
  { month: "Jun", disbursed: 42.9, applications: 378 },
];

const SCHEMES = {
  TNRTP: { name: "Tamil Nadu Rural Transformation Project", subsidy: "30%", max: "₹5L", color: C.green },
  PMFME: { name: "PM Formalisation of Micro Food Enterprises", subsidy: "35%", max: "₹10L", color: C.navy },
  PMEGP: { name: "PM Employment Generation Programme", subsidy: "25%", max: "₹15L", color: C.gold },
  NEEDS: { name: "New Entrepreneur & Enterprise Dev. Scheme", subsidy: "25%", max: "₹5L", color: "#7C3AED" },
};

const PIE_DATA = [
  { name: "Funded", value: 38, color: C.green },
  { name: "Verified", value: 29, color: C.blue },
  { name: "Pending", value: 24, color: C.amber },
  { name: "Rejected", value: 9, color: C.red },
];

const TRANSLATIONS = {
  en: {
    tagline: "State Rural Enterprise Ecosystem",
    validate: "Validate Your Agri-Business Idea",
    step1: "Business Idea",
    step2: "Land & KYC",
    step3: "AI Validation",
    step4: "Your Results",
    citizen: "Citizen Portal",
    banker: "Banker Portal",
    admin: "Admin Dashboard",
    submit: "Submit to Nearest Bank",
  },
  ta: {
    tagline: "மாநில கிராமப்புற நிறுவன சுற்றுச்சூழல்",
    validate: "உங்கள் வேளாண் வணிக யோசனையை சரிபார்க்கவும்",
    step1: "வணிக யோசனை",
    step2: "நிலம் & KYC",
    step3: "AI சரிபார்ப்பு",
    step4: "உங்கள் முடிவுகள்",
    citizen: "குடிமக்கள் போர்டல்",
    banker: "வங்கியாளர் போர்டல்",
    admin: "நிர்வாக டாஷ்போர்டு",
    submit: "அருகிலுள்ள வங்கிக்கு சமர்ப்பிக்கவும்",
  },
};

// ── Easter Egg ─────────────────────────────────────────────────────────────────
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

function EasterEgg({ onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 9999,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Courier New', monospace", animation: "fadeIn 0.3s ease"
    }}>
      <style>{`
        @keyframes fadeIn { from{opacity:0;transform:scale(0.8)} to{opacity:1;transform:scale(1)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes scanline {
          0%{top:-10%} 100%{top:110%}
        }
        .egg-scanline { position:absolute;width:100%;height:4px;background:rgba(0,255,0,0.08);animation:scanline 3s linear infinite; }
        .blink { animation:blink 1s step-end infinite; }
        .float { animation:float 3s ease-in-out infinite; }
      `}</style>
      <div style={{
        background: "#0A0A0A", border: "2px solid #00FF41", borderRadius: 8,
        padding: "40px 48px", maxWidth: 560, width: "90%", position: "relative",
        overflow: "hidden", boxShadow: "0 0 60px rgba(0,255,65,0.3)"
      }}>
        <div className="egg-scanline" />
        <div style={{ color: "#00FF41", fontSize: 11, marginBottom: 16, opacity: 0.6 }}>
          SYSTEM: TN-AGRIVALIDATE v2.4.1 — RESTRICTED ACCESS TERMINAL
        </div>
        <pre style={{ color: "#00FF41", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{`
  ██████╗ ██╗   ██╗ ██████╗ ██╗
  ██╔══██╗██║   ██║██╔════╝ ██║
  ██████╔╝██║   ██║██║  ███╗██║
  ██╔══██╗██║   ██║██║   ██║╚═╝
  ██████╔╝╚██████╔╝╚██████╔╝██╗
  ╚═════╝  ╚═════╝  ╚═════╝ ╚═╝
        `}</pre>
        <div style={{ color: "#00FF41", marginTop: 8 }}>
          <div style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12 }}>
            🥚 EASTER EGG FOUND 🥚
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8, color: "#7FFF7F" }}>
            <div>Konami Code Activated ✓</div>
            <div style={{ marginTop: 8, opacity: 0.8 }}>
              "We validated 15,000 rural businesses.<br/>
              But did we validate <em>our life choices?</em><br/>
              <span style={{color:"#00FF41"}}>// TODO: fix this before prod</span>"
            </div>
            <div style={{ marginTop: 16, fontSize: 11, opacity: 0.6 }}>
              — Left here by a sleep-deprived engineer at 2:47 AM,<br/>
              fueled by filter coffee and PMEGP spreadsheets.
            </div>
          </div>
          <div style={{ marginTop: 20, fontSize: 12, color: "#FFD700" }}>
            🌾 Built with love for Tamil Nadu's 6.8M rural entrepreneurs.
          </div>
          <div style={{ marginTop: 6, fontSize: 11, color: "#00FF41", opacity: 0.5 }}>
            // P.S. If you're reading this in production, we need to talk.
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            marginTop: 24, background: "transparent", border: "1px solid #00FF41",
            color: "#00FF41", padding: "8px 24px", cursor: "pointer", fontFamily: "'Courier New', monospace",
            fontSize: 13, borderRadius: 4, transition: "all 0.2s"
          }}
          onMouseEnter={e => { e.target.style.background = "#00FF41"; e.target.style.color = "#000"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#00FF41"; }}
        >
          <span className="blink">█</span> CLOSE TERMINAL
        </button>
      </div>
    </div>
  );
}

// ── Reusable Components ────────────────────────────────────────────────────────
function Badge({ status }) {
  const styles = {
    Verified: { bg: "#DCFCE7", color: "#166534", label: "✓ Verified" },
    Funded: { bg: "#DBEAFE", color: "#1E40AF", label: "★ Funded" },
    Pending: { bg: "#FEF9C3", color: "#854D0E", label: "⟳ Pending" },
    Rejected: { bg: "#FEE2E2", color: "#991B1B", label: "✕ Rejected" },
  };
  const s = styles[status] || styles.Pending;
  return (
    <span style={{
      background: s.bg, color: s.color, fontSize: 11, fontWeight: 600,
      padding: "3px 10px", borderRadius: 20, whiteSpace: "nowrap"
    }}>{s.label}</span>
  );
}

function StatCard({ icon, label, value, sub, color = C.navy }) {
  return (
    <div style={{
      background: C.white, borderRadius: 10, padding: "20px 24px",
      borderLeft: `4px solid ${color}`, boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
      flex: 1, minWidth: 160
    }}>
      <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color, letterSpacing: "-0.5px" }}>{value}</div>
      <div style={{ fontSize: 13, color: C.gray700, marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: C.gray500, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function RiskMeter({ score }) {
  const color = score >= 75 ? C.green : score >= 50 ? C.amber : C.red;
  const label = score >= 75 ? "High Viability" : score >= 50 ? "Moderate Risk" : "High Risk";
  return (
    <div style={{ textAlign: "center", padding: "16px 0" }}>
      <div style={{ position: "relative", width: 120, height: 120, margin: "0 auto" }}>
        <svg viewBox="0 0 120 120" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="60" cy="60" r="50" fill="none" stroke={C.gray100} strokeWidth="12" />
          <circle cx="60" cy="60" r="50" fill="none" stroke={color} strokeWidth="12"
            strokeDasharray={`${(score / 100) * 314} 314`}
            style={{ transition: "stroke-dasharray 1s ease", strokeLinecap: "round" }} />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center"
        }}>
          <div style={{ fontSize: 28, fontWeight: 800, color }}>{score}</div>
          <div style={{ fontSize: 10, color: C.gray500 }}>/ 100</div>
        </div>
      </div>
      <div style={{ fontWeight: 600, color, fontSize: 14, marginTop: 8 }}>{label}</div>
    </div>
  );
}

// ── Citizen Portal ─────────────────────────────────────────────────────────────
function CitizenPortal({ lang }) {
  const t = TRANSLATIONS[lang];
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "Karthik Sundaram", district: "Coimbatore", business: "Value-Added Coconut Processing",
    budget: "4.5", gender: "Male", caste: "OBC", kyc: ""
  });
  const [loading, setLoading] = useState(false);
  const [validated, setValidated] = useState(false);

  const steps = [t.step1, t.step2, t.step3, t.step4];

  const handleNext = () => {
    if (step === 2) {
      setLoading(true);
      setTimeout(() => { setLoading(false); setValidated(true); setStep(3); }, 2200);
    } else {
      setStep(s => s + 1);
    }
  };

  const Input = ({ label, val, key2, type = "text" }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.gray700, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
      <input type={type} value={form[key2] || val || ""} onChange={e => setForm(f => ({ ...f, [key2]: e.target.value }))}
        style={{ width: "100%", padding: "10px 14px", border: `1px solid ${C.gray300}`, borderRadius: 6, fontSize: 14, outline: "none", boxSizing: "border-box", background: C.gray50 }} />
    </div>
  );

  const Select = ({ label, key2, options }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.gray700, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
      <select value={form[key2]} onChange={e => setForm(f => ({ ...f, [key2]: e.target.value }))}
        style={{ width: "100%", padding: "10px 14px", border: `1px solid ${C.gray300}`, borderRadius: 6, fontSize: 14, background: C.gray50, outline: "none", boxSizing: "border-box" }}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div style={{ maxWidth: 580, margin: "0 auto", padding: "0 16px" }}>
      {/* Progress */}
      <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
        {steps.map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center", position: "relative" }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%", margin: "0 auto 6px",
              background: i <= step ? C.navy : C.gray300, color: C.white,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 700, transition: "background 0.3s",
              position: "relative", zIndex: 1
            }}>
              {i < step ? "✓" : i + 1}
            </div>
            <div style={{ fontSize: 11, color: i <= step ? C.navy : C.gray500, fontWeight: i === step ? 700 : 400 }}>{s}</div>
            {i < steps.length - 1 && (
              <div style={{ position: "absolute", top: 16, left: "50%", right: "-50%", height: 2, background: i < step ? C.navy : C.gray300, zIndex: 0 }} />
            )}
          </div>
        ))}
      </div>

      <div style={{ background: C.white, borderRadius: 12, padding: "28px 32px", boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>
        {step === 0 && (
          <div>
            <h3 style={{ margin: "0 0 20px", color: C.navy, fontSize: 18 }}>Tell us about your business idea</h3>
            <Input label="Full Name" val={form.name} key2="name" />
            <Select label="District" key2="district" options={["Coimbatore","Madurai","Salem","Thanjavur","Erode","Tirunelveli","Namakkal","Dindigul"]} />
            <Input label="Business / Enterprise Idea" val={form.business} key2="business" />
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.gray700, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Estimated Budget (₹ Lakhs)</label>
              <input type="number" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))}
                style={{ width: "100%", padding: "10px 14px", border: `1px solid ${C.gray300}`, borderRadius: 6, fontSize: 14, background: C.gray50, outline: "none", boxSizing: "border-box" }} />
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h3 style={{ margin: "0 0 20px", color: C.navy, fontSize: 18 }}>Identity & Land Verification</h3>
            <Select label="Gender" key2="gender" options={["Male","Female","Other"]} />
            <Select label="Category" key2="caste" options={["General","OBC","SC","ST","Minority"]} />
            <Input label="Aadhaar Number (Last 4 digits)" key2="aadhaar" val="••••" />
            <div style={{ background: C.gray50, border: `2px dashed ${C.gray300}`, borderRadius: 8, padding: "20px", textAlign: "center", marginBottom: 16, cursor: "pointer" }}>
              <div style={{ fontSize: 28 }}>📷</div>
              <div style={{ fontSize: 13, color: C.gray500, marginTop: 4 }}>Upload Land Photograph / Patta Document</div>
              <div style={{ fontSize: 11, color: C.gray500, marginTop: 2 }}>(Simulated — No actual upload in demo)</div>
            </div>
            <div style={{ background: "#EFF6FF", border: `1px solid #BFDBFE`, borderRadius: 8, padding: "12px 16px", fontSize: 12, color: "#1E40AF" }}>
              🔒 Your KYC data is encrypted and validated against DigiLocker. Only the status is stored.
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ margin: "0 0 12px", color: C.navy, fontSize: 18 }}>AI Risk Validation Engine</h3>
            <div style={{ fontSize: 13, color: C.gray500, marginBottom: 20 }}>
              Our algorithm analyzes Soil Health Index, Water Table Data, Market Demand & Geo-Coordinates from state databases.
            </div>
            {[
              { label: "Business Type", val: form.business },
              { label: "Investment", val: `₹${form.budget}L` },
              { label: "District", val: form.district },
              { label: "Category", val: form.gender + " / " + form.caste },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${C.gray100}`, fontSize: 13 }}>
                <span style={{ color: C.gray500 }}>{r.label}</span>
                <span style={{ fontWeight: 600, color: C.gray700 }}>{r.val}</span>
              </div>
            ))}
            <div style={{ background: "#F0FDF4", border: `1px solid #BBF7D0`, borderRadius: 8, padding: "12px 16px", fontSize: 12, color: C.green, marginTop: 16 }}>
              ✓ KYC Verified — Aadhaar matched. PAN linked. CIBIL: Not Applicable.
            </div>
          </div>
        )}

        {step === 3 && validated && (
          <div>
            <h3 style={{ margin: "0 0 20px", color: C.navy, fontSize: 18 }}>Your Validation Results</h3>
            <RiskMeter score={78} />
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.gray700, marginBottom: 12 }}>Risk Factors Identified</div>
              {[
                { label: "Soil Health Index", val: "82/100 — Good", icon: "🌱", ok: true },
                { label: "Water Table (Coimbatore)", val: "Adequate — 14m depth", icon: "💧", ok: true },
                { label: "Market Demand (Coconut)", val: "High — Export potential", icon: "📈", ok: true },
                { label: "Seasonal Risk", val: "Moderate — Diversify crops", icon: "⚠️", ok: false },
              ].map(f => (
                <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.gray100}`, fontSize: 13 }}>
                  <span>{f.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: C.gray700 }}>{f.label}</div>
                    <div style={{ color: f.ok ? C.green : C.amber, fontSize: 12 }}>{f.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.gray700, marginBottom: 12 }}>Matched Government Schemes</div>
              {["TNRTP", "PMFME"].map(key => {
                const s = SCHEMES[key];
                return (
                  <div key={key} style={{ background: C.gray50, border: `1px solid ${C.gray300}`, borderRadius: 8, padding: "12px 16px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: s.color }}>{key}</div>
                      <div style={{ fontSize: 11, color: C.gray500 }}>{s.name}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, color: C.green, fontSize: 14 }}>{s.subsidy} Subsidy</div>
                      <div style={{ fontSize: 11, color: C.gray500 }}>Max: {s.max}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button style={{
              width: "100%", marginTop: 16, background: C.green, color: C.white,
              border: "none", borderRadius: 8, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer"
            }}>
              🏦 {t.submit}
            </button>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>⚙️</div>
            <div style={{ color: C.navy, fontWeight: 600, marginBottom: 8 }}>Analysing Your Proposal...</div>
            <div style={{ fontSize: 12, color: C.gray500, marginBottom: 20 }}>Checking Soil DB · Water Dept · Market Intel · CIBIL</div>
            <div style={{ height: 6, background: C.gray100, borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", background: C.green, borderRadius: 3, animation: "load 2s ease-in-out forwards" }} />
              <style>{`@keyframes load { from{width:0} to{width:100%} }`}</style>
            </div>
          </div>
        )}

        {!loading && step < 3 && (
          <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} style={{ flex: 1, padding: "12px", border: `1px solid ${C.gray300}`, background: C.white, borderRadius: 8, cursor: "pointer", fontSize: 14, color: C.gray700 }}>
                ← Back
              </button>
            )}
            <button onClick={handleNext} style={{ flex: 2, padding: "12px", background: C.navy, color: C.white, border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
              {step === 2 ? "🔍 Run AI Validation" : "Continue →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Government Dashboard ───────────────────────────────────────────────────────
function GovDashboard({ lang }) {
  const [filter, setFilter] = useState("All");
  const statuses = ["All", "Verified", "Funded", "Pending", "Rejected"];

  const filtered = MOCK_APPLICATIONS.filter(a => filter === "All" || a.status === filter);

  return (
    <div style={{ padding: "0 8px" }}>
      {/* Stats Row */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <StatCard icon="🌾" label="Total Applications (TN)" value="2,847" sub="↑ 18% this quarter" color={C.navy} />
        <StatCard icon="✅" label="Validated Businesses" value="1,634" sub="57.4% approval rate" color={C.green} />
        <StatCard icon="💰" label="Subsidies Disbursed" value="₹42.9Cr" sub="Q2 2024" color={C.gold} />
        <StatCard icon="⚠️" label="High-Risk Warnings" value="47" sub="Coimbatore · Salem" color={C.red} />
      </div>

      {/* Charts Row */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: 24 }}>
        {/* Crop Adoption Heatmap (Bar Chart) */}
        <div style={{ flex: 2, minWidth: 300, background: C.white, borderRadius: 10, padding: "20px 24px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
          <div style={{ fontWeight: 700, color: C.navy, marginBottom: 4, fontSize: 14 }}>District Crop Adoption Heatmap</div>
          <div style={{ fontSize: 11, color: C.gray500, marginBottom: 16 }}>Units per enterprise type · FY 2024–25</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DISTRICT_DATA} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.gray100} />
              <XAxis dataKey="district" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="mushroom" name="Mushroom" fill="#7C3AED" radius={[2,2,0,0]} />
              <Bar dataKey="poultry" name="Poultry" fill={C.gold} radius={[2,2,0,0]} />
              <Bar dataKey="coconut" name="Coconut" fill={C.green} radius={[2,2,0,0]} />
              <Bar dataKey="paddy" name="Paddy" fill={C.navy} radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Pie */}
        <div style={{ flex: 1, minWidth: 220, background: C.white, borderRadius: 10, padding: "20px 24px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
          <div style={{ fontWeight: 700, color: C.navy, marginBottom: 4, fontSize: 14 }}>Application Status</div>
          <div style={{ fontSize: 11, color: C.gray500, marginBottom: 8 }}>Current Q2</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PIE_DATA} innerRadius={40} outerRadius={70} dataKey="value" paddingAngle={3}>
                {PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px" }}>
            {PIE_DATA.map(d => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11 }}>
                <span style={{ width: 8, height: 8, background: d.color, borderRadius: "50%", display: "inline-block" }} />
                {d.name} {d.value}%
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trend Line */}
      <div style={{ background: C.white, borderRadius: 10, padding: "20px 24px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", marginBottom: 24 }}>
        <div style={{ fontWeight: 700, color: C.navy, marginBottom: 4, fontSize: 14 }}>Subsidy Disbursement Trend</div>
        <div style={{ fontSize: 11, color: C.gray500, marginBottom: 12 }}>₹ Crores disbursed vs. applications received · 2024</div>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={SUBSIDY_TREND} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.gray100} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ fontSize: 12 }} />
            <Line yAxisId="left" type="monotone" dataKey="disbursed" stroke={C.green} strokeWidth={2} dot={false} name="₹ Disbursed (Cr)" />
            <Line yAxisId="right" type="monotone" dataKey="applications" stroke={C.navy} strokeWidth={2} dot={false} name="Applications" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Applications Table */}
      <div style={{ background: C.white, borderRadius: 10, boxShadow: "0 1px 6px rgba(0,0,0,0.07)", overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: `1px solid ${C.gray100}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontWeight: 700, color: C.navy, fontSize: 14 }}>Recent Applications</div>
            <div style={{ fontSize: 11, color: C.gray500 }}>Showing {filtered.length} of {MOCK_APPLICATIONS.length} records</div>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {statuses.map(s => (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: "5px 14px", borderRadius: 20, border: `1px solid ${filter === s ? C.navy : C.gray300}`,
                background: filter === s ? C.navy : C.white, color: filter === s ? C.white : C.gray700,
                fontSize: 12, cursor: "pointer", fontWeight: filter === s ? 700 : 400
              }}>{s}</button>
            ))}
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: C.gray50 }}>
                {["Application ID","Applicant","District","Business","Budget","Viability","Scheme","Status"].map(h => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: C.gray500, textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => (
                <tr key={a.id} style={{ borderTop: `1px solid ${C.gray100}`, background: i % 2 === 0 ? C.white : C.gray50 }}>
                  <td style={{ padding: "10px 16px", color: C.navy, fontWeight: 600, whiteSpace: "nowrap" }}>{a.id}</td>
                  <td style={{ padding: "10px 16px", whiteSpace: "nowrap" }}>{a.name}</td>
                  <td style={{ padding: "10px 16px", whiteSpace: "nowrap" }}>{a.district}</td>
                  <td style={{ padding: "10px 16px" }}>{a.business}</td>
                  <td style={{ padding: "10px 16px", whiteSpace: "nowrap" }}>{a.budget}</td>
                  <td style={{ padding: "10px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ flex: 1, height: 4, background: C.gray100, borderRadius: 2, minWidth: 50 }}>
                        <div style={{ width: `${a.risk}%`, height: "100%", background: a.risk >= 75 ? C.green : a.risk >= 60 ? C.amber : C.red, borderRadius: 2 }} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: C.gray700 }}>{a.risk}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 16px" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: SCHEMES[a.scheme]?.color }}>{a.scheme}</span>
                  </td>
                  <td style={{ padding: "10px 16px" }}><Badge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Banker Portal ──────────────────────────────────────────────────────────────
function BankerPortal() {
  const funded = MOCK_APPLICATIONS.filter(a => a.status === "Funded" || a.status === "Verified");
  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 10, padding: "16px 20px", marginBottom: 24, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: "#1E40AF", fontWeight: 700 }}>INSTITUTION</div>
          <div style={{ fontWeight: 700, color: C.navy }}>Indian Overseas Bank — Coimbatore Rural Branch</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#1E40AF", fontWeight: 700 }}>PENDING REVIEWS</div>
          <div style={{ fontWeight: 700, color: C.navy, fontSize: 22 }}>7</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        <StatCard icon="📋" label="DPRs Received" value="24" sub="This month" color={C.navy} />
        <StatCard icon="✅" label="Loans Approved" value="17" sub="₹68.4L disbursed" color={C.green} />
        <StatCard icon="📊" label="Avg. Viability Score" value="78.4" sub="of approved loans" color={C.gold} />
      </div>

      <div style={{ background: C.white, borderRadius: 10, boxShadow: "0 1px 6px rgba(0,0,0,0.07)", overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: `1px solid ${C.gray100}` }}>
          <div style={{ fontWeight: 700, color: C.navy, fontSize: 14 }}>DPR Review Queue</div>
          <div style={{ fontSize: 11, color: C.gray500, marginTop: 2 }}>AI-generated Detailed Project Reports — Bank-Ready Format</div>
        </div>
        {funded.slice(0, 6).map((a, i) => (
          <div key={a.id} style={{ padding: "16px 24px", borderTop: i > 0 ? `1px solid ${C.gray100}` : "none", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.navy }}>{a.name}</div>
              <div style={{ fontSize: 12, color: C.gray500 }}>{a.business} · {a.district}</div>
            </div>
            <div style={{ textAlign: "center", minWidth: 70 }}>
              <div style={{ fontSize: 11, color: C.gray500 }}>Budget</div>
              <div style={{ fontWeight: 700, color: C.navy }}>{a.budget}</div>
            </div>
            <div style={{ textAlign: "center", minWidth: 80 }}>
              <div style={{ fontSize: 11, color: C.gray500 }}>Viability</div>
              <div style={{ fontWeight: 700, color: a.risk >= 75 ? C.green : C.amber }}>{a.risk}/100</div>
            </div>
            <div><Badge status={a.status} /></div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ padding: "6px 14px", background: C.green, color: C.white, border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>View DPR</button>
              <button style={{ padding: "6px 14px", background: C.white, color: C.navy, border: `1px solid ${C.navy}`, borderRadius: 6, fontSize: 12, cursor: "pointer" }}>Approve</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [role, setRole] = useState("citizen");
  const [lang, setLang] = useState("en");
  const [easterEgg, setEasterEgg] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState(0);

  const t = TRANSLATIONS[lang];

  // Konami code listener
  useEffect(() => {
    let progress = 0;
    const handler = (e) => {
      if (e.key === KONAMI[progress]) {
        progress++;
        if (progress === KONAMI.length) {
          setEasterEgg(true);
          progress = 0;
        }
      } else {
        progress = e.key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const roles = [
    { id: "citizen", label: t.citizen, icon: "🌾" },
    { id: "banker", label: t.banker, icon: "🏦" },
    { id: "admin", label: t.admin, icon: "🏛️" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif" }}>
      {easterEgg && <EasterEgg onClose={() => setEasterEgg(false)} />}

      {/* Header */}
      <header style={{ background: C.navy, color: C.white, padding: 0 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 42, height: 42, background: "rgba(255,255,255,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🌾</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: "0.02em" }}>TN-AgriValidate</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t.tagline}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginRight: 4 }}>🔐 Secure Portal</div>
              <button onClick={() => setLang(l => l === "en" ? "ta" : "en")} style={{
                background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
                color: C.white, padding: "5px 12px", borderRadius: 20, cursor: "pointer", fontSize: 12, fontWeight: 600
              }}>
                {lang === "en" ? "தமிழ்" : "English"}
              </button>
            </div>
          </div>

          {/* Role Tabs */}
          <div style={{ display: "flex", gap: 0 }}>
            {roles.map(r => (
              <button key={r.id} onClick={() => setRole(r.id)} style={{
                background: "none", border: "none", color: role === r.id ? C.white : "rgba(255,255,255,0.55)",
                padding: "12px 20px", cursor: "pointer", fontSize: 13, fontWeight: role === r.id ? 700 : 400,
                borderBottom: role === r.id ? `3px solid ${C.gold}` : "3px solid transparent",
                transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6
              }}>
                <span>{r.icon}</span> {r.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Sub-header */}
      <div style={{ background: C.navyLight, padding: "10px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>
            {role === "citizen" && `👤 Logged in as: Karthik Sundaram · ${form_district || "Coimbatore"}`}
            {role === "banker" && "🏦 Indian Overseas Bank · Coimbatore Rural Branch"}
            {role === "admin" && "🏛️ Coimbatore District Collector's Office · Agricultural Wing"}
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>
            🟢 All Systems Operational · Last sync: just now
          </div>
        </div>
      </div>

      {/* Alert banner for high-risk */}
      {role === "admin" && (
        <div style={{ background: "#FEF3C7", borderBottom: `2px solid ${C.amber}`, padding: "8px 24px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", fontSize: 12, color: "#92400E", fontWeight: 600 }}>
            ⚠️ Alert: 47 high-risk crop proposals flagged in Coimbatore & Salem districts. Intervention recommended before monsoon onset.
          </div>
        </div>
      )}

      {/* Page Title */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.gray100}`, padding: "16px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: C.navy }}>
            {role === "citizen" && `🌱 ${t.validate}`}
            {role === "banker" && "🏦 Loan & DPR Review Centre"}
            {role === "admin" && "📊 State-Level Agri-Enterprise Analytics"}
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: C.gray500 }}>
            {role === "citizen" && "Complete the 4-step process to receive your AI-powered viability score and matched subsidies."}
            {role === "banker" && "Review auto-generated Detailed Project Reports and manage loan approvals."}
            {role === "admin" && "Real-time monitoring of micro-enterprise activity, fund deployment, and risk across Tamil Nadu."}
          </p>
        </div>
      </div>

      {/* Content */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 24px 60px" }}>
        {role === "citizen" && <CitizenPortal lang={lang} />}
        {role === "banker" && <BankerPortal />}
        {role === "admin" && <GovDashboard lang={lang} />}
      </main>

      {/* Footer */}
      <footer style={{ background: C.navy, color: "rgba(255,255,255,0.45)", padding: "16px 24px", textAlign: "center", fontSize: 11 }}>
        <div>Government of Tamil Nadu · Department of Agriculture & Farmers Welfare · TN-AgriValidate v2.4.1</div>
        <div style={{ marginTop: 4 }}>Powered by National Informatics Centre (NIC) · WCAG 2.1 AA Compliant · Data protected under IT Act 2000</div>
        <div style={{ marginTop: 8, opacity: 0.3, fontSize: 10 }}>// psst — try the konami code 🎮</div>
      </footer>
    </div>
  );
}

// small patch so citizen subheader doesn't throw
const form_district = "Coimbatore";
