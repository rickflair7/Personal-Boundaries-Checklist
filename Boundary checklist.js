import { useState } from "react";

const sections = [
  {
    id: "peer",
    icon: "🍻",
    title: "Peer Pressure & Alcohol",
    color: "#C0392B",
    light: "#FDEDEC",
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
    id: "social",
    icon: "🤝",
    title: "Relationships & Social",
    color: "#1A5276",
    light: "#EBF5FB",
    desc: "How you protect your wellbeing in friendships and social life",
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
    id: "work",
    icon: "💼",
    title: "Work & Professional",
    color: "#1E8449",
    light: "#EAFAF1",
    desc: "How you protect your time, energy, and dignity at work",
    items: [
      "I don't answer work messages outside of working hours",
      "I speak up when I'm given unreasonable tasks or deadlines",
      "I take my full lunch break without guilt",
      "I can ask for help without feeling weak",
      "I protect my time and decline unnecessary meetings",
      "I don't let coworkers take credit for my work",
    ],
  },
  {
    id: "self",
    icon: "🌱",
    title: "Personal Space & Self",
    color: "#7D6608",
    light: "#FEFDE7",
    desc: "How well you know and honour your own needs",
    items: [
      "I recognise when I'm feeling overwhelmed before it becomes a crisis",
      "I sleep and eat regularly, even during busy or social seasons",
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

export default function BoundaryChecklist() {
  const [answers, setAnswers] = useState({});
  const [activeSection, setActiveSection] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const setAnswer = (sectionId, itemIdx, level) => {
    setAnswers((prev) => ({
      ...prev,
      [`${sectionId}-${itemIdx}`]: level,
    }));
  };

  const sectionScore = (section) => {
    const items = section.items;
    const total = items.length * 3;
    const gained = items.reduce((sum, _, i) => {
      const val = answers[`${section.id}-${i}`];
      return sum + (val !== undefined ? SCORES[val] : 0);
    }, 0);
    return Math.round((gained / total) * 100);
  };

  const sectionComplete = (section) =>
    section.items.every((_, i) => answers[`${section.id}-${i}`] !== undefined);

  const allComplete = sections.every(sectionComplete);
  const overallPct =
    sections.reduce((sum, s) => sum + sectionScore(s), 0) / sections.length;

  const peerPct = sectionScore(sections[0]);
  const peerTips = [];
  if (peerPct < 55) {
    peerTips.push("Try the 'pre-decision' rule: decide your drink limit before you arrive, not after.");
    peerTips.push("It's okay to hold a drink without sipping — most people won't notice.");
    peerTips.push("Have an exit phrase ready: 'I've got an early start tomorrow' is always valid.");
    peerTips.push("Consider speaking to a trusted friend, counsellor, or calling a helpline if alcohol is becoming a safety issue.");
  }

  const sec = sections[activeSection];

  if (showResults) {
    return (
      <div style={{ fontFamily: "'Georgia', serif", background: "linear-gradient(135deg, #FDF6EC 0%, #F5EFE6 100%)", minHeight: "100vh", padding: "2rem 1rem" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: ".5rem" }}>🛡️</div>
            <h1 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "2rem", color: "#3D2B1F", margin: 0 }}>Your Boundary Profile</h1>
            <p style={{ color: "#7B6152", marginTop: ".5rem", fontStyle: "italic" }}>Awareness is always the first step</p>
          </div>

          {/* Overall ring */}
          <div style={{ background: "#fff", borderRadius: 20, padding: "2rem", marginBottom: "1.5rem", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", textAlign: "center" }}>
            <div style={{ position: "relative", display: "inline-block", width: 140, height: 140 }}>
              <svg width="140" height="140" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="56" fill="none" stroke="#F0E8DF" strokeWidth="14" />
                <circle cx="70" cy="70" r="56" fill="none" stroke={strengthLabel(overallPct).color} strokeWidth="14"
                  strokeDasharray={`${(overallPct / 100) * 351.86} 351.86`}
                  strokeLinecap="round" transform="rotate(-90 70 70)" style={{ transition: "stroke-dasharray 1s ease" }} />
              </svg>
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
                <div style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#3D2B1F" }}>{Math.round(overallPct)}%</div>
                <div style={{ fontSize: ".7rem", color: "#7B6152" }}>Overall</div>
              </div>
            </div>
            <div style={{ marginTop: "1rem" }}>
              <span style={{ background: strengthLabel(overallPct).color, color: "#fff", borderRadius: 20, padding: ".3rem 1rem", fontFamily: "sans-serif", fontSize: ".9rem" }}>
                {strengthLabel(overallPct).emoji} {strengthLabel(overallPct).label} Boundaries
              </span>
            </div>
          </div>

          {/* Per-section scores */}
          <div style={{ display: "grid", gap: "1rem", marginBottom: "1.5rem" }}>
            {sections.map((s) => {
              const pct = sectionScore(s);
              const str = strengthLabel(pct);
              return (
                <div key={s.id} style={{ background: "#fff", borderRadius: 16, padding: "1.2rem 1.5rem", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ fontSize: "1.8rem" }}>{s.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".4rem" }}>
                      <span style={{ fontFamily: "sans-serif", fontWeight: 600, color: "#3D2B1F", fontSize: ".95rem" }}>{s.title}</span>
                      <span style={{ fontFamily: "sans-serif", fontSize: ".85rem", color: str.color, fontWeight: 700 }}>{str.emoji} {pct}%</span>
                    </div>
                    <div style={{ background: "#F0E8DF", borderRadius: 10, height: 8, overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: str.color, borderRadius: 10, transition: "width 1s ease" }} />
                    </div>
                    <div style={{ fontFamily: "sans-serif", fontSize: ".75rem", color: "#7B6152", marginTop: ".3rem" }}>{str.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Priority tips - peer pressure */}
          {peerTips.length > 0 && (
            <div style={{ background: "#FFF3F3", border: "1.5px solid #F1948A", borderRadius: 16, padding: "1.5rem", marginBottom: "1.5rem" }}>
              <div style={{ fontFamily: "sans-serif", fontWeight: 700, color: "#C0392B", marginBottom: ".8rem", fontSize: ".95rem" }}>🚨 Priority Focus: Peer Pressure & Alcohol</div>
              <ul style={{ margin: 0, paddingLeft: "1.2rem", fontFamily: "sans-serif", fontSize: ".88rem", color: "#5D2B2B", lineHeight: 1.8 }}>
                {peerTips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}

          {/* Affirming close */}
          <div style={{ background: "linear-gradient(135deg, #EAFAF1, #D5F5E3)", borderRadius: 16, padding: "1.5rem", marginBottom: "1.5rem", fontFamily: "sans-serif", color: "#1E5631", fontSize: ".9rem", lineHeight: 1.8 }}>
            <strong>Remember:</strong> Recognising where your boundaries are weak is a superpower — most people never do this. Every small "no" you practice makes the next one easier. You deserve to feel safe in your own life. 💚
          </div>

          <button onClick={() => { setShowResults(false); setActiveSection(0); }}
            style={{ width: "100%", padding: "1rem", background: "#3D2B1F", color: "#fff", border: "none", borderRadius: 12, fontFamily: "sans-serif", fontSize: "1rem", cursor: "pointer" }}>
            ← Retake Checklist
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "linear-gradient(135deg, #FDF6EC 0%, #F5EFE6 100%)", minHeight: "100vh", padding: "2rem 1rem" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: ".4rem" }}>🛡️</div>
          <h1 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.9rem", color: "#3D2B1F", margin: 0 }}>Personal Boundaries Checklist</h1>
          <p style={{ color: "#7B6152", fontStyle: "italic", marginTop: ".4rem", fontSize: ".95rem" }}>Honest answers only — this is for you</p>
        </div>

        {/* Section tabs */}
        <div style={{ display: "flex", gap: ".5rem", marginBottom: "1.5rem", overflowX: "auto", paddingBottom: ".3rem" }}>
          {sections.map((s, i) => (
            <button key={s.id} onClick={() => setActiveSection(i)}
              style={{ flex: "0 0 auto", padding: ".5rem 1rem", borderRadius: 30, border: `2px solid ${activeSection === i ? s.color : "#DDD"}`,
                background: activeSection === i ? s.color : "#fff", color: activeSection === i ? "#fff" : "#7B6152",
                fontFamily: "sans-serif", fontSize: ".8rem", cursor: "pointer", display: "flex", alignItems: "center", gap: ".4rem", transition: "all .2s" }}>
              {s.icon} {s.title}
              {sectionComplete(s) && <span style={{ background: "rgba(255,255,255,0.3)", borderRadius: "50%", width: 16, height: 16, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: ".65rem" }}>✓</span>}
            </button>
          ))}
        </div>

        {/* Active section card */}
        <div style={{ background: "#fff", borderRadius: 20, padding: "1.8rem", boxShadow: "0 6px 28px rgba(0,0,0,0.08)", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: ".8rem", marginBottom: ".4rem" }}>
            <span style={{ fontSize: "1.8rem" }}>{sec.icon}</span>
            <div>
              <h2 style={{ margin: 0, fontFamily: "'Palatino Linotype', Palatino, serif", color: "#3D2B1F", fontSize: "1.3rem" }}>{sec.title}</h2>
              <p style={{ margin: 0, color: "#7B6152", fontSize: ".82rem", fontFamily: "sans-serif" }}>{sec.desc}</p>
            </div>
          </div>

          <div style={{ background: sec.light, borderRadius: 10, height: 4, margin: "1rem 0", overflow: "hidden" }}>
            <div style={{ width: `${(sec.items.filter((_, i) => answers[`${sec.id}-${i}`] !== undefined).length / sec.items.length) * 100}%`, height: "100%", background: sec.color, transition: "width .4s ease" }} />
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            {sec.items.map((item, i) => {
              const key = `${sec.id}-${i}`;
              const chosen = answers[key];
              return (
                <div key={i} style={{ borderRadius: 12, border: `1.5px solid ${chosen ? sec.color + "44" : "#EEE"}`, padding: "1rem 1.2rem", background: chosen ? sec.light : "#FAFAFA", transition: "all .2s" }}>
                  <p style={{ margin: "0 0 .7rem", fontFamily: "sans-serif", fontSize: ".88rem", color: "#3D2B1F", lineHeight: 1.6 }}>{item}</p>
                  <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap" }}>
                    {LEVELS.map((lvl) => (
                      <button key={lvl} onClick={() => setAnswer(sec.id, i, lvl)}
                        style={{ padding: ".3rem .8rem", borderRadius: 20, border: `1.5px solid ${chosen === lvl ? sec.color : "#DDD"}`,
                          background: chosen === lvl ? sec.color : "#fff", color: chosen === lvl ? "#fff" : "#555",
                          fontFamily: "sans-serif", fontSize: ".78rem", cursor: "pointer", transition: "all .15s", fontWeight: chosen === lvl ? 700 : 400 }}>
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "space-between" }}>
          {activeSection > 0 && (
            <button onClick={() => setActiveSection(activeSection - 1)}
              style={{ flex: 1, padding: ".9rem", background: "#fff", color: "#3D2B1F", border: "2px solid #DDD", borderRadius: 12, fontFamily: "sans-serif", cursor: "pointer", fontSize: ".9rem" }}>
              ← Previous
            </button>
          )}
          {activeSection < sections.length - 1 ? (
            <button onClick={() => setActiveSection(activeSection + 1)}
              style={{ flex: 1, padding: ".9rem", background: sec.color, color: "#fff", border: "none", borderRadius: 12, fontFamily: "sans-serif", cursor: "pointer", fontSize: ".9rem" }}>
              Next Section →
            </button>
          ) : (
            <button onClick={() => setShowResults(true)} disabled={!allComplete}
              style={{ flex: 1, padding: ".9rem", background: allComplete ? "#3D2B1F" : "#CCC", color: "#fff", border: "none", borderRadius: 12, fontFamily: "sans-serif", cursor: allComplete ? "pointer" : "not-allowed", fontSize: ".9rem" }}>
              {allComplete ? "✨ See My Results" : `Complete all sections first`}
            </button>
          )}
        </div>

        {!allComplete && (
          <p style={{ textAlign: "center", fontFamily: "sans-serif", fontSize: ".78rem", color: "#AAA", marginTop: "1rem" }}>
            {sections.filter(sectionComplete).length} of {sections.length} sections complete
          </p>
        )}
      </div>
    </div>
  );
}