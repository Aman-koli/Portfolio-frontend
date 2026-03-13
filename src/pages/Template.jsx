import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Template() {
  const navigate = useNavigate()
  const plan = localStorage.getItem("plan") || "free"

  const templates = [
    {
      id: "minimal",
      name: "Minimal",
      desc: "Clean, simple, professional",
      color: "#1a1a1a",
      accent: "#ffffff",
      plans: ["free", "personal", "student", "premium"],
    },
    {
      id: "bold",
      name: "Bold",
      desc: "Strong typography, dark theme",
      color: "#0f0f0f",
      accent: "#f5c842",
      plans: ["personal", "student", "premium"],
    },
    {
      id: "creative",
      name: "Creative",
      desc: "Colorful, artistic layout",
      color: "#1a0a2e",
      accent: "#a78bfa",
      plans: ["personal", "student", "premium"],
    },
    {
      id: "corporate",
      name: "Corporate",
      desc: "Formal, business ready",
      color: "#0a1628",
      accent: "#3b82f6",
      plans: ["personal", "student", "premium"],
    },
    {
      id: "academic",
      name: "Academic",
      desc: "Perfect for students",
      color: "#0a2818",
      accent: "#34d399",
      plans: ["student", "premium"],
    },
    {
      id: "portfolio",
      name: "Portfolio Pro",
      desc: "Showcase work beautifully",
      color: "#1a0a0a",
      accent: "#f87171",
      plans: ["student", "premium"],
    },
    {
      id: "modern",
      name: "Modern",
      desc: "Sleek, contemporary feel",
      color: "#0a0a1a",
      accent: "#60a5fa",
      plans: ["premium"],
    },
    {
      id: "elite",
      name: "Elite",
      desc: "Premium luxury design",
      color: "#1a1000",
      accent: "#fbbf24",
      plans: ["premium"],
    },
  ]

  const isUnlocked = (template) => template.plans.includes(plan)

  const planLabel = {
    free: "Free",
    personal: "Personal",
    student: "Student",
    premium: "Premium",
  }

  const [hoverId, setHoverId] = useState(null)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; }

        .t-root {
          min-height: 100vh;
          background: #0a0a0a;
          font-family: 'DM Sans', sans-serif;
          padding: 48px 64px;
        }

        .t-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 52px;
        }

        .t-header-left {}

        .t-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 10px;
        }

        .t-title {
          font-family: 'DM Serif Display', serif;
          font-size: 38px;
          color: #ffffff;
          letter-spacing: -0.5px;
          line-height: 1.1;
        }

        .plan-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 99px;
          font-size: 12px;
          color: rgba(255,255,255,0.5);
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .plan-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #f5c842;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .card {
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.07);
          transition: all 0.2s ease;
          cursor: pointer;
          position: relative;
        }

        .card.unlocked:hover {
          border-color: rgba(255,255,255,0.25);
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.4);
        }

        .card.locked {
          cursor: not-allowed;
          opacity: 0.5;
        }

        /* Thumbnail */
        .card-thumb {
          height: 180px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .thumb-line {
          position: absolute;
          border-radius: 4px;
          opacity: 0.5;
        }

        .lock-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.6);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          backdrop-filter: blur(2px);
        }

        .lock-icon {
          font-size: 22px;
        }

        .lock-text {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
        }

        .upgrade-pill {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          background: rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.7);
          padding: 3px 10px;
          border-radius: 99px;
        }

        /* Card info */
        .card-info {
          padding: 16px 18px;
          background: rgba(255,255,255,0.03);
        }

        .card-name {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 3px;
        }

        .card.locked .card-name {
          color: rgba(255,255,255,0.4);
        }

        .card-desc {
          font-size: 12px;
          color: rgba(255,255,255,0.3);
          font-weight: 300;
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 12px;
        }

        .card-plan-tag {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
        }

        .select-btn {
          font-size: 11px;
          font-weight: 600;
          color: #0a0a0a;
          background: #ffffff;
          border: none;
          border-radius: 6px;
          padding: 5px 12px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.15s;
        }

        .select-btn:hover {
          background: #f0f0f0;
        }

        @media (max-width: 1100px) {
          .grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 800px) {
          .grid { grid-template-columns: repeat(2, 1fr); }
          .t-root { padding: 32px 24px; }
          .t-title { font-size: 28px; }
        }

        @media (max-width: 500px) {
          .grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="t-root">

        {/* Header */}
        <div className="t-header">
          <div className="t-header-left">
            <p className="t-eyebrow">Step 3 — Choose Template</p>
            <h1 className="t-title">Pick your design</h1>
          </div>
          <div className="plan-badge">
            <div className="plan-dot" />
            {planLabel[plan]} Plan
          </div>
        </div>

        {/* Grid */}
        <div className="grid">
          {templates.map((t) => {
            const unlocked = isUnlocked(t)
            const requiredPlan = t.plans[0]

            return (
              <div
                key={t.id}
                className={`card ${unlocked ? "unlocked" : "locked"}`}
                onMouseEnter={() => unlocked && setHoverId(t.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => {
                  if (unlocked) {
                    localStorage.setItem("template", t.id)
                    navigate("/customize")
                  }
                }}
              >
                {/* Thumbnail */}
                <div className="card-thumb" style={{ background: t.color }}>
                  {/* Fake preview lines */}
                  <div className="thumb-line" style={{ width: "60%", height: "8px", background: t.accent, top: "30px", left: "20px" }} />
                  <div className="thumb-line" style={{ width: "40%", height: "5px", background: t.accent, top: "50px", left: "20px", opacity: 0.4 }} />
                  <div className="thumb-line" style={{ width: "80%", height: "3px", background: "rgba(255,255,255,0.1)", top: "75px", left: "20px" }} />
                  <div className="thumb-line" style={{ width: "70%", height: "3px", background: "rgba(255,255,255,0.1)", top: "88px", left: "20px" }} />
                  <div className="thumb-line" style={{ width: "50%", height: "3px", background: "rgba(255,255,255,0.1)", top: "101px", left: "20px" }} />
                  <div className="thumb-line" style={{ width: "35%", height: "28px", background: t.accent, bottom: "20px", left: "20px", borderRadius: "6px", opacity: 0.8 }} />

                  {/* Lock overlay */}
                  {!unlocked && (
                    <div className="lock-overlay">
                      <div className="lock-icon">🔒</div>
                      <div className="lock-text">Locked</div>
                      <div className="upgrade-pill">
                        {planLabel[requiredPlan]} Plan
                      </div>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="card-info">
                  <div className="card-name">{t.name}</div>
                  <div className="card-desc">{t.desc}</div>
                  <div className="card-footer">
                    <span className="card-plan-tag">
                      {unlocked ? "✓ Unlocked" : `Requires ${planLabel[requiredPlan]}`}
                    </span>
                    {unlocked && (
                      <button className="select-btn">Select →</button>
                    )}
                  </div>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </>
  )
}

export default Template;