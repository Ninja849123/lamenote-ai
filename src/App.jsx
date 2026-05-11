import { useState, useEffect, useRef, useCallback } from "react";

const EXCUSES = [
  "Sorry, my houseplant just achieved sentience and we're having a deep conversation about climate anxiety.",
  "Can't make it — my Oura ring says my readiness to socialize is critically low.",
  "I would, but I'm currently in hour 6 of a competitive bed rot session and I can't forfeit now.",
  "My therapist said I should only attend meetings that spark joy. This one sparks dread.",
  "I'm on a digital detox. I'm sending this message via carrier pigeon. The pigeon is also tired.",
  "Sorry, I'm optimizing my circadian rhythm by staring at a wall for 45 minutes.",
  "Can't — I accidentally made eye contact with my couch and now I'm contractually obligated to lie on it.",
  "I'm currently microdosing productivity by thinking about working without actually doing it.",
  "My emotional support water bottle is empty and I can't function in this state.",
  "I promised myself I'd only leave the house for emergencies. This is not an emergency.",
  "I'm in the middle of a very important nap feasibility study. Results pending.",
  "Sorry, my weighted blanket has me in a chokehold and I've accepted my fate.",
  "I can't come in — I'm conducting critical research on whether my ceiling has always looked like that.",
  "My horoscope said Mercury is in retrograde and honestly that tracks with my motivation levels.",
  "I would but I just meal-prepped 7 days of cereal and I need to guard it.",
  "Currently experiencing a bandwidth issue. The bandwidth is emotional.",
  "I'm allergic to that day of the week. Doctor's note pending.",
  "My cat looked at me with mild disappointment and I need to process that.",
  "Sorry, I accidentally opened TikTok 3 hours ago and I'm legally trapped.",
  "I'm busy manifesting. Can't say what. It's between me and the universe.",
];

const SIGH_ANALYSES = [
  { summary: "User attended a meeting. It happened. Key takeaway: existence is fleeting.", actions: ["Consider doing the thing.", "Or don't. No big deal."] },
  { summary: "A sigh of considerable depth was detected. The weight of unread emails hangs heavy.", actions: ["Mark all as read without looking.", "Pretend inbox doesn't exist."] },
  { summary: "This sigh carried the energy of someone who just opened a calendar invite for Friday at 4:58 PM.", actions: ["Decline with extreme prejudice.", "Accept and immediately forget."] },
  { summary: "Analysis complete. The sigh suggests the user recently said 'sure, I can take that on' and now regrets everything.", actions: ["Delegate to future self.", "Future self has also declined."] },
  { summary: "Detected: corporate fatigue with notes of existential ennui. Pairs well with cold coffee.", actions: ["Stare out window for 10 minutes.", "Google 'remote cabins for sale'."] },
  { summary: "This sigh contained multitudes. Specifically, the multitude of Slack notifications you're ignoring.", actions: ["Set status to 'focusing'.", "Actually focus on absolutely nothing."] },
  { summary: "A masterclass in resigned acceptance. 9.2/10 on the ennui scale.", actions: ["Lie down.", "Stay lying down."] },
  { summary: "The AI detected traces of ambition in this sigh, but they faded quickly. Recovery is expected.", actions: ["Suppress any remaining motivation.", "Return to baseline apathy."] },
  { summary: "User sighed with the intensity of someone whose 'quick 5-minute task' is now on hour 3.", actions: ["Close all tabs.", "Open them again because you forgot what you were doing."] },
  { summary: "Sigh profile matches: 'Just saw the group chat planning something for this weekend.'", actions: ["Mute the chat.", "Feign a prior commitment that doesn't exist."] },
];

const CRINGE_POSTS = [
  { user: "HorizontalHero", badge: "🏆", post: "Just hit a 14-day inbox avoidance streak. HR wants to talk but I haven't opened that email either.", time: "2m ago", likes: 847 },
  { user: "BedRotBoss", badge: "👑", post: "My Rot Score hasn't dipped below 90 all week. Doctors hate me (because I cancelled my appointment).", time: "8m ago", likes: 1203 },
  { user: "SighMaster9000", badge: "⭐", post: "Recorded a sigh so powerful it made my dog leave the room. Personal best.", time: "15m ago", likes: 634 },
  { user: "NapArchitect", badge: "🏅", post: "Successfully converted a 'quick rest' into a 4-hour blackout. The pillow fort held strong.", time: "23m ago", likes: 2891 },
  { user: "MehEnthusiast", badge: "💫", post: "Generated an excuse so good my boss apologized for inviting me to the meeting.", time: "31m ago", likes: 445 },
  { user: "OptimalSloth", badge: "🦥", post: "My fake Oura ring says my recovery is Elite. I recovered from standing up too fast.", time: "45m ago", likes: 1567 },
  { user: "PillowSensei", badge: "🥋", post: "Achieved Horizontal Living Legend status. Haven't been vertical since Tuesday.", time: "1h ago", likes: 3204 },
  { user: "DigitalMonk", badge: "🧘", post: "Completed a 2-hour meditation. It was a nap but let's call it mindfulness.", time: "1h ago", likes: 998 },
  { user: "ChaoticCalm", badge: "🌀", post: "Set 7 alarms. Snoozed all 7. Woke up at 2pm. Readiness: ELITE.", time: "2h ago", likes: 761 },
  { user: "ProcrastiNinja", badge: "🥷", post: "Due date was Monday. It's Thursday. I've achieved temporal transcendence.", time: "3h ago", likes: 1832 },
];

const ROT_BADGES = [
  { mins: 0, title: "Novice Napper", icon: "🌱" },
  { mins: 5, title: "Couch Curious", icon: "🛋️" },
  { mins: 15, title: "Pillow Fort Architect", icon: "🏗️" },
  { mins: 30, title: "Professional Recliner", icon: "💺" },
  { mins: 60, title: "Horizontal Living Legend", icon: "👑" },
  { mins: 120, title: "Bed Rot Deity", icon: "⚡" },
];

function getBadge(seconds) {
  const mins = seconds / 60;
  let badge = ROT_BADGES[0];
  for (const b of ROT_BADGES) {
    if (mins >= b.mins) badge = b;
  }
  return badge;
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ─── TAB: HOME ────────────────────────────────────────────
function HomeTab({ rotScore }) {
  const tips = [
    "Your rot trajectory is looking elite today.",
    "Remember: productivity is a social construct.",
    "You're one sigh away from peak wellness.",
    "Fun fact: beds were invented before desks. Priorities.",
    "Your fake health ring approves of your current state.",
    "Horizontal is just vertical with less effort.",
  ];
  const [tip] = useState(tips[Math.floor(Math.random() * tips.length)]);
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  return (
    <div style={{ padding: "20px 16px", opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(20px)", transition: "all 0.5s cubic-bezier(.2,.8,.3,1)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <span style={{ fontSize: 36 }}>🛏️</span>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontFamily: "'Space Mono', monospace", color: "var(--text)" }}>LameNote AI</h1>
          <p style={{ margin: 0, fontSize: 12, color: "var(--dim)", fontFamily: "'Space Mono', monospace" }}>World's #1 AI Note Forgetter • v1.0 (meh)</p>
        </div>
      </div>

      <div style={{ background: "var(--card)", borderRadius: 16, padding: 20, marginBottom: 16, border: "1px solid var(--border)" }}>
        <p style={{ margin: "0 0 6px", fontSize: 13, color: "var(--dim)", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", letterSpacing: 1 }}>Today's Rot Score</p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontSize: 48, fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "var(--accent)" }}>{rotScore}</span>
          <span style={{ fontSize: 20, color: "var(--dim)" }}>/100</span>
          {rotScore >= 90 && <span style={{ fontSize: 13, color: "var(--gold)", fontFamily: "'Space Mono', monospace" }}>⭐ personal best!</span>}
        </div>
        <div style={{ height: 8, background: "var(--border)", borderRadius: 4, marginTop: 12, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${rotScore}%`, background: "linear-gradient(90deg, var(--accent), var(--gold))", borderRadius: 4, transition: "width 1.5s cubic-bezier(.2,.8,.3,1)" }} />
        </div>
      </div>

      <div style={{ background: "var(--card)", borderRadius: 16, padding: 18, marginBottom: 16, border: "1px solid var(--border)" }}>
        <p style={{ margin: 0, fontSize: 13, color: "var(--dim)", fontFamily: "'Space Mono', monospace" }}>💡 Daily Wellness Tip</p>
        <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--text)", lineHeight: 1.5 }}>{tip}</p>
      </div>

      <div style={{ background: "var(--card)", borderRadius: 16, padding: 18, border: "1px solid var(--border)" }}>
        <p style={{ margin: "0 0 10px", fontSize: 13, color: "var(--dim)", fontFamily: "'Space Mono', monospace" }}>📊 Weekly Stats</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { label: "Sighs", value: Math.floor(Math.random() * 40) + 20, icon: "😮‍💨" },
            { label: "Excuses", value: Math.floor(Math.random() * 15) + 5, icon: "🙈" },
            { label: "Rot Hours", value: Math.floor(Math.random() * 30) + 10, icon: "🛌" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <p style={{ margin: "4px 0 2px", fontSize: 22, fontWeight: 700, fontFamily: "'Space Mono', monospace", color: "var(--text)" }}>{s.value}</p>
              <p style={{ margin: 0, fontSize: 11, color: "var(--dim)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── TAB: NOTES (Sigh Recorder + Excuse Gen) ─────────────
function NotesTab() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [excuse, setExcuse] = useState(null);
  const [excuseAnim, setExcuseAnim] = useState(false);
  const [sighScore, setSighScore] = useState(null);
  const timerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const startRecording = () => {
    setIsRecording(true);
    setAnalysis(null);
    setSighScore(null);
    setRecordTime(0);
    timerRef.current = setInterval(() => setRecordTime(t => t + 1), 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    clearInterval(timerRef.current);
    setAnalyzing(true);
    const delay = 1500 + Math.random() * 2000;
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysis(SIGH_ANALYSES[Math.floor(Math.random() * SIGH_ANALYSES.length)]);
      setSighScore((Math.random() * 3 + 7).toFixed(1));
    }, delay);
  };

  const generateExcuse = () => {
    setExcuseAnim(false);
    setTimeout(() => {
      setExcuse(EXCUSES[Math.floor(Math.random() * EXCUSES.length)]);
      setExcuseAnim(true);
    }, 50);
  };

  const copyExcuse = () => {
    if (excuse) {
      navigator.clipboard.writeText(excuse).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ padding: "20px 16px" }}>
      <h2 style={{ margin: "0 0 20px", fontSize: 18, fontFamily: "'Space Mono', monospace", color: "var(--text)" }}>😮‍💨 Sigh Recorder</h2>

      <div style={{ background: "var(--card)", borderRadius: 16, padding: 20, marginBottom: 16, border: "1px solid var(--border)", textAlign: "center" }}>
        <button
          onClick={isRecording ? stopRecording : startRecording}
          style={{
            width: 100, height: 100, borderRadius: "50%", border: "none", cursor: "pointer",
            background: isRecording ? "linear-gradient(135deg, #ef4444, #dc2626)" : "linear-gradient(135deg, var(--accent), #7c3aed)",
            color: "#fff", fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px",
            boxShadow: isRecording ? "0 0 30px rgba(239,68,68,0.4)" : "0 0 20px rgba(139,92,246,0.3)",
            animation: isRecording ? "pulse 1.5s ease-in-out infinite" : "none",
            transition: "all 0.3s ease",
          }}
        >
          {isRecording ? "⏹" : "🎙️"}
        </button>
        <p style={{ margin: 0, fontSize: 13, color: "var(--dim)", fontFamily: "'Space Mono', monospace" }}>
          {isRecording ? `Recording sigh... ${recordTime}s` : analyzing ? "🔄 Analyzing existential weight..." : "Tap to record your sigh"}
        </p>
      </div>

      {analysis && (
        <div style={{ background: "var(--card)", borderRadius: 16, padding: 18, marginBottom: 16, border: "1px solid var(--border)", animation: "fadeUp 0.4s ease" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <p style={{ margin: 0, fontSize: 13, fontFamily: "'Space Mono', monospace", color: "var(--gold)" }}>Sigh Score: {sighScore}/10</p>
            <span style={{ fontSize: 11, color: "var(--dim)" }}>AI Verified™</span>
          </div>
          <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 600, color: "var(--dim)", fontFamily: "'Space Mono', monospace" }}>Sample Summary:</p>
          <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--text)", lineHeight: 1.5 }}>{analysis.summary}</p>
          <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 600, color: "var(--dim)", fontFamily: "'Space Mono', monospace" }}>Action Items:</p>
          {analysis.actions.map((a, i) => (
            <p key={i} style={{ margin: "2px 0", fontSize: 14, color: "var(--text)" }}>{i + 1}. {a}</p>
          ))}
        </div>
      )}

      <h2 style={{ margin: "28px 0 16px", fontSize: 18, fontFamily: "'Space Mono', monospace", color: "var(--text)" }}>🙈 Excuse Generator</h2>

      <div style={{ background: "var(--card)", borderRadius: 16, padding: 18, border: "1px solid var(--border)" }}>
        <button
          onClick={generateExcuse}
          style={{
            width: "100%", padding: "14px", border: "none", borderRadius: 12, cursor: "pointer",
            background: "linear-gradient(135deg, var(--accent), #7c3aed)", color: "#fff",
            fontSize: 14, fontFamily: "'Space Mono', monospace", fontWeight: 600,
            transition: "transform 0.15s ease",
          }}
          onMouseDown={e => e.currentTarget.style.transform = "scale(0.97)"}
          onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
        >
          Generate Believable Excuse
        </button>
        {excuse && (
          <div style={{ marginTop: 14, opacity: excuseAnim ? 1 : 0, transform: excuseAnim ? "translateY(0)" : "translateY(10px)", transition: "all 0.35s ease" }}>
            <p style={{ margin: "0 0 10px", fontSize: 14, color: "var(--text)", lineHeight: 1.5, fontStyle: "italic" }}>"{excuse}"</p>
            <button
              onClick={copyExcuse}
              style={{
                padding: "8px 16px", border: "1px solid var(--border)", borderRadius: 8, cursor: "pointer",
                background: copied ? "var(--accent)" : "transparent", color: copied ? "#fff" : "var(--dim)",
                fontSize: 12, fontFamily: "'Space Mono', monospace", transition: "all 0.2s ease",
              }}
            >
              {copied ? "✓ Copied!" : "📋 Copy to clipboard"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── TAB: UNWELLNESS ──────────────────────────────────────
function UnwellnessTab() {
  const [synced, setSynced] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [rotActive, setRotActive] = useState(false);
  const [rotSeconds, setRotSeconds] = useState(0);
  const rotRef = useRef(null);

  const [metrics] = useState({
    readiness: Math.floor(Math.random() * 15) + 85,
    recovery: Math.floor(Math.random() * 10) + 90,
    hrv: Math.floor(Math.random() * 20) + 60,
    sleepScore: Math.floor(Math.random() * 10) + 90,
    steps: Math.floor(Math.random() * 200) + 12,
  });

  const syncRing = () => {
    setSyncing(true);
    setTimeout(() => { setSyncing(false); setSynced(true); }, 2200);
  };

  const toggleRot = () => {
    if (rotActive) {
      setRotActive(false);
      clearInterval(rotRef.current);
    } else {
      setRotActive(true);
      setRotSeconds(0);
      rotRef.current = setInterval(() => setRotSeconds(s => s + 1), 1000);
    }
  };

  useEffect(() => () => clearInterval(rotRef.current), []);

  const badge = getBadge(rotSeconds);

  return (
    <div style={{ padding: "20px 16px" }}>
      <h2 style={{ margin: "0 0 20px", fontSize: 18, fontFamily: "'Space Mono', monospace", color: "var(--text)" }}>💍 Fake Health Ring</h2>

      <div style={{ background: "var(--card)", borderRadius: 16, padding: 20, marginBottom: 16, border: "1px solid var(--border)" }}>
        {!synced ? (
          <div style={{ textAlign: "center" }}>
            <button
              onClick={syncRing}
              disabled={syncing}
              style={{
                padding: "14px 28px", border: "none", borderRadius: 12, cursor: syncing ? "wait" : "pointer",
                background: syncing ? "var(--border)" : "linear-gradient(135deg, var(--gold), #f59e0b)",
                color: syncing ? "var(--dim)" : "#000", fontSize: 14, fontFamily: "'Space Mono', monospace", fontWeight: 600,
              }}
            >
              {syncing ? "🔄 Syncing imaginary ring..." : "Sync Fake Health Ring"}
            </button>
            <p style={{ margin: "10px 0 0", fontSize: 12, color: "var(--dim)" }}>Connects to your imaginary Oura/Whoop/Ultrahuman</p>
          </div>
        ) : (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: "var(--accent)", fontFamily: "'Space Mono', monospace" }}>✓ Synced with imaginary ring</span>
              <span style={{ fontSize: 11, color: "var(--dim)" }}>Updated: just now (not really)</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Readiness", value: metrics.readiness, unit: "%", status: "ELITE", color: "var(--accent)" },
                { label: "Recovery", value: metrics.recovery, unit: "%", status: "OPTIMAL", color: "#22c55e" },
                { label: "HRV", value: metrics.hrv, unit: "ms", status: "GODLIKE", color: "var(--gold)" },
                { label: "Steps", value: metrics.steps, unit: "", status: "ENOUGH", color: "#ef4444" },
              ].map((m, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: 14, border: "1px solid var(--border)" }}>
                  <p style={{ margin: 0, fontSize: 11, color: "var(--dim)", fontFamily: "'Space Mono', monospace" }}>{m.label}</p>
                  <p style={{ margin: "4px 0 2px", fontSize: 26, fontWeight: 700, fontFamily: "'Space Mono', monospace", color: m.color }}>{m.value}{m.unit}</p>
                  <p style={{ margin: 0, fontSize: 11, fontFamily: "'Space Mono', monospace", color: m.color }}>{m.status}</p>
                </div>
              ))}
            </div>
            <p style={{ margin: "14px 0 0", fontSize: 12, color: "var(--dim)", textAlign: "center", fontStyle: "italic" }}>
              Sleep Score: {metrics.sleepScore}/100 — "You excel at unconsciousness"
            </p>
          </div>
        )}
      </div>

      <h2 style={{ margin: "28px 0 16px", fontSize: 18, fontFamily: "'Space Mono', monospace", color: "var(--text)" }}>🛌 Bed Rot Session</h2>

      <div style={{ background: "var(--card)", borderRadius: 16, padding: 20, border: "1px solid var(--border)", textAlign: "center" }}>
        <p style={{ margin: "0 0 4px", fontSize: 40, fontFamily: "'Space Mono', monospace", color: rotActive ? "var(--accent)" : "var(--text)" }}>{formatTime(rotSeconds)}</p>
        <p style={{ margin: "0 0 16px", fontSize: 14, color: "var(--gold)" }}>{badge.icon} {badge.title}</p>
        <button
          onClick={toggleRot}
          style={{
            width: "100%", padding: "14px", border: "none", borderRadius: 12, cursor: "pointer",
            background: rotActive ? "linear-gradient(135deg, #ef4444, #dc2626)" : "linear-gradient(135deg, var(--accent), #7c3aed)",
            color: "#fff", fontSize: 14, fontFamily: "'Space Mono', monospace", fontWeight: 600,
          }}
        >
          {rotActive ? "⏹ End Rot Session" : "→ Start Ultimate Bed Rot Session 😀"}
        </button>
        {rotActive && (
          <p style={{ margin: "12px 0 0", fontSize: 12, color: "var(--dim)", fontStyle: "italic", animation: "fadeUp 0.3s ease" }}>
            {rotSeconds < 60 ? "Just getting started. Settle in." :
             rotSeconds < 300 ? "Excellent form. The mattress approves." :
             rotSeconds < 900 ? "You've transcended. Time is a construct." :
             rotSeconds < 1800 ? "Horizontal Living Legend status incoming..." :
             "You've achieved rot enlightenment. We're not even tracking anymore."}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── TAB: CRINGE SOCIAL ──────────────────────────────────
function CringeTab() {
  const [liked, setLiked] = useState({});
  const toggleLike = (i) => setLiked(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <div style={{ padding: "20px 16px" }}>
      <h2 style={{ margin: "0 0 6px", fontSize: 18, fontFamily: "'Space Mono', monospace", color: "var(--text)" }}>🫣 Cringe Social</h2>
      <p style={{ margin: "0 0 20px", fontSize: 12, color: "var(--dim)" }}>A private feed of professional meh-ers</p>

      {CRINGE_POSTS.map((post, i) => (
        <div key={i} style={{
          background: "var(--card)", borderRadius: 16, padding: 16, marginBottom: 12,
          border: "1px solid var(--border)", animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 14 }}>{post.badge}</span>
              <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "'Space Mono', monospace", color: "var(--accent)" }}>@{post.user}</span>
            </div>
            <span style={{ fontSize: 11, color: "var(--dim)" }}>{post.time}</span>
          </div>
          <p style={{ margin: "0 0 10px", fontSize: 14, color: "var(--text)", lineHeight: 1.5 }}>{post.post}</p>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <button
              onClick={() => toggleLike(i)}
              style={{
                background: "none", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "'Space Mono', monospace",
                color: liked[i] ? "var(--accent)" : "var(--dim)", transition: "color 0.2s ease", padding: 0,
              }}
            >
              {liked[i] ? "💜" : "🤍"} {post.likes + (liked[i] ? 1 : 0)}
            </button>
            <span style={{ fontSize: 12, color: "var(--dim)", cursor: "pointer" }}>💬 Reply "same"</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────
const TABS = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "notes", label: "Notes", icon: "📝" },
  { id: "unwellness", label: "Unwellness", icon: "💫" },
  { id: "cringe", label: "Cringe Social", icon: "🫣" },
];

export default function LameNoteAI() {
  const [tab, setTab] = useState("home");
  const [rotScore] = useState(Math.floor(Math.random() * 12) + 88);

  return (
    <div style={{
      maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "var(--bg)", color: "var(--text)",
      fontFamily: "'DM Sans', -apple-system, sans-serif", position: "relative", paddingBottom: 80,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;500;600;700&display=swap');
        :root {
          --bg: #0a0a0f;
          --card: #141420;
          --border: #1e1e30;
          --text: #e8e8f0;
          --dim: #6b6b8a;
          --accent: #8b5cf6;
          --gold: #f59e0b;
        }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; background: #0a0a0f; }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::-webkit-scrollbar { width: 0; }
      `}</style>

      {tab === "home" && <HomeTab rotScore={rotScore} />}
      {tab === "notes" && <NotesTab />}
      {tab === "unwellness" && <UnwellnessTab />}
      {tab === "cringe" && <CringeTab />}

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 430, background: "rgba(10,10,15,0.95)", backdropFilter: "blur(20px)",
        borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-around",
        padding: "10px 0 18px", zIndex: 100,
      }}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column",
              alignItems: "center", gap: 3, padding: "4px 12px", transition: "all 0.2s ease",
              opacity: tab === t.id ? 1 : 0.5,
            }}
          >
            <span style={{ fontSize: 20 }}>{t.icon}</span>
            <span style={{
              fontSize: 10, fontFamily: "'Space Mono', monospace",
              color: tab === t.id ? "var(--accent)" : "var(--dim)",
              fontWeight: tab === t.id ? 700 : 400,
            }}>{t.label}</span>
            {t.id === "notes" && (
              <span style={{
                position: "absolute", top: 4, marginLeft: 20, width: 16, height: 16, borderRadius: "50%",
                background: "var(--accent)", fontSize: 9, color: "#fff", display: "flex", alignItems: "center",
                justifyContent: "center", fontWeight: 700,
              }}>0</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}