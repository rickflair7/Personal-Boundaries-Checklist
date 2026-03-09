import React, { useState } from "react";

const sections = [
  {
    id: "peer", icon: "🍻", title: "Peer Pressure & Alcohol", color: "#C0392B", light: "#FDEDEC",
    desc: "How you handle in-the-moment social pressure",
    items: [
      "I can say 'no' when friends offer me alcohol without feeling guilty",
      "I decide before going out how much (or whether) I'll drink",
      "I leave social situations when they feel unsafe or out of control",
      "I can enjoy socialising without alcohol",
      "I speak up when I feel pressured rather than going along with the crowd",
      "After a night out, I still have my phone, wallet, and belongings",
      "I can remember what happened the morning after a social event",
      "I feel in control of my choices when I'm around my peers",
    ],
  },
  {
    id: "social", icon: "🤝", title: "Relationships & Social", color: "#1A5276", light: "#EBF5FB",
    desc: "How you protect your wellbeing in friendships",
    items: [
      "I end conversations that make me feel disrespected",
      "I can disagree with friends without anxiety",
      "I spend time alone to recharge without feeling guilty",
      "I say no to plans when I genuinely don't want to go",
      "I choose friends who respect my choices",
      "I don't feel responsible for managing others' emotions",
    ],
  },
  {
    id: "work", icon: "💼", title: "Work & Professional", color: "#1E8449", light: "#EAFAF1",
    desc: "How you protect your time and energy at work",
    items: [
      "I don't answer work messages outside of working hours",
      "I speak up when given unreasonable tasks or deadlines",
      "I take my full lunch break without guilt",
      "I can ask for help without feeling weak",
      "I protect my time and decline unnecessary meetings",
      "I don't let coworkers take credit for my work",
    ],
  },
  {
    id: "self", icon: "🌱", title: "Personal Space & Self", color: "#7D6608", light: "#FEFDE7",
    desc: "How well you know and honour your own needs",
    items: [
      "I recognise when I'm feeling overwhelmed before it becomes a crisis",
      "I sleep and eat regularly, even during busy social seasons",
      "I don't make big decisions in emotional moments",
      "I give myself permission to change my mind",
      "I know my personal limits and communicate them",
    ],
  },
];

const LEVELS = ["Never", "Sometimes", "Often", "Always"];
const SCORES = { Never: 0, Sometimes: 1, Often: 2, Always: 3 };

const strengthLabel = (pct) => {
  if (pct >= 80) return { label: "Strong", color: "#1E8449", emoji: "💪" };
  if (pct >= 55) return { label: "Developing", color: "#D4AC0D", emoji: "🌱" };
  if (pct >= 30) return { label: "Needs Work", color: "#E67E22", emoji: "⚠️" };
  return { label: "Critical", color: "#C0392B", emoji: "🚨" };
};

export default function App() {
  const [answers, setAnswers] = useState({});
  const [activeSection, setActiveSection] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const setAnswer = (sectionId, idx, level) =>
    setAnswers((prev) => ({ ...prev, [`${sectionId}-${idx}`]: level }));

  const sectionScore = (s) => {
    const total = s.items.length * 3;
    const gained = s.items.reduce((sum, _, i) => {
      const v = answers[`${s.id}-${i}`];
      return sum + (v !== undefined ? SCORES[v] : 0);
    }, 0);
    return Math.round((gained / total) * 100);
  };

  const sectionComplete = (s) => s.items.every((_, i) => answers[`${s.id}-${i}`] !== undefined);
  const allComplete = sections.every(sectionComplete);
  const overallPct = sections.reduce((sum, s) => sum + sectionScore(s), 0) / sections.length;
  const peerPct = sectionScore(sections[0]);
  const sec = sections[activeSection];

  if (showResults) {
    return (
      <div style={{ fontFamily: "sans-serif", background: "linear-gradient(135deg,#FDF6EC,#F5EFE6)", minHeight: "100vh", padding: "1.5rem 1rem" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "2.5rem" }}>🛡️</div>
            <h1 style={{ fontSize: "1.6rem", color: "#3D2B1F", margin: ".3rem 0" }}>Your Boundary Profile</h1>
            <p style={{ color: "#7B6152", fontStyle: "italic", margin: 0, fontSize: ".9rem" }}>Awareness is always the first step</p>
          </div>

          <div style={{ background: "#fff", borderRadius: 20, padding: "1.5rem", marginBottom: "1rem", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", textAlign: "center" }}>
            <div style={{ position: "relative", display: "inline-block", width: 130, height: 130 }}>
              <svg width="130" height="130" viewBox="0 0 130 130">
                <circle cx="65" cy="65" r="52" fill="none" stroke="#F0E8DF" strokeWidth="12" />
                <circle cx="65" cy="65" r="52" fill="none" stroke={strengthLabel(overallPct).color} strokeWidth="12"
                  strokeDasharray={`${(overallPct / 100) * 326.7} 326.7`} strokeLinecap="round" transform="rotate(-90 65 65)" />
              </svg>
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
                <div style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#3D2B1F" }}>{Math.round(overallPct)}%</div>
                <div style={{ fontSize: ".65rem", color: "#7B6152" }}>Overall</div>
              </div>
            </div>
            <div style={{ marginTop: ".8rem" }}>
              <span style={{ background: strengthLabel(overallPct).color, color: "#fff", borderRadius: 20, padding: ".3rem 1rem", fontSize: ".85rem" }}>
                {strengthLabel(overallPct).emoji} {strengthLabel(overallPct).label} Boundaries
              </span>
            </div>
          </div>

          {sections.map((s) => {
            const pct = sectionScore(s);
            const str = strengthLabel(pct);
            return (
              <div key={s.id} style={{ background: "#fff", borderRadius: 14, padding: "1rem 1.2rem", marginBottom: ".8rem", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", display: "flex", alignItems: "center", gap: ".8rem" }}>
                <div style={{ fontSize: "1.5rem" }}>{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".3rem" }}>
                    <span style={{ fontWeight: 600, color: "#3D2B1F", fontSize: ".88rem" }}>{s.title}</span>
                    <span style={{ fontSize: ".82rem", color: str.color, fontWeight: 700 }}>{str.emoji} {pct}%</span>
                  </div>
                  <div style={{ background: "#F0E8DF", borderRadius: 10, height: 8, overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: str.color, borderRadius: 10 }} />
                  </div>
                  <div style={{ fontSize: ".72rem", color: "#7B6152", marginTop: ".2rem" }}>{str.label}</div>
                </div>
              </div>
            );
          })}

          {peerPct < 55 && (
            <div style={{ background: "#FFF3F3", border: "1.5px solid #F1948A", borderRadius: 14, padding: "1.2rem", marginBottom: "1rem" }}>
              <div style={{ fontWeight: 700, color: "#C0392B", marginBottom: ".6rem", fontSize: ".9rem" }}>🚨 Priority Focus: Peer Pressure & Alcohol</div>
              <ul style={{ margin: 0, paddingLeft: "1.2rem", fontSize: ".84rem", color: "#5D2B2B", lineHeight: 1.9 }}>
                <li>Decide your limit <strong>before</strong> you arrive, not after the first drink.</li>
                <li>Hold a drink without sipping — most people won't even notice.</li>
                <li>Keep an exit line ready: <em>"I've got an early start tomorrow."</em></li>
                <li>If alcohol is affecting your safety, talk to a trusted person or counsellor.</li>
              </ul>
            </div>
          )}

          <div style={{ background: "linear-gradient(135deg,#EAFAF1,#D5F5E3)", borderRadius: 14, padding: "1.2rem", marginBottom: "1rem", color: "#1E5631", fontSize: ".86rem", lineHeight: 1.8 }}>
            <strong>Remember:</strong> Noticing where your boundaries are weak is the first step most people skip. Every small "no" makes the next one easier. You deserve to feel safe. 💚
          </div>

          <button onClick={() => { setShowResults(false); setActiveSection(0); setAnswers({}); }}
            style={{ width: "100%", padding: ".9rem", background: "#3D2B1F", color: "#fff", border: "none", borderRadius: 12, fontSize: ".95rem", cursor: "pointer" }}>
            ← Retake Checklist
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "sans-serif", background: "linear-gradient(135deg,#FDF6EC,#F5EFE6)", minHeight: "100vh", padding: "1.5rem 1rem" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
          <div style={{ fontSize: "2rem" }}>🛡️</div>
          <h1 style={{ fontSize: "1.5rem", color: "#3D2B1F", margin: ".2rem 0" }}>Personal Boundaries Checklist</h1>
          <p style={{ color: "#7B6152", fontStyle: "italic", margin: 0, fontSize: ".85rem" }}>Be honest — this is just for you</p>
        </div>

        <div style={{ display: "flex", gap: ".4rem", marginBottom: "1rem", overflowX: "auto", paddingBottom: ".2rem" }}>
          {sections.map((s, i) => (
            <button key={s.id} onClick={() => setActiveSection(i)}
              style={{ flex: "0 0 auto", padding: ".45rem .9rem", borderRadius: 30,
                border: `2px solid ${activeSection === i ? s.color : "#DDD"}`,
                background: activeSection === i ? s.color : "#fff",
                color: activeSection === i ? "#fff" : "#7B6152",
                fontSize: ".75rem", cursor: "pointer", whiteSpace: "nowrap" }}>
              {s.icon} {s.title} {sectionComplete(s) ? "✓" : ""}
            </button>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: 18, padding: "1.4rem", boxShadow: "0 6px 24px rgba(0,0,0,0.08)", marginBottom: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: ".7rem", marginBottom: ".8rem" }}>
            <span style={{ fontSize: "1.5rem" }}>{sec.icon}</span>
            <div>
              <h2 style={{ margin: 0, fontSize: "1.1rem", color: "#3D2B1F" }}>{sec.title}</h2>
              <p style={{ margin: 0, color: "#7B6152", fontSize: ".78rem" }}>{sec.desc}</p>
            </div>
          </div>

          <div style={{ background: sec.light, borderRadius: 10, height: 5, marginBottom: "1rem", overflow: "hidden" }}>
            <div style={{ width: `${(sec.items.filter((_, i) => answers[`${sec.id}-${i}`] !== undefined).length / sec.items.length) * 100}%`, height: "100%", background: sec.color, transition: "width .3s" }} />
          </div>

          {sec.items.map((item, i) => {
            const key = `${sec.id}-${i}`;
            const chosen = answers[key];
            return (
              <div key={i} style={{ borderRadius: 12, border: `1.5px solid ${chosen ? sec.color + "55" : "#EEE"}`,
                padding: "1rem", marginBottom: ".7rem", background: chosen ? sec.light : "#FAFAFA" }}>
                <p style={{ margin: "0 0 .6rem", fontSize: ".87rem", color: "#3D2B1F", lineHeight: 1.6 }}>{item}</p>
                <div style={{ display: "flex", gap: ".35rem", flexWrap: "wrap" }}>
                  {LEVELS.map((lvl) => (
                    <button key={lvl} onClick={() => setAnswer(sec.id, i, lvl)}
                      style={{ padding: ".28rem .75rem", borderRadius: 20,
                        border: `1.5px solid ${chosen === lvl ? sec.color : "#DDD"}`,
                        background: chosen === lvl ? sec.color : "#fff",
                        color: chosen === lvl ? "#fff" : "#666",
                        fontSize: ".76rem", cursor: "pointer", fontWeight: chosen === lvl ? 700 : 400 }}>
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: ".8rem" }}>
          {activeSection > 0 && (
            <button onClick={() => setActiveSection(activeSection - 1)}
              style={{ flex: 1, padding: ".85rem", background: "#fff", color: "#3D2B1F", border: "2px solid #DDD", borderRadius: 12, fontSize: ".88rem", cursor: "pointer" }}>
              ← Back
            </button>
          )}
          {activeSection < sections.length - 1 ? (
            <button onClick={() => setActiveSection(activeSection + 1)}
              style={{ flex: 1, padding: ".85rem", background: sec.color, color: "#fff", border: "none", borderRadius: 12, fontSize: ".88rem", cursor: "pointer" }}>
              Next →
            </button>
          ) : (
            <button onClick={() => allComplete && setShowResults(true)} disabled={!allComplete}
              style={{ flex: 1, padding: ".85rem", background: allComplete ? "#3D2B1F" : "#CCC", color: "#fff", border: "none", borderRadius: 12, fontSize: ".88rem", cursor: allComplete ? "pointer" : "not-allowed" }}>
              {allComplete ? "✨ See My Results" : `${sections.filter(sectionComplete).length}/4 sections done`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}