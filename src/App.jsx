import { useState } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const ACCENT = "linear-gradient(135deg, #7C3AED 0%, #2563EB 100%)";

// ─── Prompt Engine ────────────────────────────────────────────────────────────
const PROMPTS = {
  blog: ({ topic, audience, tone, length, keywords }) => `
You are a senior content strategist at a top-tier digital agency. Write a long-form blog post that ranks on Google and genuinely helps readers.

BRIEF:
- Topic: ${topic}
- Target Audience: ${audience}
- Tone: ${tone}
- Target Length: ${length} words
- SEO Keywords to include naturally: ${keywords || "none specified"}

REQUIREMENTS:
1. Hook opening — start with a surprising stat, bold claim, or vivid scenario. NOT "In today's world…"
2. Use H2/H3 subheadings that could themselves appear in search results
3. Include at least 3 actionable takeaways per major section
4. End with a specific, value-driven CTA (not "Let us know your thoughts!")
5. Embed keywords naturally — never force them
6. Use conversational but authoritative voice
7. Include transition sentences between sections for flow
8. Format: markdown with proper ## / ### headings, **bold** for key terms, bullet lists where appropriate

Write ONLY the blog post. Start immediately with the headline.`.trim(),

  email: ({ type, goal, recipient, sender, context, tone }) => `
You are a B2B copywriter who's written emails that generated millions in pipeline. Every email you write gets opened, read, and replied to.

EMAIL BRIEF:
- Email Type: ${type}
- Goal: ${goal}
- Sender: ${sender}
- Recipient / Audience: ${recipient}
- Context / Background: ${context || "none"}
- Tone: ${tone}

REQUIREMENTS:
1. Subject line: under 50 chars, no clickbait, creates genuine curiosity or urgency
2. Preview text: 85–100 chars that complements, not repeats, the subject
3. Opening: Reference something specific about the recipient or their situation
4. Body: Short paragraphs (2–3 sentences max), single key idea per email
5. CTA: One clear action. Button-style language: "Book 15 minutes" not "Feel free to reach out"
6. PS: Add a compelling P.S. if it's a cold outreach email
7. NO: "I hope this email finds you well", "Please don't hesitate", "Best regards"

FORMAT your response as:
SUBJECT: [subject line]
PREVIEW: [preview text]

[Email body in markdown]

Write the email now.`.trim(),

  marketing: ({ product, audience, channel, goal, usp, tone }) => `
You are a growth marketer who has scaled multiple DTC brands to 8 figures. Write conversion-optimized marketing copy.

CAMPAIGN BRIEF:
- Product / Service: ${product}
- Target Audience: ${audience}
- Channel: ${channel}
- Campaign Goal: ${goal}
- Unique Selling Proposition: ${usp}
- Tone: ${tone}

DELIVERABLES — write all three:
1. HEADLINE: 1 high-converting headline (under 10 words). Lead with the outcome, not the feature.
2. SUBHEADLINE: 1 supporting line that handles the most common objection
3. BODY COPY: 80–120 words that follows PAS (Problem→Agitate→Solution) framework
4. SOCIAL PROOF HOOK: Write one testimonial-style quote (fictional but realistic)
5. CTA: 3 variations of the call-to-action button text

REQUIREMENTS:
- Never use: "game-changer", "revolutionary", "unlock", "journey", "best-in-class"
- Specificity > vagueness. "$47/mo" beats "affordable"
- Use power words that trigger emotion without being manipulative
- Mirror the language your audience actually uses

Format with clear labels. Start now.`.trim(),

  social: ({ platform, topic, goal, audience, tone, count }) => `
You are a viral content creator who has grown multiple accounts to 100K+ followers. You understand platform algorithms, hook psychology, and what makes people stop scrolling.

BRIEF:
- Platform: ${platform}
- Topic: ${topic}
- Goal: ${goal} (likes/shares/saves/follows/clicks)
- Target Audience: ${audience}
- Tone: ${tone}
- Number of variations: ${count}

REQUIREMENTS FOR EACH POST:
1. First line is a SCROLL-STOPPER. Test: would you keep reading if you saw this in your feed?
2. Use the platform's native language (Twitter: punchy; LinkedIn: insight-led; Instagram: emotional; TikTok: chaotic/raw)
3. For Twitter/X: consider threads if the topic warrants it
4. For LinkedIn: open with a counterintuitive statement, end with a question
5. For Instagram: emoji usage feels natural, not forced; include hashtag block
6. Include hook type label for each: [CURIOSITY GAP] [CONTROVERSY] [RELATABILITY] [DATA/STAT] [STORY]
7. Each post should have a distinct angle — not just the same thing reworded

Generate ${count} unique post variations now. Label them POST 1, POST 2, etc.`.trim(),
};

// ─── Content Config ───────────────────────────────────────────────────────────
const CONTENT_TYPES = [
  {
    id: "blog",
    label: "Blog Post",
    icon: "📝",
    description: "SEO-optimized long-form content",
    color: "#7C3AED",
    fields: [
      { key: "topic", label: "TOPIC *", type: "input", placeholder: "The Future of Remote Work in 2025" },
      { key: "audience", label: "TARGET AUDIENCE *", type: "input", placeholder: "HR managers at mid-size tech companies" },
      { key: "tone", label: "TONE", type: "select", options: ["Informative & Expert", "Conversational & Friendly", "Provocative & Bold", "Academic & Research-driven", "Storytelling"] },
      { key: "length", label: "TARGET WORD COUNT", type: "select", options: ["600–800", "800–1200", "1200–1800", "1800–2500"] },
      { key: "keywords", label: "SEO KEYWORDS (comma-separated)", type: "input", placeholder: "remote work tools, hybrid teams, async communication" },
    ],
  },
  {
    id: "email",
    label: "Email Copy",
    icon: "📧",
    description: "High-converting email campaigns",
    color: "#2563EB",
    fields: [
      { key: "type", label: "EMAIL TYPE *", type: "select", options: ["Cold Outreach", "Nurture Sequence", "Product Launch", "Re-engagement", "Welcome Email", "Event Invite"] },
      { key: "goal", label: "EMAIL GOAL *", type: "input", placeholder: "Book a product demo call" },
      { key: "sender", label: "FROM (sender context)", type: "input", placeholder: "Sarah, Head of Growth at Karmix" },
      { key: "recipient", label: "RECIPIENT / AUDIENCE *", type: "input", placeholder: "B2B SaaS founders, 20-100 employees" },
      { key: "context", label: "CONTEXT / BACKGROUND", type: "textarea", placeholder: "They signed up 14 days ago but haven't activated their account..." },
      { key: "tone", label: "TONE", type: "select", options: ["Professional & Concise", "Warm & Personal", "Urgent & Direct", "Playful & Creative"] },
    ],
  },
  {
    id: "marketing",
    label: "Marketing Copy",
    icon: "🎯",
    description: "Ads, landing pages & campaigns",
    color: "#0891B2",
    fields: [
      { key: "product", label: "PRODUCT / SERVICE *", type: "input", placeholder: "AI-powered project management tool" },
      { key: "audience", label: "TARGET AUDIENCE *", type: "input", placeholder: "Startup founders overwhelmed by team chaos" },
      { key: "channel", label: "CHANNEL", type: "select", options: ["Facebook/Meta Ads", "Google Ads", "LinkedIn Ads", "Landing Page", "Product Hunt", "App Store Listing"] },
      { key: "goal", label: "CAMPAIGN GOAL *", type: "input", placeholder: "Drive free trial signups" },
      { key: "usp", label: "UNIQUE VALUE PROPOSITION *", type: "input", placeholder: "Cut meeting time by 60% with async standups" },
      { key: "tone", label: "TONE", type: "select", options: ["Bold & Confident", "Empathetic & Problem-aware", "Playful & Irreverent", "Premium & Aspirational"] },
    ],
  },
  {
    id: "social",
    label: "Social Media",
    icon: "📱",
    description: "Viral-optimized platform content",
    color: "#059669",
    fields: [
      { key: "platform", label: "PLATFORM *", type: "select", options: ["LinkedIn", "Twitter / X", "Instagram", "TikTok Script", "All Platforms"] },
      { key: "topic", label: "TOPIC *", type: "input", placeholder: "Why I quit my $200K job to build a startup" },
      { key: "goal", label: "CONTENT GOAL", type: "select", options: ["Grow Followers", "Drive Engagement", "Build Thought Leadership", "Drive Traffic / Clicks", "Announce Something"] },
      { key: "audience", label: "TARGET AUDIENCE", type: "input", placeholder: "Ambitious 25–35 year olds in tech" },
      { key: "tone", label: "TONE", type: "select", options: ["Raw & Authentic", "Witty & Sharp", "Motivational", "Educational", "Controversial"] },
      { key: "count", label: "VARIATIONS", type: "select", options: ["3", "5", "7"] },
    ],
  },
];

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = {
  app: {
    minHeight: "100vh",
    background: "#0A0A0A",
    color: "#E4E4E7",
    fontFamily: "'Inter', system-ui, sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  nav: {
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(10,10,10,0.9)",
    backdropFilter: "blur(12px)",
    position: "sticky",
    top: 0,
    zIndex: 50,
    padding: "0 24px",
    height: 60,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navLeft: { display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" },
  logoDot: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: ACCENT,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
  },
  navPill: {
    background: "rgba(124,58,237,0.15)",
    border: "1px solid rgba(124,58,237,0.3)",
    color: "#A78BFA",
    padding: "3px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.05em",
  },
  layout: {
    display: "flex",
    flex: 1,
    maxWidth: 1200,
    width: "100%",
    margin: "0 auto",
    padding: "32px 24px",
    gap: 24,
  },
  sidebar: {
    width: 220,
    flexShrink: 0,
  },
  sidebarLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: "#52525B",
    letterSpacing: "0.08em",
    marginBottom: 10,
  },
  sideCard: (active, color) => ({
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    borderRadius: 10,
    cursor: "pointer",
    marginBottom: 4,
    background: active ? `${color}18` : "transparent",
    border: active ? `1px solid ${color}30` : "1px solid transparent",
    transition: "all 0.15s",
  }),
  sideIcon: (active, color) => ({
    fontSize: 18,
    width: 32,
    height: 32,
    borderRadius: 8,
    background: active ? `${color}25` : "rgba(255,255,255,0.04)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  }),
  sideText: (active) => ({
    flex: 1,
  }),
  sideTitle: (active, color) => ({
    fontSize: 13,
    fontWeight: 700,
    color: active ? color : "#A1A1AA",
    lineHeight: 1.2,
  }),
  sideDesc: {
    fontSize: 11,
    color: "#52525B",
    lineHeight: 1.3,
    marginTop: 1,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  contentHeader: {
    marginBottom: 24,
  },
  contentEyebrow: {
    fontSize: 11,
    fontWeight: 700,
    color: "#7C3AED",
    letterSpacing: "0.08em",
    marginBottom: 6,
  },
  contentTitle: {
    fontSize: 24,
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "#F4F4F5",
    marginBottom: 4,
  },
  contentSub: {
    fontSize: 14,
    color: "#71717A",
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "380px 1fr",
    gap: 20,
    alignItems: "start",
  },
  formCard: {
    background: "#111111",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 14,
    padding: 20,
  },
  field: { marginBottom: 14 },
  label: {
    display: "block",
    fontSize: 11,
    fontWeight: 700,
    color: "#71717A",
    letterSpacing: "0.05em",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    background: "#0A0A0A",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8,
    padding: "9px 12px",
    color: "#E4E4E7",
    fontSize: 13,
    outline: "none",
    transition: "border 0.2s",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  textarea: {
    width: "100%",
    background: "#0A0A0A",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8,
    padding: "9px 12px",
    color: "#E4E4E7",
    fontSize: 13,
    outline: "none",
    resize: "vertical",
    minHeight: 72,
    boxSizing: "border-box",
    fontFamily: "inherit",
    lineHeight: 1.5,
    transition: "border 0.2s",
  },
  select: {
    width: "100%",
    background: "#0A0A0A",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8,
    padding: "9px 12px",
    color: "#E4E4E7",
    fontSize: 13,
    outline: "none",
    cursor: "pointer",
    fontFamily: "inherit",
  },
  btn: (color) => ({
    width: "100%",
    padding: "11px 24px",
    borderRadius: 9,
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 13,
    background: ACCENT,
    color: "#fff",
    letterSpacing: "0.01em",
    transition: "opacity 0.2s, transform 0.15s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 4,
    fontFamily: "inherit",
  }),
  workspace: {
    background: "#111111",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 14,
    overflow: "hidden",
  },
  workspaceBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    background: "#161616",
  },
  workspaceTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: "#A1A1AA",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  dot: (on) => ({
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: on ? "#22C55E" : "#3F3F46",
  }),
  actions: { display: "flex", gap: 6 },
  iconBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 7,
    padding: "5px 10px",
    color: "#A1A1AA",
    cursor: "pointer",
    fontSize: 11,
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: 5,
    transition: "all 0.15s",
    fontFamily: "inherit",
  },
  workspaceBody: {
    padding: 20,
    maxHeight: 560,
    overflowY: "auto",
    fontSize: 13,
    lineHeight: 1.8,
    color: "#D4D4D8",
    whiteSpace: "pre-wrap",
    fontFamily: "'ui-monospace','SFMono-Regular','Menlo',monospace",
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "64px 24px",
    gap: 10,
    textAlign: "center",
    color: "#3F3F46",
  },
  spinner: {
    width: 18,
    height: 18,
    border: "2px solid rgba(255,255,255,0.15)",
    borderTop: "2px solid #fff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  wordCount: {
    fontSize: 11,
    color: "#52525B",
    padding: "8px 16px",
    borderTop: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    justifyContent: "space-between",
  },
  statsRow: {
    display: "flex",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    background: "#111111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 10,
    padding: "12px 16px",
  },
  statNum: {
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: "-0.02em",
    color: "#F4F4F5",
  },
  statLabel: {
    fontSize: 11,
    color: "#52525B",
    marginTop: 2,
  },
};

// ─── Components ───────────────────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div style={S.field}>
      <label style={S.label}>{label}</label>
      {children}
    </div>
  );
}

function DynamicForm({ type, onGenerate, loading }) {
  const [vals, setVals] = useState({});
  const set = (k) => (e) => setVals((v) => ({ ...v, [k]: e.target.value }));

  const handleSubmit = () => {
    const prompt = PROMPTS[type.id](vals);
    onGenerate(prompt);
  };

  return (
    <div style={S.formCard}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#E4E4E7", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <span>{type.icon}</span> {type.label} Settings
      </div>
      {type.fields.map((f) => (
        <Field key={f.key} label={f.label}>
          {f.type === "input" && (
            <input style={S.input} placeholder={f.placeholder} value={vals[f.key] || ""} onChange={set(f.key)} />
          )}
          {f.type === "textarea" && (
            <textarea style={S.textarea} placeholder={f.placeholder} value={vals[f.key] || ""} onChange={set(f.key)} rows={3} />
          )}
          {f.type === "select" && (
            <select style={S.select} value={vals[f.key] || ""} onChange={set(f.key)}>
              <option value="">Select...</option>
              {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          )}
        </Field>
      ))}
      <button style={S.btn(type.color)} onClick={handleSubmit} disabled={loading}>
        {loading ? <div style={S.spinner} /> : <span>⚡</span>}
        {loading ? "Generating..." : `Generate ${type.label}`}
      </button>
    </div>
  );
}

function Workspace({ output, loading, copied, onCopy, onDownload }) {
  const words = output ? output.trim().split(/\s+/).length : 0;
  const chars = output ? output.length : 0;
  const readTime = Math.max(1, Math.ceil(words / 200));

  return (
    <div style={S.workspace}>
      <div style={S.workspaceBar}>
        <div style={S.workspaceTitle}>
          <div style={S.dot(!!output)} />
          AI Content Workspace
          {output && <span style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)", color: "#A78BFA", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700 }}>READY</span>}
        </div>
        {output && (
          <div style={S.actions}>
            <button style={S.iconBtn} onClick={onCopy}>{copied ? "✓ Copied" : "Copy"}</button>
            <button style={S.iconBtn} onClick={onDownload}>↓ Export</button>
          </div>
        )}
      </div>

      <div style={S.workspaceBody}>
        {loading ? (
          <div style={{ ...S.empty, color: "#52525B" }}>
            <div style={{ ...S.spinner, width: 24, height: 24 }} />
            <div style={{ marginTop: 12, fontFamily: "inherit", fontSize: 13 }}>AI is crafting your content…</div>
          </div>
        ) : output ? (
          <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word", fontFamily: "inherit" }}>{output}</pre>
        ) : (
          <div style={S.empty}>
            <span style={{ fontSize: 40 }}>✨</span>
            <div style={{ fontWeight: 700, fontSize: 14, color: "#3F3F46", marginTop: 4 }}>Your content appears here</div>
            <div style={{ fontSize: 12, maxWidth: 220, lineHeight: 1.5 }}>Configure the settings on the left and click Generate</div>
          </div>
        )}
      </div>

      {output && (
        <div style={S.wordCount}>
          <span>{words.toLocaleString()} words · {chars.toLocaleString()} chars</span>
          <span>~{readTime} min read</span>
        </div>
      )}
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState(CONTENT_TYPES[0]);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [totalGenerated, setTotalGenerated] = useState(0);

  const generate = async (prompt) => {
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = (data.content || []).map((b) => b.text || "").join("");
      setOutput(text);
      setTotalGenerated((n) => n + 1);
    } catch (e) {
      setOutput("⚠️ Generation failed. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active.id}-content.md`;
    a.click();
  };

  return (
    <div style={S.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input:focus, textarea:focus, select:focus { border-color: rgba(124,58,237,0.5) !important; box-shadow: 0 0 0 3px rgba(124,58,237,0.1); }
        button:hover:not(:disabled) { opacity: 0.85; }
        button:disabled { opacity: 0.5; cursor: not-allowed; }
        @keyframes spin { to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
        @media (max-width: 900px) {
          .layout { flex-direction: column !important; }
          .sidebar { width: 100% !important; display: flex; gap: 8px; overflow-x: auto; }
          .two-col { grid-template-columns: 1fr !important; }
          .stats-row { flex-wrap: wrap; }
        }
      `}</style>

      {/* Nav */}
      <nav style={S.nav}>
        <div style={S.navLeft}>
          <div style={S.logoDot}>✦</div>
          <span>Karmix <span style={{ color: "#52525B" }}>/ Content AI</span></span>
        </div>
        <span style={S.navPill}>PROMPT ENGINEERING</span>
      </nav>

      <div className="layout" style={S.layout}>
        {/* Sidebar */}
        <div className="sidebar" style={S.sidebar}>
          <div style={S.sidebarLabel}>CONTENT TYPES</div>
          {CONTENT_TYPES.map((t) => {
            const isActive = active.id === t.id;
            return (
              <div
                key={t.id}
                style={S.sideCard(isActive, t.color)}
                onClick={() => { setActive(t); setOutput(""); }}
              >
                <div style={S.sideIcon(isActive, t.color)}>{t.icon}</div>
                <div style={S.sideText(isActive)}>
                  <div style={S.sideTitle(isActive, t.color)}>{t.label}</div>
                  <div style={S.sideDesc}>{t.description}</div>
                </div>
              </div>
            );
          })}

          <div style={{ marginTop: 24, padding: "16px", background: "#111111", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#52525B", letterSpacing: "0.05em", marginBottom: 10 }}>SESSION STATS</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#F4F4F5", letterSpacing: "-0.02em" }}>{totalGenerated}</div>
            <div style={{ fontSize: 11, color: "#52525B", marginTop: 2 }}>pieces generated</div>
            <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "12px 0" }} />
            <div style={{ fontSize: 11, color: "#52525B" }}>4 content types · Prompt v3.0</div>
          </div>
        </div>

        {/* Content */}
        <div className="content" style={S.content}>
          {/* Header */}
          <div style={S.contentHeader}>
            <div style={S.contentEyebrow}>✦ {active.label.toUpperCase()}</div>
            <h1 style={S.contentTitle}>{active.description}</h1>
            <p style={S.contentSub}>Production-quality content, generated with optimized AI prompts</p>
          </div>

          {/* Form + Workspace */}
          <div className="two-col" style={S.twoCol}>
            <DynamicForm type={active} onGenerate={generate} loading={loading} />
            <Workspace
              output={output}
              loading={loading}
              copied={copied}
              onCopy={handleCopy}
              onDownload={handleDownload}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
