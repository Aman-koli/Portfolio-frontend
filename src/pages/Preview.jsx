import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Preview() {
  const navigate = useNavigate()
  const template = localStorage.getItem("template") || "minimal"
  const data = JSON.parse(localStorage.getItem("portfolioData") || "{}")
  const [published, setPublished] = useState(false)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [shareLink, setShareLink] = useState(localStorage.getItem("shareLink") || "")

  const name = data.name || "Your Name"
  const title = data.title || "Your Title"
  const bio = data.bio || "Your bio will appear here."
  const email = data.email || ""
  const phone = data.phone || ""
  const location = data.location || ""
  const skills = (data.skills || []).filter(s => s.trim())
  const projects = (data.projects || []).filter(p => p.name.trim())
  const github = data.github || ""
  const linkedin = data.linkedin || ""
  const twitter = data.twitter || ""
  const website = data.website || ""
  const photo = data.photoPreview || null

  // ✅ Backend se publish
  const handlePublish = async () => {
    if (published) return
    setLoading(true)
    try {
      const userEmail = localStorage.getItem("email")
      const portfolioData = JSON.parse(localStorage.getItem("portfolioData") || "{}")

      const res = await fetch("http://127.0.0.1:8000/api/user/portfolio/publish/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          template: template,
          portfolioData: portfolioData,
        }),
      })

      const result = await res.json()

      if (result.url) {
        setPublished(true)
        setShareLink(result.url)
        localStorage.setItem("shareLink", result.url)
        localStorage.setItem("published", "true")
      } else {
        alert(result.error || "Publish failed!")
      }
    } catch (err) {
      console.log(err)
      alert("Server error! Backend chal raha hai?")
    }
    setLoading(false)
  }

  // ✅ Copy link
  const handleCopy = () => {
    if (!shareLink) {
      alert("Pehle Publish karo!")
      return
    }
    navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const themes = {
    minimal: {
      bg: "#ffffff", text: "#111111", subtext: "#666666", accent: "#111111",
      accentText: "#ffffff", border: "#ebebeb", cardBg: "#f9f9f9",
      skillBg: "#f0f0f0", skillText: "#333333", navBg: "#ffffff", navBorder: "#ebebeb",
    },
    bold: {
      bg: "#0f0f0f", text: "#ffffff", subtext: "rgba(255,255,255,0.5)", accent: "#f5c842",
      accentText: "#0f0f0f", border: "rgba(255,255,255,0.08)", cardBg: "rgba(255,255,255,0.04)",
      skillBg: "rgba(255,255,255,0.08)", skillText: "#ffffff", navBg: "#0f0f0f", navBorder: "rgba(255,255,255,0.08)",
    },
    creative: {
      bg: "#faf5ff", text: "#1a0533", subtext: "#7c3aed", accent: "#7c3aed",
      accentText: "#ffffff", border: "#e9d5ff", cardBg: "#f3e8ff",
      skillBg: "#ede9fe", skillText: "#5b21b6", navBg: "#ffffff", navBorder: "#e9d5ff",
    },
    corporate: {
      bg: "#f8fafc", text: "#0f172a", subtext: "#64748b", accent: "#3b82f6",
      accentText: "#ffffff", border: "#e2e8f0", cardBg: "#ffffff",
      skillBg: "#dbeafe", skillText: "#1d4ed8", navBg: "#ffffff", navBorder: "#e2e8f0",
    },
    academic: {
      bg: "#f0fdf4", text: "#052e16", subtext: "#166534", accent: "#16a34a",
      accentText: "#ffffff", border: "#bbf7d0", cardBg: "#dcfce7",
      skillBg: "#bbf7d0", skillText: "#15803d", navBg: "#ffffff", navBorder: "#bbf7d0",
    },
    portfolio: {
      bg: "#1a0a0a", text: "#ffffff", subtext: "rgba(255,255,255,0.5)", accent: "#f87171",
      accentText: "#ffffff", border: "rgba(255,255,255,0.08)", cardBg: "rgba(255,255,255,0.04)",
      skillBg: "rgba(248,113,113,0.15)", skillText: "#f87171", navBg: "#1a0a0a", navBorder: "rgba(255,255,255,0.08)",
    },
    modern: {
      bg: "#0a0a1a", text: "#ffffff", subtext: "rgba(255,255,255,0.5)", accent: "#60a5fa",
      accentText: "#0a0a1a", border: "rgba(255,255,255,0.08)", cardBg: "rgba(255,255,255,0.04)",
      skillBg: "rgba(96,165,250,0.15)", skillText: "#60a5fa", navBg: "#0a0a1a", navBorder: "rgba(255,255,255,0.08)",
    },
    elite: {
      bg: "#1a1000", text: "#ffffff", subtext: "rgba(255,255,255,0.5)", accent: "#fbbf24",
      accentText: "#1a1000", border: "rgba(255,255,255,0.08)", cardBg: "rgba(255,255,255,0.04)",
      skillBg: "rgba(251,191,36,0.15)", skillText: "#fbbf24", navBg: "#1a1000", navBorder: "rgba(255,255,255,0.08)",
    },
  }

  const t = themes[template] || themes.minimal

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; }

        .pv-root { min-height: 100vh; background: #0a0a0a; font-family: 'DM Sans', sans-serif; }

        .pv-bar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: #111111; border-bottom: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 32px; gap: 12px;
        }
        .pv-bar-left { display: flex; align-items: center; gap: 8px; }
        .pv-label { font-size: 12px; color: rgba(255,255,255,0.3); letter-spacing: 1.5px; text-transform: uppercase; font-weight: 500; }
        .pv-template-pill { font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.4); padding: 4px 12px; border-radius: 99px; }
        .pv-bar-right { display: flex; align-items: center; gap: 10px; }

        .bar-btn {
          padding: 8px 18px; background: transparent; color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; font-size: 13px;
          font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif;
          transition: all 0.18s; white-space: nowrap;
        }
        .bar-btn:hover { border-color: rgba(255,255,255,0.3); color: #fff; }
        .bar-btn.copied { border-color: rgba(100,255,150,0.4); color: rgba(100,255,150,0.8); }

        .publish-btn {
          padding: 8px 22px; background: #ffffff; color: #0a0a0a; border: none;
          border-radius: 8px; font-size: 13px; font-weight: 700; cursor: pointer;
          font-family: 'DM Sans', sans-serif; transition: all 0.2s; white-space: nowrap;
        }
        .publish-btn:hover { background: #f0f0f0; transform: translateY(-1px); }
        .publish-btn.done { background: rgba(100,255,150,0.15); color: rgba(100,255,150,0.9); border: 1px solid rgba(100,255,150,0.3); }
        .publish-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        .pv-portfolio { margin-top: 57px; min-height: calc(100vh - 57px); background: ${t.bg}; color: ${t.text}; font-family: 'DM Sans', sans-serif; }

        .port-nav { background: ${t.navBg}; border-bottom: 1px solid ${t.navBorder}; padding: 18px 80px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 57px; z-index: 10; }
        .port-nav-name { font-family: 'DM Serif Display', serif; font-size: 20px; color: ${t.text}; letter-spacing: -0.3px; }
        .port-nav-links { display: flex; gap: 28px; }
        .port-nav-link { font-size: 13px; color: ${t.subtext}; text-decoration: none; font-weight: 500; cursor: pointer; }

        .port-hero { padding: 80px 80px 60px; display: flex; align-items: center; gap: 48px; border-bottom: 1px solid ${t.border}; }
        .port-photo { width: 100px; height: 100px; border-radius: 50%; background: ${t.cardBg}; border: 2px solid ${t.border}; overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 36px; flex-shrink: 0; }
        .port-photo img { width: 100%; height: 100%; object-fit: cover; }
        .port-name { font-family: 'DM Serif Display', serif; font-size: 48px; color: ${t.text}; line-height: 1.1; margin-bottom: 8px; letter-spacing: -1px; }
        .port-title { font-size: 16px; color: ${t.subtext}; font-weight: 400; margin-bottom: 16px; }
        .port-bio { font-size: 15px; color: ${t.subtext}; line-height: 1.7; font-weight: 300; max-width: 520px; margin-bottom: 24px; }
        .port-meta { display: flex; gap: 20px; flex-wrap: wrap; }
        .port-meta-item { font-size: 13px; color: ${t.subtext}; display: flex; align-items: center; gap: 6px; }

        .port-section { padding: 52px 80px; border-bottom: 1px solid ${t.border}; }
        .port-section-title { font-family: 'DM Serif Display', serif; font-size: 26px; color: ${t.text}; margin-bottom: 28px; }

        .skills-wrap { display: flex; flex-wrap: wrap; gap: 10px; }
        .skill-tag { padding: 7px 16px; background: ${t.skillBg}; color: ${t.skillText}; border-radius: 99px; font-size: 13px; font-weight: 500; }

        .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .project-card { background: ${t.cardBg}; border: 1px solid ${t.border}; border-radius: 14px; padding: 24px; }
        .project-name { font-size: 16px; font-weight: 600; color: ${t.text}; margin-bottom: 8px; }
        .project-desc { font-size: 13px; color: ${t.subtext}; line-height: 1.6; font-weight: 300; margin-bottom: 16px; }
        .project-link { font-size: 12px; font-weight: 600; color: ${t.accent}; text-decoration: none; letter-spacing: 0.3px; }

        .social-wrap { display: flex; gap: 12px; flex-wrap: wrap; }
        .social-btn { padding: 10px 20px; background: ${t.cardBg}; border: 1px solid ${t.border}; border-radius: 10px; font-size: 13px; font-weight: 500; color: ${t.text}; text-decoration: none; cursor: pointer; }

        .port-contact { padding: 52px 80px; display: flex; align-items: center; justify-content: space-between; }
        .contact-heading { font-family: 'DM Serif Display', serif; font-size: 32px; color: ${t.text}; margin-bottom: 8px; }
        .contact-sub { font-size: 14px; color: ${t.subtext}; font-weight: 300; }
        .contact-btn { padding: 14px 32px; background: ${t.accent}; color: ${t.accentText}; border: none; border-radius: 12px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: 'DM Sans', sans-serif; text-decoration: none; }

        .published-banner { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: rgba(100,255,150,0.12); border: 1px solid rgba(100,255,150,0.3); border-radius: 12px; padding: 14px 28px; display: flex; align-items: center; gap: 12px; z-index: 200; backdrop-filter: blur(10px); }
        .published-text { font-size: 13px; font-weight: 500; color: rgba(100,255,150,0.9); }
        .published-link { font-size: 12px; color: rgba(100,255,150,0.6); font-weight: 300; }

        @media (max-width: 768px) {
          .port-hero { padding: 40px 24px; flex-direction: column; }
          .port-section { padding: 36px 24px; }
          .port-nav { padding: 16px 24px; }
          .projects-grid { grid-template-columns: 1fr; }
          .port-name { font-size: 32px; }
          .port-contact { flex-direction: column; gap: 20px; padding: 36px 24px; }
          .pv-bar { padding: 10px 16px; }
        }
      `}</style>

      <div className="pv-root">

        {/* Control bar */}
        <div className="pv-bar">
          <div className="pv-bar-left">
            <span className="pv-label">Preview</span>
            <span className="pv-template-pill">{template}</span>
          </div>
          <div className="pv-bar-right">
            <button className="bar-btn" onClick={() => navigate("/customize")}>
              ← Edit
            </button>
            <button className={`bar-btn ${copied ? "copied" : ""}`} onClick={handleCopy}>
              {copied ? "✓ Copied!" : "Copy Link"}
            </button>
            <button
              className={`publish-btn ${published ? "done" : ""}`}
              onClick={handlePublish}
              disabled={loading}
            >
              {loading ? "Publishing..." : published ? "✓ Published!" : "Publish →"}
            </button>
          </div>
        </div>

        {/* Portfolio */}
        <div className="pv-portfolio">

          <div className="port-nav">
            <div className="port-nav-name">{name}</div>
            <div className="port-nav-links">
              {skills.length > 0 && <span className="port-nav-link">Skills</span>}
              {projects.length > 0 && <span className="port-nav-link">Projects</span>}
              <span className="port-nav-link">Contact</span>
            </div>
          </div>

          <div className="port-hero">
            <div className="port-photo">
              {photo ? <img src={photo} alt="profile" /> : "👤"}
            </div>
            <div className="port-hero-text">
              <h1 className="port-name">{name}</h1>
              <p className="port-title">{title}</p>
              <p className="port-bio">{bio}</p>
              <div className="port-meta">
                {location && <span className="port-meta-item">📍 {location}</span>}
                {email && <span className="port-meta-item">✉️ {email}</span>}
                {phone && <span className="port-meta-item">📞 {phone}</span>}
              </div>
            </div>
          </div>

          {skills.length > 0 && (
            <div className="port-section">
              <h2 className="port-section-title">Skills</h2>
              <div className="skills-wrap">
                {skills.map((s, i) => <span key={i} className="skill-tag">{s}</span>)}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div className="port-section">
              <h2 className="port-section-title">Projects</h2>
              <div className="projects-grid">
                {projects.map((p, i) => (
                  <div key={i} className="project-card">
                    <div className="project-name">{p.name}</div>
                    <div className="project-desc">{p.desc}</div>
                    {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="project-link">View Project →</a>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {(github || linkedin || twitter || website) && (
            <div className="port-section">
              <h2 className="port-section-title">Find me on</h2>
              <div className="social-wrap">
                {github && <a href={github} target="_blank" rel="noreferrer" className="social-btn">GitHub</a>}
                {linkedin && <a href={linkedin} target="_blank" rel="noreferrer" className="social-btn">LinkedIn</a>}
                {twitter && <a href={twitter} target="_blank" rel="noreferrer" className="social-btn">Twitter / X</a>}
                {website && <a href={website} target="_blank" rel="noreferrer" className="social-btn">Website</a>}
              </div>
            </div>
          )}

          <div className="port-contact">
            <div>
              <h2 className="contact-heading">Let's work together</h2>
              <p className="contact-sub">Open for opportunities & collaborations</p>
            </div>
            {email && <a href={`mailto:${email}`} className="contact-btn">Get in touch →</a>}
          </div>

        </div>

        {/* Published banner */}
        {published && (
          <div className="published-banner">
            <span>🎉</span>
            <div>
              <div className="published-text">Portfolio Published Successfully!</div>
              <div className="published-link">{shareLink}</div>
            </div>
            <button
              className="bar-btn copied"
              onClick={handleCopy}
              style={{ padding: "6px 14px", fontSize: "12px" }}
            >
              {copied ? "✓ Copied" : "Copy"}
            </button>
          </div>
        )}

      </div>
    </>
  )
}

export default Preview;