import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Questions() {
  const navigate = useNavigate()

  const steps = [
    {
      question: "What best describes you?",
      sub: "We'll personalise your portfolio based on your answer.",
      options: [
        { value: "developer", label: "Software Developer" },
        { value: "designer", label: "UI/UX Designer" },
        { value: "student", label: "Student" },
        { value: "freelancer", label: "Freelancer" },
        { value: "photographer", label: "Photographer" },
        { value: "writer", label: "Content Writer" },
        { value: "marketer", label: "Digital Marketer" },
        { value: "other", label: "Something Else" },
      ]
    },
    {
      question: "What's your main goal?",
      sub: "What do you want your portfolio to achieve?",
      options: [
        { value: "job", label: "Get a Job" },
        { value: "freelance", label: "Get Freelance Clients" },
        { value: "network", label: "Build My Network" },
        { value: "showcase", label: "Showcase My Work" },
        { value: "internship", label: "Find an Internship" },
        { value: "personal", label: "Personal Branding" },
      ]
    },
    {
      question: "What's your experience level?",
      sub: "This helps us set the right tone for your portfolio.",
      options: [
        { value: "beginner", label: "Beginner" },
        { value: "intermediate", label: "Intermediate" },
        { value: "experienced", label: "Experienced" },
        { value: "senior", label: "Senior / Expert" },
        { value: "student_level", label: "Still Studying" },
      ]
    }
  ]

  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({ 0: "", 1: "", 2: "" })
  const [sliding, setSliding] = useState(false)
  const [direction, setDirection] = useState("next")

  const handleSelect = (value) => {
    setAnswers(prev => ({ ...prev, [currentStep]: value }))
  }

  const handleNext = () => {
    if (!answers[currentStep]) return
    if (currentStep < steps.length - 1) {
      setDirection("next")
      setSliding(true)
      setTimeout(() => {
        setCurrentStep(prev => prev + 1)
        setSliding(false)
      }, 300)
    } else {
      localStorage.setItem("purpose", answers[0])
      localStorage.setItem("goal", answers[1])
      localStorage.setItem("experience", answers[2])
      navigate("/plan")
    }
  }

  const current = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; overflow: hidden; }

        .q-root {
          height: 100vh;
          width: 100vw;
          background: #0a0a0a;
          font-family: 'DM Sans', sans-serif;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .top-progress {
          height: 3px;
          background: rgba(255,255,255,0.06);
          width: 100%;
          flex-shrink: 0;
        }

        .top-progress-fill {
          height: 100%;
          background: #ffffff;
          transition: width 0.5s ease;
        }

        .q-header {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 22px 48px;
          flex-shrink: 0;
        }

        .step-pill {
          font-size: 12px;
          color: rgba(255,255,255,0.3);
          letter-spacing: 2px;
          font-weight: 500;
          text-transform: uppercase;
        }

        .q-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 48px 0 96px;
          max-width: 800px;
          overflow: hidden;
        }

        .q-slide {
          transition: opacity 0.28s ease, transform 0.28s ease;
        }

        .q-slide.sliding-next {
          opacity: 0;
          transform: translateY(20px);
        }

        .q-slide.sliding-back {
          opacity: 0;
          transform: translateY(-20px);
        }

        .q-number {
          font-size: 12px;
          color: rgba(255,255,255,0.2);
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .q-question {
          font-family: 'DM Serif Display', serif;
          font-size: 38px;
          color: #ffffff;
          line-height: 1.2;
          margin-bottom: 10px;
          letter-spacing: -0.3px;
        }

        .q-sub {
          font-size: 15px;
          color: rgba(255,255,255,0.38);
          font-weight: 300;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .options-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          max-height: 50vh;
          overflow-y: auto;
          padding-right: 4px;
        }

        .options-list::-webkit-scrollbar { width: 0px; }

        .option {
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          width: fit-content;
          transition: all 0.15s ease;
        }

        .option:hover .opt-circle {
          border-color: rgba(255,255,255,0.5);
        }

        .option:hover .opt-label {
          color: #ffffff;
        }

        .opt-circle {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,0.2);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.15s ease;
        }

        .option.active .opt-circle {
          border-color: #ffffff;
          background: #ffffff;
        }

        .opt-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #0a0a0a;
        }

        .opt-label {
          font-size: 19px;
          font-weight: 500;
          color: rgba(255,255,255,0.55);
          transition: color 0.15s ease;
          letter-spacing: -0.2px;
        }

        .option.active .opt-label {
          color: #ffffff;
        }

        .q-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 48px 32px 96px;
          flex-shrink: 0;
        }

        .next-btn {
          padding: 13px 34px;
          background: #ffffff;
          color: #0a0a0a;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s ease;
          letter-spacing: 0.1px;
        }

        .next-btn:hover:not(:disabled) {
          background: #efefef;
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(255,255,255,0.1);
        }

        .next-btn:disabled {
          opacity: 0.15;
          cursor: not-allowed;
          transform: none;
        }

        .hint-text {
          font-size: 12px;
          color: rgba(255,255,255,0.18);
          letter-spacing: 0.5px;
        }

        @media (max-width: 600px) {
          .q-content { padding: 0 24px; }
          .q-footer { padding: 20px 24px 32px; }
          .q-header { padding: 18px 24px; }
          .q-question { font-size: 26px; }
          .opt-label { font-size: 16px; }
        }
      `}</style>

      <div className="q-root">

        <div className="top-progress">
          <div className="top-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="q-header">
          <span className="step-pill">{currentStep + 1} / {steps.length}</span>
        </div>

        <div className="q-content">
          <div className={`q-slide ${sliding ? (direction === "next" ? "sliding-next" : "sliding-back") : ""}`}>
            <p className="q-number">Question {currentStep + 1}</p>
            <h2 className="q-question">{current.question}</h2>
            <p className="q-sub">{current.sub}</p>

            <div className="options-list">
              {current.options.map((opt) => (
                <div
                  key={opt.value}
                  className={`option ${answers[currentStep] === opt.value ? "active" : ""}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  <div className="opt-circle">
                    {answers[currentStep] === opt.value && <div className="opt-dot" />}
                  </div>
                  <div className="opt-label">{opt.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="q-footer">
          <button
            className="next-btn"
            onClick={handleNext}
            disabled={!answers[currentStep]}
          >
            {currentStep === steps.length - 1 ? "Finish →" : "Confirm →"}
          </button>
          <span className="hint-text">
            {answers[currentStep] ? "press Enter ↵" : "select an option"}
          </span>
        </div>

      </div>
    </>
  )
}

export default Questions