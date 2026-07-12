# ✦ AI Content Generation Assistant
### Karmix Tech · Prompt Engineering Internship · Project 2

> A multi-mode AI content platform for generating blogs, emails, marketing copy, and social media content — powered by structured prompt engineering and a professional workspace UI.

---

## 🖼️ Screenshots

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/f902f8ea-7d04-4408-8e20-2aad69ade6ce" />
<img width="1920" height="1029" alt="image" src="https://github.com/user-attachments/assets/51b4cafe-c9d4-4a7a-9182-f6f6bbea2029" />
file:///C:/Users/DELL/Downloads/mock_generation_test_1783838969634.webp

---

## 🚀 Features

| Feature | Detail |
|---|---|
| **4 Content Modes** | Blog, Email, Marketing Copy, Social Media |
| **Mode-specific Forms** | Each content type has contextually relevant fields |
| **Optimized Prompts per Mode** | Production-grade prompt per content type |
| **Live Word Count** | Words, characters, and estimated read time |
| **Copy & Export** | One-click clipboard copy + `.md` download |
| **Session Stats** | Tracks pieces generated in current session |
| **Responsive Sidebar Nav** | Desktop sidebar, horizontal scroll on mobile |
| **Premium Dark UI** | Notion/Linear/Vercel-level design quality |

---

## 🧠 Prompt Engineering Approach

### Philosophy: One Prompt, One Expert

Each content type uses a **distinct expert persona** matched to that domain. This is deliberate — a "content writer" produces mediocre output across all types; a "viral content creator who grew 100K followers" produces platform-native social posts.

---

### Blog Post Prompt — Evolution

**v1 (naive):**
```
Write a blog post about {topic}.
```

**v2 (structured):**
```
Write a blog post about {topic} for {audience}.
Use a {tone} tone.
Length: {length} words.
```

**v3 (constrained):**
```
Write an SEO blog post about {topic}.
Target audience: {audience}
Tone: {tone}
Include: introduction, 3 sections with subheadings, conclusion.
Format in markdown.
```

**v4 — Production (current):**
```
You are a senior content strategist at a top-tier digital agency.
Write a long-form blog post that ranks on Google and genuinely helps readers.

BRIEF:
- Topic: {topic}
- Target Audience: {audience}
- Tone: {tone}
- Target Length: {length} words
- SEO Keywords to include naturally: {keywords}

REQUIREMENTS:
1. Hook opening — start with a surprising stat, bold claim, or vivid scenario.
   NOT "In today's world…"
2. Use H2/H3 subheadings that could themselves appear in search results
3. Include at least 3 actionable takeaways per major section
4. End with a specific, value-driven CTA (not "Let us know your thoughts!")
5. Embed keywords naturally — never force them
6. Use conversational but authoritative voice
7. Include transition sentences between sections for flow
8. Format: markdown with ## / ### headings, **bold** for key terms

Write ONLY the blog post. Start immediately with the headline.
```

**Why v4 wins:**
- ✅ Anti-pattern blocking: `NOT "In today's world…"` eliminates the #1 AI cliché opening
- ✅ SEO awareness baked in: subheadings are themselves search-worthy
- ✅ Structure mandate: STAR for content (hook → value → CTA)
- ✅ Quality floor: "3 actionable takeaways per section" prevents fluff
- ✅ Keyword constraint: "naturally — never force them" avoids keyword stuffing

---

### Email Prompt — Evolution

**v1:**
```
Write an email about {goal} from {sender} to {recipient}.
```

**v4 — Production:**
```
You are a B2B copywriter who's written emails that generated millions in pipeline.

EMAIL BRIEF:
- Email Type: {type}
- Goal: {goal}
- Sender: {sender}
- Recipient: {recipient}
- Context: {context}
- Tone: {tone}

REQUIREMENTS:
1. Subject line: under 50 chars, no clickbait, creates genuine curiosity
2. Preview text: 85–100 chars that complements (not repeats) the subject
3. Opening: reference something specific about the recipient
4. Body: 2–3 sentence paragraphs, one idea per email
5. CTA: one clear action — "Book 15 minutes" not "Feel free to reach out"
6. P.S. line for cold outreach emails
7. NEVER: "I hope this email finds you well", "Best regards"
```

**Prompt innovations:**
- ✅ Preview text requirement (most AI email prompts miss this)
- ✅ Specific word-count per paragraph to enforce scannability
- ✅ Explicit banned phrases list removes the most common AI email clichés
- ✅ P.S. line conditional (only cold outreach) shows workflow intelligence

---

### Marketing Copy Prompt — Evolution

**v4 — Production:**
```
You are a growth marketer who has scaled multiple DTC brands to 8 figures.

DELIVERABLES — write all three:
1. HEADLINE: under 10 words, lead with outcome not feature
2. SUBHEADLINE: handle the most common objection
3. BODY COPY: 80–120 words, PAS framework (Problem→Agitate→Solution)
4. SOCIAL PROOF HOOK: realistic testimonial-style quote
5. CTA: 3 button text variations

NEVER USE: "game-changer", "revolutionary", "unlock", "journey", "best-in-class"
```

**Prompt innovations:**
- ✅ PAS framework enforced (proven copywriting structure)
- ✅ Multiple deliverables in one prompt (headline + sub + body + CTA variants)
- ✅ "Specificity > vagueness" rule prevents hollow marketing speak
- ✅ Banned words list calibrated to AI-generated marketing clichés

---

### Social Media Prompt — Evolution

**v4 — Production:**
```
You are a viral content creator who has grown multiple accounts to 100K+ followers.

REQUIREMENTS FOR EACH POST:
1. First line is a SCROLL-STOPPER
2. Use platform's native language (Twitter: punchy; LinkedIn: insight-led;
   Instagram: emotional; TikTok: chaotic/raw)
3. Include hook type label: [CURIOSITY GAP] [CONTROVERSY] [RELATABILITY] [DATA/STAT] [STORY]
4. Each variation must have a DISTINCT angle — not just rewording
```

**Prompt innovations:**
- ✅ Platform-specific native language rules (Twitter ≠ LinkedIn ≠ TikTok)
- ✅ Hook taxonomy (CURIOSITY GAP, CONTROVERSY, etc.) forces variety
- ✅ "Distinct angle" requirement prevents lazy rewording
- ✅ Scroll-stopper emphasis on line 1 (the only line most users read)

---

## 🔄 AI Workflow Design

```
User selects Content Type
        │
        ▼
Mode-Specific Form renders (dynamic field config array)
        │
        ▼
User fills fields → onChange updates local state
        │
        ▼
"Generate" clicked → PROMPTS[type.id](vals) called
        │
        ▼
Prompt string constructed with injected values
        │
        ▼
fetch() → Anthropic API (claude-sonnet-4-6)
        │
        ├── Loading: spinner + "AI is crafting..." message
        │
        ▼
Response parsed: data.content[].text joined
        │
        ▼
Output rendered in Workspace
        │
        ▼
Word count, char count, read time computed
        │
        ▼
Copy / Export available
```

### Workflow Design Decisions

| Decision | Rationale |
|---|---|
| Dynamic field config array | Adding a new content type = adding one config object. No new components. |
| Prompt functions (not strings) | Allows complex conditional logic per content type (e.g., P.S. only for cold email) |
| Workspace separate from form | Mirrors professional AI tool UX (ChatGPT, Claude, Notion AI split-pane) |
| Word count + read time | Gives writers immediate quality signal without leaving the app |
| Session stats in sidebar | Lightweight gamification, shows tool is being actively used |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 (hooks, functional components) |
| **AI Model** | Claude Sonnet 4.6 via Anthropic API |
| **Styling** | Design-system inline tokens (no CSS framework dependency) |
| **Typography** | Inter (Google Fonts) |
| **Export** | Browser Blob API |
| **Clipboard** | Navigator Clipboard API |

---

## ⚙️ Installation & Usage

### Prerequisites
- Node.js 18+
- Anthropic API access

### Running as Claude Artifact
Open the `.jsx` file as a Claude Artifact — the Anthropic API is pre-wired.

### Local Development
```bash
git clone https://github.com/YOUR_USERNAME/karmix-content-ai
cd karmix-content-ai
npm install
npm run dev
```

---

## 📋 Usage Guide

1. **Select content type** from the left sidebar (Blog, Email, Marketing, Social)
2. **Fill the contextual form** — fields change based on content type
3. **Click Generate** — content appears in the right workspace in ~5s
4. **Review metrics** — word count and read time shown at workspace footer
5. **Copy or Export** — action buttons in workspace header

---

## 🧪 Prompt Testing Documentation

### Blog — Test Case

**Input:**
```
Topic: Why most startups fail in year 2 (not year 1)
Audience: First-time founders and aspiring entrepreneurs
Tone: Provocative & Bold
Length: 1200–1800 words
Keywords: startup failure, product-market fit, runway
```

**Output Quality Checklist:**
- [x] Hook does NOT start with "In today's world"
- [x] Subheadings are search-query shaped ("Why Year 2 Kills More Startups Than Year 1")
- [x] Keywords appear naturally in body, not crammed
- [x] CTA is specific (e.g., "Download the Founder Survival Checklist")
- [x] Transition sentences between all major sections

---

### Email — Test Case

**Input:**
```
Type: Re-engagement
Goal: Get inactive users back into the app
Sender: Maya, Head of Product at Karmix
Recipient: Users who signed up 30 days ago but never activated
Tone: Warm & Personal
```

**Output Quality Checklist:**
- [x] Subject under 50 chars
- [x] Preview text doesn't repeat subject line
- [x] No "I hope this email finds you well"
- [x] CTA is a single, specific action
- [x] Paragraphs are 2–3 sentences max

---

### Social Media — Test Case

**Input:**
```
Platform: LinkedIn
Topic: I turned down a $180K offer to work on my startup
Goal: Build Thought Leadership
Tone: Raw & Authentic
Variations: 5
```

**Output Quality Checklist:**
- [x] Each post has a distinct hook type (labeled)
- [x] Opening lines are scroll-stoppers
- [x] LinkedIn native voice (insight-led, ends with question)
- [x] No two posts use the same angle
- [x] Post lengths appropriate for LinkedIn (150–300 words)

---

### Edge Cases

| Scenario | Result |
|---|---|
| Switching content type mid-session | Output clears, form resets — no stale state |
| Generating with minimal fields | AI fills gaps intelligently from context |
| Very long context input | Prompt handles gracefully within token limits |
| Rapid successive generations | Each generation independent, no race condition |

---

## 🔭 Future Improvements

- [ ] **Streaming output** — text appears word-by-word like ChatGPT
- [ ] **Tone meter** — visual slider for formality / energy level
- [ ] **Content calendar** — schedule social posts across platforms
- [ ] **Brand voice profiles** — save company tone guides, apply to every generation
- [ ] **A/B variants** — generate 2 versions of same content, compare side by side
- [ ] **Analytics dashboard** — track which content types + tones perform best
- [ ] **Team workspace** — shared generations, comments, approval workflow
- [ ] **Notion / Google Docs export** — push content directly to writing tools

---

## 📁 Project Structure

```
karmix-content-ai/
├── src/
│   ├── App.jsx                 # Main application
│   ├── config/
│   │   └── contentTypes.js     # Field config for all 4 content types
│   ├── prompts/
│   │   ├── blogPrompt.js
│   │   ├── emailPrompt.js
│   │   ├── marketingPrompt.js
│   │   └── socialPrompt.js
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── DynamicForm.jsx
│   │   ├── Workspace.jsx
│   │   └── Field.jsx
│   └── styles/
│       └── tokens.js
├── docs/
│   ├── prompt-evolution.md
│   └── test-cases.md
├── README.md
└── package.json
```

---

## 👤 Author

Built for the **Karmix Tech Prompt Engineering Internship**

- Demonstrates: Multi-mode Prompt Engineering · AI Workflow Architecture · Product Design · Technical Documentation
- Stack: React · Anthropic Claude API · Premium Dark Design System

---

*"This candidate understands AI products, prompt engineering, UX, workflows, documentation, and presentation."*
