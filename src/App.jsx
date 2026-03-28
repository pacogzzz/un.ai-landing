import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0A0A0F",
  bgCard: "#12121A",
  bgSubtle: "#16161F",
  purple: "#8B5CF6",
  purpleLight: "#A78BFA",
  purpleDark: "#6D28D9",
  purpleGlow: "rgba(139, 92, 246, 0.15)",
  orange: "#F97316",
  orangeLight: "#FB923C",
  orangeGlow: "rgba(249, 115, 22, 0.12)",
  text: "#F1F0F5",
  textMuted: "#A09CB2",
  textDim: "#6B6880",
  border: "#1E1E2A",
  borderHover: "#2D2D3D",
};

const Section = ({ children, style }) => (
  <section style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto", ...style }}>
    {children}
  </section>
);

const Badge = ({ children }) => (
  <span style={{
    display: "inline-block",
    padding: "6px 16px",
    borderRadius: 100,
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: COLORS.orange,
    border: `1px solid ${COLORS.orange}33`,
    background: COLORS.orangeGlow,
  }}>
    {children}
  </span>
);

const ProblemCard = ({ number, title, description, delay }) => (
  <div style={{
    background: COLORS.bgCard,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 16,
    padding: "32px 28px",
    flex: 1,
    minWidth: 250,
    animation: `fadeUp 0.7s ease ${delay}s both`,
    transition: "border-color 0.3s, transform 0.3s",
    cursor: "default",
  }}
  onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.purple + "66"; e.currentTarget.style.transform = "translateY(-4px)"; }}
  onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateY(0)"; }}
  >
    <div style={{
      width: 40, height: 40, borderRadius: 10,
      background: `linear-gradient(135deg, ${COLORS.purple}22, ${COLORS.orange}22)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 16, fontWeight: 800, color: COLORS.purple,
      marginBottom: 16, fontFamily: "'Outfit', sans-serif",
    }}>
      {number}
    </div>
    <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.text, margin: "0 0 10px 0", fontFamily: "'Outfit', sans-serif", lineHeight: 1.3 }}>
      {title}
    </h3>
    <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, margin: 0 }}>
      {description}
    </p>
  </div>
);

const PillarCard = ({ icon, title, description, tags }) => (
  <div style={{
    background: COLORS.bgCard,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 16,
    padding: "36px 28px",
    flex: 1,
    minWidth: 280,
    position: "relative",
    overflow: "hidden",
    transition: "border-color 0.3s, transform 0.3s",
    cursor: "default",
  }}
  onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.orange + "66"; e.currentTarget.style.transform = "translateY(-4px)"; }}
  onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateY(0)"; }}
  >
    <div style={{
      position: "absolute", top: -40, right: -40, width: 120, height: 120,
      borderRadius: "50%",
      background: `radial-gradient(circle, ${COLORS.purple}08, transparent)`,
    }} />
    <div style={{ fontSize: 32, marginBottom: 16 }}>{icon}</div>
    <h3 style={{ fontSize: 20, fontWeight: 700, color: COLORS.text, margin: "0 0 12px 0", fontFamily: "'Outfit', sans-serif" }}>
      {title}
    </h3>
    <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, margin: "0 0 20px 0" }}>
      {description}
    </p>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {tags.map((tag, i) => (
        <span key={i} style={{
          padding: "4px 12px", borderRadius: 6, fontSize: 11, fontWeight: 600,
          color: COLORS.purpleLight, background: COLORS.purpleGlow,
          border: `1px solid ${COLORS.purple}22`,
        }}>
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const StatCard = ({ value, label }) => (
  <div style={{ textAlign: "center", flex: 1, minWidth: 140 }}>
    <div style={{
      fontSize: 42, fontWeight: 800, fontFamily: "'Outfit', sans-serif",
      background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.orange})`,
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
      lineHeight: 1,
    }}>
      {value}
    </div>
    <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 8, lineHeight: 1.4 }}>{label}</div>
  </div>
);

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{
      background: COLORS.bg,
      color: COLORS.text,
      fontFamily: "'Onest', -apple-system, sans-serif",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Onest:wght@300;400;500;600;700&display=swap');
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        * { box-sizing: border-box; }
        ::selection { background: ${COLORS.purple}44; color: white; }
        
        input::placeholder { color: ${COLORS.textDim}; }
      `}</style>

      {/* ═══ AMBIENT BACKGROUND ═══ */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", top: -200, left: "20%", width: 600, height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.purple}06, transparent 70%)`,
          animation: "float 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: -100, right: "10%", width: 500, height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.orange}04, transparent 70%)`,
          animation: "float 10s ease-in-out infinite 2s",
        }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ═══ NAV ═══ */}
        <nav style={{
          padding: "20px 24px",
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          animation: "fadeIn 0.6s ease",
        }}>
          <div style={{
            fontSize: 24, fontWeight: 800, fontFamily: "'Outfit', sans-serif",
            letterSpacing: "-0.04em",
          }}>
            <span style={{ color: COLORS.text }}>un</span>
            <span style={{ color: COLORS.purple }}>.</span>
            <span style={{ color: COLORS.text }}>ai</span>
          </div>
          <a href="#waitlist" style={{
            padding: "10px 24px", borderRadius: 8,
            background: "transparent",
            border: `1px solid ${COLORS.border}`,
            color: COLORS.textMuted, fontSize: 14, fontWeight: 500,
            textDecoration: "none",
            transition: "all 0.3s",
            cursor: "pointer",
          }}
          onMouseEnter={e => { e.target.style.borderColor = COLORS.purple; e.target.style.color = COLORS.text; }}
          onMouseLeave={e => { e.target.style.borderColor = COLORS.border; e.target.style.color = COLORS.textMuted; }}
          >
            Get Early Access
          </a>
        </nav>

        {/* ═══ HERO ═══ */}
        <Section style={{ paddingTop: 80, paddingBottom: 60, textAlign: "center" }}>
          <div style={{ animation: "fadeUp 0.6s ease 0.1s both" }}>
            <Badge>The AI Governance Platform for Mid-Market Companies</Badge>
          </div>
          
          <h1 style={{
            fontSize: "clamp(36px, 6vw, 68px)",
            fontWeight: 800,
            fontFamily: "'Outfit', sans-serif",
            lineHeight: 1.08,
            letterSpacing: "-0.04em",
            margin: "32px auto 0",
            maxWidth: 850,
            animation: "fadeUp 0.7s ease 0.2s both",
          }}>
            Your company uses AI.
            <br />
            <span style={{
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.orangeLight})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Nobody governs it.
            </span>
          </h1>

          <p style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: COLORS.textMuted,
            lineHeight: 1.7,
            maxWidth: 620,
            margin: "28px auto 0",
            animation: "fadeUp 0.7s ease 0.35s both",
          }}>
            Every department uses different AI tools. No visibility into costs.
            No control over what data leaves your company. No idea which model
            actually works best. We fix that.
          </p>

          <div style={{
            display: "flex", gap: 14, justifyContent: "center", marginTop: 40,
            flexWrap: "wrap",
            animation: "fadeUp 0.7s ease 0.5s both",
          }}>
            <a href="#waitlist" style={{
              padding: "14px 32px", borderRadius: 10,
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
              color: "white", fontSize: 15, fontWeight: 600,
              textDecoration: "none", cursor: "pointer",
              boxShadow: `0 4px 20px ${COLORS.purple}33`,
              transition: "transform 0.2s, box-shadow 0.3s",
            }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 6px 30px ${COLORS.purple}55`; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = `0 4px 20px ${COLORS.purple}33`; }}
            >
              Join the Waitlist
            </a>
            <a href="#book" style={{
              padding: "14px 32px", borderRadius: 10,
              background: "transparent",
              border: `1px solid ${COLORS.border}`,
              color: COLORS.text, fontSize: 15, fontWeight: 500,
              textDecoration: "none", cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={e => { e.target.style.borderColor = COLORS.orange; e.target.style.color = COLORS.orange; }}
            onMouseLeave={e => { e.target.style.borderColor = COLORS.border; e.target.style.color = COLORS.text; }}
            >
              Book a Call
            </a>
          </div>
        </Section>

        {/* ═══ PROBLEM ═══ */}
        <Section style={{ paddingTop: 40 }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.orange, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 12px 0" }}>
              The Problem
            </p>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800,
              fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em",
              margin: 0, lineHeight: 1.15,
            }}>
              AI tool chaos is costing<br />your company real money
            </h2>
          </div>

          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <ProblemCard
              number="01"
              title="Fragmented tools across departments"
              description="Marketing uses ChatGPT. Legal uses Claude. Operations uses Gemini. Nobody knows who uses what, and every team pays separately for overlapping capabilities."
              delay={0.1}
            />
            <ProblemCard
              number="02"
              title="Zero governance or visibility"
              description="No control over which AI tools each department can access. No visibility into costs. No audit trail. Sensitive company data flows to external models with no oversight."
              delay={0.2}
            />
            <ProblemCard
              number="03"
              title="Employees don't know which AI is best"
              description="Which model is best for drafting contracts? For analyzing data? For writing client emails? Nobody knows — so everyone defaults to whatever they signed up for first."
              delay={0.3}
            />
            <ProblemCard
              number="04"
              title="74% of companies fail at AI adoption"
              description="Most AI spending goes to waste. Mid-market firms are half as likely as enterprises to get real value from AI. The tools exist — the governance and intelligence layer doesn't."
              delay={0.4}
            />
          </div>
        </Section>

        {/* ═══ VIDEO PLACEHOLDER ═══ */}
        <Section style={{ paddingTop: 40, paddingBottom: 40 }}>
          <div style={{
            borderRadius: 20,
            border: `1px solid ${COLORS.border}`,
            background: COLORS.bgCard,
            aspectRatio: "16/9",
            maxWidth: 800,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
          }}>
            {/* Subtle grid pattern */}
            <div style={{
              position: "absolute", inset: 0, opacity: 0.03,
              backgroundImage: `linear-gradient(${COLORS.purple} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.purple} 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }} />
            {/* Play button */}
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 4px 30px ${COLORS.purple}44`,
              marginBottom: 20,
              animation: "pulse 3s ease-in-out infinite",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M8 5.14v13.72c0 .85.93 1.37 1.65.92l10.47-6.86a1.1 1.1 0 000-1.84L9.65 4.22C8.93 3.77 8 4.29 8 5.14z" fill="white"/>
              </svg>
            </div>
            <p style={{ fontSize: 15, color: COLORS.textMuted, margin: 0, fontWeight: 500 }}>
              Product demo coming soon
            </p>
            <p style={{ fontSize: 12, color: COLORS.textDim, margin: "6px 0 0 0" }}>
              See how un.ai governs AI across your entire company
            </p>
          </div>
        </Section>

        {/* ═══ SOLUTION — THREE PILLARS ═══ */}
        <Section>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.orange, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 12px 0" }}>
              The Solution
            </p>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800,
              fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em",
              margin: "0 auto", lineHeight: 1.15, maxWidth: 700,
            }}>
              One platform. Every AI model.
              <br />
              <span style={{ color: COLORS.purpleLight }}>Total company control.</span>
            </h2>
          </div>

          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <PillarCard
              icon="⚡"
              title="Intelligent Model Routing"
              description="The system automatically selects the best AI model for each task — based on live performance data from across the internet. Your employees never have to choose or understand which AI to use."
              tags={["Auto-selection", "Cost-optimized", "Live intelligence"]}
            />
            <PillarCard
              icon="🛡️"
              title="Departmental Governance"
              description="Admin sets company policy. Managers control their department's AI tools. Employees just use the platform. No IT team required. No CISO needed. Built for 50-person companies, not Fortune 500."
              tags={["Admin → Manager → Employee", "No-code config", "Dept isolation"]}
            />
            <PillarCard
              icon="🧠"
              title="Persistent Cross-Model Memory"
              description="Your company's context — conversations, documents, policies — travels across every AI model. Switch from Claude to GPT and your history follows. No knowledge lost, ever."
              tags={["Cross-model context", "Dept knowledge bases", "RAG-powered"]}
            />
          </div>
        </Section>

        {/* ═══ STATS ═══ */}
        <Section style={{ paddingTop: 40, paddingBottom: 40 }}>
          <div style={{
            background: COLORS.bgCard,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 20,
            padding: "48px 32px",
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            justifyContent: "center",
          }}>
            <StatCard value="74%" label="of companies fail to get value from AI" />
            <StatCard value="446%" label="year-over-year growth in AI SaaS spending" />
            <StatCard value="48%" label="of AI projects never make it to production" />
            <StatCard value="0" label="platforms combine routing + governance + memory for mid-market" />
          </div>
        </Section>

        {/* ═══ HOW IT WORKS ═══ */}
        <Section>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.orange, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 12px 0" }}>
              How It Works
            </p>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800,
              fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em",
              margin: 0, lineHeight: 1.15,
            }}>
              From AI chaos to AI clarity
            </h2>
          </div>

          {[
            { step: "01", title: "Connect your company", desc: "Upload your documents, policies, and business context per department. The platform organizes them into isolated, secure knowledge bases." },
            { step: "02", title: "Set governance rules", desc: "Admins define company-wide AI policies. Managers configure which tools each department can access. No code. No IT ticket. Five minutes." },
            { step: "03", title: "Your team starts using AI", desc: "Employees open the platform and type their question. The system handles everything — model selection, context injection, cost optimization, compliance — invisibly." },
            { step: "04", title: "See everything", desc: "Real-time dashboards show spend per department, usage per employee, adoption rates, and model performance. Know exactly where your AI budget goes." },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex", gap: 28, alignItems: "flex-start",
              padding: "28px 0",
              borderBottom: i < 3 ? `1px solid ${COLORS.border}` : "none",
            }}>
              <div style={{
                fontSize: 32, fontWeight: 800, fontFamily: "'Outfit', sans-serif",
                color: COLORS.purple + "33",
                minWidth: 60,
              }}>
                {item.step}
              </div>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: COLORS.text, margin: "0 0 8px 0", fontFamily: "'Outfit', sans-serif" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 15, color: COLORS.textMuted, lineHeight: 1.7, margin: 0, maxWidth: 600 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </Section>

        {/* ═══ WHO IT'S FOR ═══ */}
        <Section style={{ paddingTop: 40 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.orange, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 12px 0" }}>
              Built For
            </p>
            <h2 style={{
              fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 800,
              fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em",
              margin: 0, lineHeight: 1.2,
            }}>
              Non-technical companies with 10–200 employees<br />
              <span style={{ color: COLORS.textMuted, fontSize: "0.75em" }}>
                who want AI to work — without becoming an AI company
              </span>
            </h2>
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            {["Accounting & CPA Firms", "Marketing Agencies", "Insurance Agencies", "Professional Services"].map((industry, i) => (
              <div key={i} style={{
                padding: "14px 28px",
                borderRadius: 12,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.bgCard,
                fontSize: 14, fontWeight: 600, color: COLORS.textMuted,
                transition: "all 0.3s",
                cursor: "default",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.purple + "55"; e.currentTarget.style.color = COLORS.text; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.color = COLORS.textMuted; }}
              >
                {industry}
              </div>
            ))}
          </div>
        </Section>

        {/* ═══ WAITLIST + BOOK CALL ═══ */}
        <Section id="waitlist" style={{ paddingBottom: 60 }}>
          <div style={{
            background: `linear-gradient(135deg, ${COLORS.purple}11, ${COLORS.orange}08)`,
            border: `1px solid ${COLORS.purple}22`,
            borderRadius: 24,
            padding: "64px 40px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: -80, right: -80, width: 200, height: 200,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${COLORS.orange}08, transparent)`,
            }} />

            <h2 style={{
              fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800,
              fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em",
              margin: "0 0 12px 0", lineHeight: 1.15,
            }}>
              Stop managing AI chaos.<br />
              <span style={{
                background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.orange})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                Start governing it.
              </span>
            </h2>

            <p style={{ fontSize: 16, color: COLORS.textMuted, margin: "0 auto 36px", maxWidth: 500, lineHeight: 1.6 }}>
              Join the waitlist for early access, or book a call to tell us about the AI challenges at your company.
            </p>

            {/* Email form */}
            {!submitted ? (
              <div style={{
                display: "flex", gap: 10, maxWidth: 460, margin: "0 auto 20px",
                flexWrap: "wrap", justifyContent: "center",
              }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{
                    flex: 1, minWidth: 240, padding: "14px 18px",
                    borderRadius: 10,
                    border: `1px solid ${COLORS.border}`,
                    background: COLORS.bg,
                    color: COLORS.text,
                    fontSize: 15,
                    outline: "none",
                    transition: "border-color 0.3s",
                  }}
                  onFocus={e => e.target.style.borderColor = COLORS.purple}
                  onBlur={e => e.target.style.borderColor = COLORS.border}
                />
                <button
                  onClick={() => { if (email) setSubmitted(true); }}
                  style={{
                    padding: "14px 28px", borderRadius: 10,
                    background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
                    color: "white", fontSize: 15, fontWeight: 600,
                    border: "none", cursor: "pointer",
                    boxShadow: `0 4px 20px ${COLORS.purple}33`,
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
                  onMouseLeave={e => e.target.style.transform = "translateY(0)"}
                >
                  Join Waitlist
                </button>
              </div>
            ) : (
              <div style={{
                padding: "16px 24px", borderRadius: 12,
                background: COLORS.purpleGlow,
                border: `1px solid ${COLORS.purple}33`,
                maxWidth: 460, margin: "0 auto 20px",
                fontSize: 15, color: COLORS.purpleLight, fontWeight: 500,
              }}>
                You're on the list. We'll be in touch soon.
              </div>
            )}

            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: 12, marginTop: 8,
            }}>
              <div style={{ height: 1, width: 40, background: COLORS.border }} />
              <span style={{ fontSize: 12, color: COLORS.textDim }}>or</span>
              <div style={{ height: 1, width: 40, background: COLORS.border }} />
            </div>

            <a id="book" href="mailto:hello@un.ai?subject=I want to learn more about un.ai" style={{
              display: "inline-block", marginTop: 16,
              padding: "14px 32px", borderRadius: 10,
              border: `1px solid ${COLORS.orange}44`,
              color: COLORS.orange,
              fontSize: 15, fontWeight: 600,
              textDecoration: "none",
              transition: "all 0.3s",
            }}
            onMouseEnter={e => { e.target.style.background = COLORS.orangeGlow; e.target.style.borderColor = COLORS.orange; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = COLORS.orange + "44"; }}
            >
              Book a Call Instead
            </a>
          </div>
        </Section>

        {/* ═══ FOOTER ═══ */}
        <footer style={{
          padding: "40px 24px",
          borderTop: `1px solid ${COLORS.border}`,
          textAlign: "center",
        }}>
          <div style={{
            fontSize: 20, fontWeight: 800, fontFamily: "'Outfit', sans-serif",
            letterSpacing: "-0.04em", marginBottom: 12,
          }}>
            <span style={{ color: COLORS.text }}>un</span>
            <span style={{ color: COLORS.purple }}>.</span>
            <span style={{ color: COLORS.text }}>ai</span>
          </div>
          <p style={{ fontSize: 13, color: COLORS.textDim, margin: 0 }}>
            The AI governance platform for mid-market companies.
          </p>
          <p style={{ fontSize: 11, color: COLORS.textDim, margin: "8px 0 0 0" }}>
            &copy; {new Date().getFullYear()} un.ai. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
