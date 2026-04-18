import { useState, useEffect, useRef } from "react";

const PRESETS = [
  { id: "rich", label: "Rich", icon: "💎", desc: "Old money energy" },
  { id: "ceo", label: "CEO", icon: "🏢", desc: "Corner office power" },
  { id: "fashion", label: "Fashion Villain", icon: "🕶️", desc: "Runway menace" },
  { id: "trustfund", label: "Trust Fund", icon: "🏛️", desc: "Inherited chaos" },
  { id: "startup", label: "Startup Bro", icon: "🚀", desc: "Series B energy" },
  { id: "billionaire", label: "Billionaire", icon: "🌍", desc: "International flex" },
  { id: "montage", label: "Success Montage", icon: "📈", desc: "Grindset cinema" },
  { id: "mainchar", label: "Main Character", icon: "✨", desc: "Plot armor on" },
  { id: "travel", label: "Travel Flex", icon: "✈️", desc: "First class only" },
  { id: "redcarpet", label: "Red Carpet", icon: "🎬", desc: "Paparazzi bait" },
];

const EXAMPLE_PROMPTS = [
  "Make me look like I just closed a $50M deal on a yacht",
  "Create a billionaire morning routine in a marble penthouse",
  "Edit me into a Vogue cover shoot in Milan",
  "Generate a cinematic arrival at a private jet terminal",
  "Make a dramatic CEO montage with city skyline backdrop",
  "Put me in a luxury car commercial, moody lighting",
];

const GALLERY_ITEMS = [
  { cat: "wealth", title: "Penthouse Overlord", gradient: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)" },
  { cat: "editorial", title: "Vogue Villain", gradient: "linear-gradient(135deg,#2d1b69,#11998e)" },
  { cat: "flex", title: "Jet Setter", gradient: "linear-gradient(135deg,#0c0c0c,#434343)" },
  { cat: "cinematic", title: "Dynasty Energy", gradient: "linear-gradient(135deg,#3a1c71,#d76d77,#ffaf7b)" },
  { cat: "status", title: "Old Money Library", gradient: "linear-gradient(135deg,#1e3c72,#2a5298)" },
  { cat: "wealth", title: "Monaco Morning", gradient: "linear-gradient(135deg,#141e30,#243b55)" },
  { cat: "editorial", title: "Campaign Cover", gradient: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)" },
  { cat: "flex", title: "First Class Only", gradient: "linear-gradient(135deg,#232526,#414345)" },
];

const PRICING = [
  { name: "Free", price: "$0", period: "/forever", features: ["5 generations/day", "Watermarked output", "720p resolution", "Basic presets"], cta: "Start Larping", highlight: false },
  { name: "Creator", price: "$12", period: "/month", features: ["100 generations/day", "No watermark", "1080p + 4K", "All presets", "Video clips (10s)", "Priority queue"], cta: "Go Creator", highlight: true },
  { name: "Studio", price: "$39", period: "/month", features: ["Unlimited generations", "4K + cinematic", "30s video clips", "Batch rendering", "API access", "Custom presets"], cta: "Go Studio", highlight: false },
  { name: "Enterprise", price: "Custom", period: "", features: ["Team workspace", "Dedicated GPU", "White-label option", "SLA support", "Custom moderation", "Volume pricing"], cta: "Contact Sales", highlight: false },
];

const FAQ = [
  { q: "Is this for actual fraud?", a: "No. larp.ai is a creative tool for content creation, skits, storytelling, and satire. We watermark outputs, prohibit impersonation, and never generate fake documents. Think of it as Photoshop for status culture memes." },
  { q: "Can I use this for social media?", a: "Absolutely. That's the whole point. Create aspirational edits, cinematic flexes, and over-the-top content for TikTok, Instagram, YouTube, and beyond. Just don't pretend it's real — everyone should be in on the joke." },
  { q: "What AI models power this?", a: "We use a combination of state-of-the-art image and video generation models, fine-tuned for luxury aesthetics, cinematic lighting, and aspirational environments. The exact stack evolves as we ship improvements." },
  { q: "Do you store my face data?", a: "Uploaded images are processed for generation only and deleted within 24 hours unless you save them to your gallery. We never sell or share biometric data. Period." },
  { q: "Can I generate NSFW content?", a: "No. All generations pass through our moderation layer. Content that violates our safety policy is blocked before rendering." },
];

function cn(...classes) { return classes.filter(Boolean).join(" "); }

function GlowOrb({ color, size, top, left, delay }) {
  return (
    <div style={{
      position: "absolute", top, left, width: size, height: size,
      background: color, borderRadius: "50%", filter: "blur(120px)",
      opacity: 0.15, animation: `pulse ${6 + delay}s ease-in-out infinite alternate`,
      animationDelay: `${delay}s`, pointerEvents: "none"
    }} />
  );
}

function Navbar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(8,8,12,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px) saturate(1.4)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      transition: "all 0.4s ease"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setPage("home")}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: "linear-gradient(135deg,#a78bfa,#6d28d9)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif"
        }}>L</div>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, color: "#fff", letterSpacing: "-0.02em" }}>
          larp<span style={{ color: "#a78bfa" }}>.ai</span>
        </span>
      </div>
      <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {[["home","Home"],["dashboard","Dashboard"],["gallery","Gallery"],["pricing","Pricing"]].map(([k,l]) => (
          <button key={k} onClick={() => setPage(k)} style={{
            background: "none", border: "none", color: page === k ? "#a78bfa" : "rgba(255,255,255,0.55)",
            fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif",
            letterSpacing: "0.02em", transition: "color 0.2s"
          }}>{l}</button>
        ))}
        <button onClick={() => setPage("dashboard")} style={{
          background: "linear-gradient(135deg,#7c3aed,#a78bfa)", border: "none", color: "#fff",
          padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer",
          fontFamily: "'DM Sans',sans-serif"
        }}>Launch App</button>
      </div>
    </nav>
  );
}

function HeroSection({ setPage }) {
  return (
    <section style={{
      position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center",
      padding: "120px 24px 80px", overflow: "hidden"
    }}>
      <GlowOrb color="#7c3aed" size="500px" top="-10%" left="20%" delay={0} />
      <GlowOrb color="#a78bfa" size="400px" top="30%" left="65%" delay={2} />
      <GlowOrb color="#6d28d9" size="350px" top="60%" left="10%" delay={4} />

      <div style={{
        display: "inline-block", padding: "6px 16px", borderRadius: 20,
        background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)",
        fontSize: 12, color: "#a78bfa", fontWeight: 500, marginBottom: 28,
        fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.06em", textTransform: "uppercase"
      }}>
        AI-powered status culture
      </div>

      <h1 style={{
        fontFamily: "'Syne',sans-serif", fontSize: "clamp(48px,8vw,96px)", fontWeight: 800,
        lineHeight: 0.95, color: "#fff", maxWidth: 900, margin: "0 auto 24px",
        letterSpacing: "-0.03em"
      }}>
        Fake it till you<br />
        <span style={{
          background: "linear-gradient(135deg,#a78bfa,#c084fc,#7c3aed)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>make content.</span>
      </h1>

      <p style={{
        fontFamily: "'DM Sans',sans-serif", fontSize: 18, color: "rgba(255,255,255,0.5)",
        maxWidth: 560, lineHeight: 1.6, margin: "0 auto 40px"
      }}>
        Generate cinematic luxury scenes, aspirational edits, and over-the-top flex content.
        For creators who understand the assignment.
      </p>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        <button onClick={() => setPage("dashboard")} style={{
          background: "linear-gradient(135deg,#7c3aed,#a78bfa)", border: "none", color: "#fff",
          padding: "14px 32px", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer",
          fontFamily: "'DM Sans',sans-serif", boxShadow: "0 0 40px rgba(124,58,237,0.3)"
        }}>Start Generating</button>
        <button onClick={() => setPage("gallery")} style={{
          background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
          color: "#fff", padding: "14px 32px", borderRadius: 12, fontSize: 15, fontWeight: 600,
          cursor: "pointer", fontFamily: "'DM Sans',sans-serif"
        }}>See Examples</button>
      </div>

      <div style={{
        marginTop: 64, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center"
      }}>
        {PRESETS.slice(0, 5).map(p => (
          <div key={p.id} style={{
            padding: "8px 16px", borderRadius: 20, background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.06)", fontSize: 13,
            color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif",
            display: "flex", alignItems: "center", gap: 6
          }}>
            <span>{p.icon}</span> {p.label}
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { title: "Scene Generator", desc: "Generate yourself in private jets, penthouses, yachts, and absurd wealth. Cinematic lighting included.", icon: "🎬" },
    { title: "Luxury Editor", desc: "Upload a selfie. Get placed into old money libraries, rooftop cityscapes, and executive offices.", icon: "✂️" },
    { title: "Prop Generator", desc: "Fake magazine covers, VIP passes, spoof Forbes features, luxury packaging for skits.", icon: "🎭" },
    { title: "Video Generator", desc: "Short cinematic clips. Billionaire routines, dramatic arrivals, fashion campaign energy.", icon: "🎥" },
  ];
  return (
    <section style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <p style={{ fontSize: 12, color: "#a78bfa", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: 12 }}>Features</p>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 42, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>
          Everything you need to larp harder.
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
        {features.map((f,i) => (
          <div key={i} style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 16, padding: 28, transition: "border-color 0.3s, transform 0.3s",
            cursor: "default"
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(167,139,250,0.3)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{f.title}</h3>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", title: "Choose your fantasy", desc: "Pick a preset or write a custom prompt. CEO? Yacht owner? Fashion week attendee? You decide." },
    { n: "02", title: "Upload (optional)", desc: "Drop a selfie to place yourself in the scene. Or generate a fully AI character." },
    { n: "03", title: "Generate", desc: "Our AI renders your cinematic moment in seconds. Luxury lighting, dramatic angles, the works." },
    { n: "04", title: "Post & prosper", desc: "Download in HD. Share to socials. Everyone knows it's a larp — that's the point." },
  ];
  return (
    <section style={{ padding: "100px 24px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <p style={{ fontSize: 12, color: "#a78bfa", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: 12 }}>How it works</p>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 42, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>
          Four steps to main character energy.
        </h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            display: "flex", gap: 24, alignItems: "flex-start", padding: "28px 0",
            borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none"
          }}>
            <span style={{
              fontFamily: "'Syne',sans-serif", fontSize: 32, fontWeight: 800,
              background: "linear-gradient(135deg,#a78bfa,#7c3aed)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              minWidth: 56
            }}>{s.n}</span>
            <div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{s.title}</h3>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <p style={{ fontSize: 12, color: "#a78bfa", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: 12 }}>Pricing</p>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 42, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>
          Wealth is a mindset. Pricing is real.
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 16 }}>
        {PRICING.map((p, i) => (
          <div key={i} style={{
            background: p.highlight ? "linear-gradient(180deg,rgba(124,58,237,0.15),rgba(167,139,250,0.05))" : "rgba(255,255,255,0.02)",
            border: `1px solid ${p.highlight ? "rgba(167,139,250,0.3)" : "rgba(255,255,255,0.06)"}`,
            borderRadius: 16, padding: 28, display: "flex", flexDirection: "column",
            position: "relative", overflow: "hidden"
          }}>
            {p.highlight && <div style={{
              position: "absolute", top: 12, right: 12, background: "linear-gradient(135deg,#7c3aed,#a78bfa)",
              padding: "4px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700, color: "#fff",
              fontFamily: "'DM Sans',sans-serif", textTransform: "uppercase", letterSpacing: "0.05em"
            }}>Popular</div>}
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{p.name}</h3>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 36, fontWeight: 800, color: "#fff" }}>{p.price}</span>
              <span style={{ fontSize: 14, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif" }}>{p.period}</span>
            </div>
            <div style={{ flex: 1, marginBottom: 20 }}>
              {p.features.map((f, j) => (
                <div key={j} style={{
                  fontSize: 13, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif",
                  padding: "6px 0", borderBottom: j < p.features.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  display: "flex", alignItems: "center", gap: 8
                }}>
                  <span style={{ color: "#a78bfa", fontSize: 14 }}>+</span> {f}
                </div>
              ))}
            </div>
            <button style={{
              background: p.highlight ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "rgba(255,255,255,0.06)",
              border: p.highlight ? "none" : "1px solid rgba(255,255,255,0.1)",
              color: "#fff", padding: "12px 0", borderRadius: 10, fontSize: 14, fontWeight: 600,
              cursor: "pointer", fontFamily: "'DM Sans',sans-serif", width: "100%"
            }}>{p.cta}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ padding: "100px 24px", maxWidth: 700, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <p style={{ fontSize: 12, color: "#a78bfa", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: 12 }}>FAQ</p>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 42, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>
          Questions we get a lot.
        </h2>
      </div>
      {FAQ.map((f, i) => (
        <div key={i} style={{
          borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "20px 0", cursor: "pointer"
        }} onClick={() => setOpen(open === i ? null : i)}>
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 600, color: "#fff" }}>{f.q}</span>
            <span style={{ color: "#a78bfa", fontSize: 20, transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
          </div>
          {open === i && (
            <p style={{
              fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.45)",
              lineHeight: 1.65, marginTop: 12
            }}>{f.a}</p>
          )}
        </div>
      ))}
    </section>
  );
}

function FooterCTA({ setPage }) {
  return (
    <section style={{
      padding: "100px 24px", textAlign: "center", position: "relative", overflow: "hidden"
    }}>
      <GlowOrb color="#7c3aed" size="400px" top="20%" left="40%" delay={1} />
      <h2 style={{
        fontFamily: "'Syne',sans-serif", fontSize: "clamp(32px,5vw,56px)", fontWeight: 800,
        color: "#fff", maxWidth: 700, margin: "0 auto 20px", letterSpacing: "-0.02em", position: "relative"
      }}>
        Your delusion era starts now.
      </h2>
      <p style={{
        fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(255,255,255,0.4)",
        maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.6
      }}>
        Join thousands of creators making aspirational content that hits different.
      </p>
      <button onClick={() => setPage("dashboard")} style={{
        background: "linear-gradient(135deg,#7c3aed,#a78bfa)", border: "none", color: "#fff",
        padding: "16px 40px", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: "pointer",
        fontFamily: "'DM Sans',sans-serif", boxShadow: "0 0 60px rgba(124,58,237,0.3)", position: "relative"
      }}>Start Larping Free</button>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: "40px 24px", borderTop: "1px solid rgba(255,255,255,0.06)",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      maxWidth: 1100, margin: "0 auto", flexWrap: "wrap", gap: 16
    }}>
      <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "rgba(255,255,255,0.3)" }}>
        larp<span style={{ color: "rgba(167,139,250,0.5)" }}>.ai</span>
      </span>
      <div style={{ display: "flex", gap: 24 }}>
        {["Privacy","Terms","Safety","Contact"].map(l => (
          <span key={l} style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontFamily: "'DM Sans',sans-serif", cursor: "pointer" }}>{l}</span>
        ))}
      </div>
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)", fontFamily: "'DM Sans',sans-serif" }}>
        Everyone knows it's fake. That's the point.
      </span>
    </footer>
  );
}

function Dashboard() {
  const [mode, setMode] = useState("image");
  const [preset, setPreset] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [outputs, setOutputs] = useState([]);
  const [uploaded, setUploaded] = useState(false);

  const handleGenerate = () => {
    if (!prompt && !preset) return;
    setGenerating(true);
    setTimeout(() => {
      setOutputs(prev => [
        {
          id: Date.now(),
          prompt: prompt || PRESETS.find(p => p.id === preset)?.label,
          gradient: `linear-gradient(${120 + Math.random() * 60}deg,${['#1a1a2e','#2d1b69','#0f3460','#141e30','#3a1c71'][Math.floor(Math.random()*5)]},${['#16213e','#11998e','#434343','#243b55','#24243e'][Math.floor(Math.random()*5)]})`
        },
        ...prev
      ]);
      setGenerating(false);
    }, 2500);
  };

  return (
    <div style={{ padding: "88px 24px 40px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 24, minHeight: "calc(100vh - 128px)" }}>
        {/* Left Panel */}
        <div style={{
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16, padding: 24, display: "flex", flexDirection: "column", gap: 20
        }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff" }}>Create</h2>

          {/* Mode Toggle */}
          <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 3 }}>
            {["image","video"].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex: 1, padding: "10px 0", border: "none", borderRadius: 8,
                background: mode === m ? "rgba(167,139,250,0.15)" : "transparent",
                color: mode === m ? "#a78bfa" : "rgba(255,255,255,0.35)",
                fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif",
                textTransform: "capitalize", transition: "all 0.2s"
              }}>{m}</button>
            ))}
          </div>

          {/* Upload */}
          <div
            onClick={() => setUploaded(!uploaded)}
            style={{
              border: `1px dashed ${uploaded ? "rgba(167,139,250,0.4)" : "rgba(255,255,255,0.1)"}`,
              borderRadius: 12, padding: 20, textAlign: "center", cursor: "pointer",
              background: uploaded ? "rgba(167,139,250,0.05)" : "transparent",
              transition: "all 0.2s"
            }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{uploaded ? "✓" : "📸"}</div>
            <p style={{ fontSize: 12, color: uploaded ? "#a78bfa" : "rgba(255,255,255,0.3)", fontFamily: "'DM Sans',sans-serif" }}>
              {uploaded ? "Photo uploaded" : "Upload a selfie (optional)"}
            </p>
          </div>

          {/* Presets */}
          <div>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans',sans-serif", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Presets</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {PRESETS.map(p => (
                <button key={p.id} onClick={() => setPreset(preset === p.id ? null : p.id)} style={{
                  padding: "6px 12px", borderRadius: 8, border: "none",
                  background: preset === p.id ? "rgba(167,139,250,0.2)" : "rgba(255,255,255,0.04)",
                  color: preset === p.id ? "#a78bfa" : "rgba(255,255,255,0.4)",
                  fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans',sans-serif",
                  transition: "all 0.15s", fontWeight: 500
                }}>
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt */}
          <div>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans',sans-serif", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Prompt</p>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Describe your scene... e.g. 'stepping out of a Rolls Royce in slow motion, cinematic rain'"
              style={{
                width: "100%", minHeight: 100, background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10,
                padding: 14, color: "#fff", fontSize: 13, fontFamily: "'DM Sans',sans-serif",
                resize: "vertical", lineHeight: 1.5, outline: "none"
              }}
            />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
              {EXAMPLE_PROMPTS.slice(0, 3).map((ep, i) => (
                <button key={i} onClick={() => setPrompt(ep)} style={{
                  padding: "4px 8px", borderRadius: 6, border: "none",
                  background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.25)",
                  fontSize: 10, cursor: "pointer", fontFamily: "'DM Sans',sans-serif"
                }}>
                  {ep.slice(0, 35)}...
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={generating}
            style={{
              background: generating ? "rgba(167,139,250,0.2)" : "linear-gradient(135deg,#7c3aed,#a78bfa)",
              border: "none", color: "#fff", padding: "14px 0", borderRadius: 12,
              fontSize: 15, fontWeight: 700, cursor: generating ? "wait" : "pointer",
              fontFamily: "'DM Sans',sans-serif", marginTop: "auto",
              boxShadow: generating ? "none" : "0 0 30px rgba(124,58,237,0.2)"
            }}>
            {generating ? "Generating..." : `Generate ${mode === "video" ? "Video" : "Image"}`}
          </button>

          <p style={{
            fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'DM Sans',sans-serif",
            textAlign: "center", lineHeight: 1.5
          }}>
            All outputs are watermarked on free tier. Content is moderated. No fraud, no impersonation.
          </p>
        </div>

        {/* Right Panel - Output */}
        <div style={{
          background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.04)",
          borderRadius: 16, padding: 24, overflow: "auto"
        }}>
          {generating && (
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", height: 300, gap: 16
            }}>
              <div style={{
                width: 48, height: 48, border: "3px solid rgba(167,139,250,0.2)",
                borderTopColor: "#a78bfa", borderRadius: "50%",
                animation: "spin 0.8s linear infinite"
              }} />
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif" }}>
                Manifesting your delusion...
              </p>
            </div>
          )}

          {!generating && outputs.length === 0 && (
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", height: "100%", minHeight: 400, gap: 12, textAlign: "center"
            }}>
              <div style={{ fontSize: 48, opacity: 0.3 }}>✨</div>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.25)", fontFamily: "'Syne',sans-serif", fontWeight: 600 }}>
                Your gallery is empty
              </p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.15)", fontFamily: "'DM Sans',sans-serif" }}>
                Choose a preset and generate your first scene
              </p>
            </div>
          )}

          {!generating && outputs.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14 }}>
              {outputs.map(o => (
                <div key={o.id} style={{
                  borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)",
                  background: "rgba(0,0,0,0.3)"
                }}>
                  <div style={{
                    height: 200, background: o.gradient,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    position: "relative"
                  }}>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)", fontFamily: "'DM Sans',sans-serif", position: "absolute", bottom: 8, left: 10, background: "rgba(0,0,0,0.4)", padding: "2px 8px", borderRadius: 4 }}>larp.ai</span>
                    <span style={{ fontSize: 32, opacity: 0.6 }}>🖼️</span>
                  </div>
                  <div style={{ padding: 12 }}>
                    <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.4 }}>
                      {o.prompt}
                    </p>
                    <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                      <button style={{ flex: 1, padding: "6px 0", borderRadius: 6, border: "none", background: "rgba(167,139,250,0.1)", color: "#a78bfa", fontSize: 11, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>Download</button>
                      <button style={{ flex: 1, padding: "6px 0", borderRadius: 6, border: "none", background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.35)", fontSize: 11, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Remix</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GalleryPage() {
  const [filter, setFilter] = useState("all");
  const cats = ["all", "wealth", "editorial", "flex", "cinematic", "status"];
  const filtered = filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.cat === filter);

  return (
    <div style={{ padding: "100px 24px 60px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: 48, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>Gallery</h1>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>Inspiration for your next larp. All AI-generated.</p>
      </div>

      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 36, flexWrap: "wrap" }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{
            padding: "8px 18px", borderRadius: 20, border: "none",
            background: filter === c ? "rgba(167,139,250,0.2)" : "rgba(255,255,255,0.04)",
            color: filter === c ? "#a78bfa" : "rgba(255,255,255,0.35)",
            fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans',sans-serif",
            fontWeight: 500, textTransform: "capitalize", transition: "all 0.15s"
          }}>{c}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
        {filtered.map((g, i) => (
          <div key={i} style={{
            borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)",
            cursor: "pointer", transition: "transform 0.3s, border-color 0.3s"
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.3)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
          >
            <div style={{
              height: 260, background: g.gradient,
              display: "flex", alignItems: "flex-end", padding: 16
            }}>
              <div>
                <span style={{
                  display: "inline-block", padding: "3px 10px", borderRadius: 6,
                  background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)",
                  fontSize: 10, color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans',sans-serif",
                  textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, marginBottom: 6
                }}>{g.cat}</span>
                <p style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, color: "#fff" }}>{g.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingPage() {
  return (
    <div style={{ padding: "100px 24px 60px" }}>
      <PricingSection />
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <>
      <HeroSection setPage={setPage} />
      <FeaturesSection />
      <HowItWorks />
      <div style={{
        maxWidth: 1100, margin: "0 auto", padding: "0 24px",
        display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 12
      }}>
        {GALLERY_ITEMS.slice(0, 4).map((g, i) => (
          <div key={i} style={{
            height: 200, borderRadius: 14, background: g.gradient,
            border: "1px solid rgba(255,255,255,0.06)",
            display: "flex", alignItems: "flex-end", padding: 14
          }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>{g.title}</span>
          </div>
        ))}
      </div>
      <PricingSection />
      <FAQSection />
      <FooterCTA setPage={setPage} />
    </>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{
      background: "#08080c", color: "#fff", minHeight: "100vh",
      fontFamily: "'DM Sans',sans-serif", overflow: "hidden", position: "relative"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #08080c; }
        ::selection { background: rgba(167,139,250,0.3); }
        textarea:focus { border-color: rgba(167,139,250,0.3) !important; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 3px; }
        @keyframes pulse { 0% { transform: scale(1); opacity: 0.12; } 100% { transform: scale(1.15); opacity: 0.2; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        input[type="range"] { accent-color: #a78bfa; }
      `}</style>

      <Navbar page={page} setPage={setPage} />

      {page === "home" && <HomePage setPage={setPage} />}
      {page === "dashboard" && <Dashboard />}
      {page === "gallery" && <GalleryPage />}
      {page === "pricing" && <PricingPage />}

      <Footer />
    </div>
  );
}
