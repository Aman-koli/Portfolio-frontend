import { useNavigate } from "react-router-dom"

function Plan() {
  const navigate = useNavigate()

  const selectPlan = (plan) => {
    localStorage.setItem("plan", plan)
    navigate("/template")
  }

  const plans = [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      period: "forever",
      tag: null,
      desc: "Perfect to get started",
      features: [
        "1 Free template",
        "Basic portfolio page",
        "Public portfolio link",
        "Limited customization",
      ],
      btn: "Get Started Free",
      highlight: false,
    },
    {
      id: "personal",
      name: "Personal",
      price: "₹199",
      period: "one-time",
      tag: "Popular",
      desc: "For professionals & freelancers",
      features: [
        "3–4 Unique templates",
        "Custom domain support",
        "Remove watermark",
        "Priority support",
        "Advanced customization",
      ],
      btn: "Get Personal",
      highlight: true,
    },
    {
      id: "student",
      name: "Student",
      price: "₹299",
      period: "one-time",
      tag: "Student Discount",
      desc: "Built for students & learners",
      features: [
        "6–7 Premium templates",
        "Student discount applied",
        "Up to 7 edits allowed",
        "Academic project showcase",
        "Free certificate badge",
        "Email support",
      ],
      btn: "Get Student Plan",
      highlight: false,
    },
    {
      id: "premium",
      name: "Premium",
      price: "₹499",
      period: "one-time",
      tag: "Best Value",
      desc: "Everything, no limits",
      features: [
        "All templates unlocked",
        "Unlimited edits",
        "Full access — all features",
        "Custom domain support",
        "Analytics dashboard",
        "Priority 24/7 support",
        "Early access to new templates",
      ],
      btn: "Get Full Access",
      highlight: false,
    },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; }

        .plan-root {
          min-height: 100vh;
          background: #0a0a0a;
          font-family: 'DM Sans', sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 48px 24px;
        }

        .plan-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          margin-bottom: 14px;
          text-align: center;
        }

        .plan-title {
          font-family: 'DM Serif Display', serif;
          font-size: 42px;
          color: #ffffff;
          text-align: center;
          margin-bottom: 10px;
          letter-spacing: -0.5px;
          line-height: 1.15;
        }

        .plan-sub {
          font-size: 15px;
          color: rgba(255,255,255,0.35);
          text-align: center;
          font-weight: 300;
          margin-bottom: 52px;
          line-height: 1.6;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          width: 100%;
          max-width: 1100px;
        }

        .card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 18px;
          padding: 30px 26px;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: all 0.2s ease;
        }

        .card:hover {
          border-color: rgba(255,255,255,0.18);
          background: rgba(255,255,255,0.05);
          transform: translateY(-4px);
        }

        .card.highlight {
          background: #ffffff;
          border-color: #ffffff;
        }

        .card.highlight:hover {
          background: #f5f5f5;
          transform: translateY(-4px);
        }

        .card-tag {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: #ffffff;
          color: #0a0a0a;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: 99px;
          white-space: nowrap;
        }

        .card.highlight .card-tag {
          background: #0a0a0a;
          color: #ffffff;
        }

        .card-name {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-bottom: 12px;
        }

        .card.highlight .card-name {
          color: rgba(0,0,0,0.4);
        }

        .card-price {
          font-family: 'DM Serif Display', serif;
          font-size: 40px;
          color: #ffffff;
          line-height: 1;
          margin-bottom: 4px;
          letter-spacing: -1px;
        }

        .card.highlight .card-price {
          color: #0a0a0a;
        }

        .card-period {
          font-size: 12px;
          color: rgba(255,255,255,0.25);
          margin-bottom: 10px;
          font-weight: 300;
        }

        .card.highlight .card-period {
          color: rgba(0,0,0,0.35);
        }

        .card-desc {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
          margin-bottom: 24px;
          line-height: 1.5;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }

        .card.highlight .card-desc {
          color: rgba(0,0,0,0.45);
          border-bottom-color: rgba(0,0,0,0.08);
        }

        .features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 11px;
          flex: 1;
          margin-bottom: 28px;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13px;
          color: rgba(255,255,255,0.65);
          font-weight: 400;
          line-height: 1.4;
        }

        .card.highlight .feature-item {
          color: rgba(0,0,0,0.7);
        }

        .check-icon {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .card.highlight .check-icon {
          background: rgba(0,0,0,0.08);
        }

        .check-icon svg { display: block; }

        .plan-btn {
          width: 100%;
          padding: 13px;
          background: rgba(255,255,255,0.08);
          color: #ffffff;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s ease;
          letter-spacing: 0.2px;
          margin-top: auto;
        }

        .plan-btn:hover {
          background: rgba(255,255,255,0.14);
          border-color: rgba(255,255,255,0.25);
          transform: translateY(-1px);
        }

        .card.highlight .plan-btn {
          background: #0a0a0a;
          color: #ffffff;
          border-color: #0a0a0a;
        }

        .card.highlight .plan-btn:hover {
          background: #1a1a1a;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
        }

        @media (max-width: 900px) {
          .cards-grid { grid-template-columns: repeat(2, 1fr); }
          .plan-title { font-size: 32px; }
        }

        @media (max-width: 560px) {
          .cards-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="plan-root">
        <p className="plan-eyebrow">Pricing</p>
        <h1 className="plan-title">Choose your plan</h1>
        <p className="plan-sub">Start free, upgrade anytime. No hidden charges.</p>

        <div className="cards-grid">
          {plans.map((plan) => (
            <div key={plan.id} className={`card ${plan.highlight ? "highlight" : ""}`}>

              {plan.tag && <div className="card-tag">{plan.tag}</div>}

              <div className="card-name">{plan.name}</div>
              <div className="card-price">{plan.price}</div>
              <div className="card-period">{plan.period}</div>
              <div className="card-desc">{plan.desc}</div>

              <ul className="features-list">
                {plan.features.map((f, i) => (
                  <li key={i} className="feature-item">
                    <div className="check-icon">
                      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5 3.5-4" stroke={plan.highlight ? "#0a0a0a" : "#fff"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <button className="plan-btn" onClick={() => selectPlan(plan.id)}>
                {plan.btn}
              </button>

            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Plan;