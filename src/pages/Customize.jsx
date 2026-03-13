import { useState, useRef } from "react"
import { useNavigate } from "react-router-dom"

function Customize() {
  const navigate = useNavigate()
  const template = localStorage.getItem("template") || "minimal"

  const [panelTab, setPanelTab] = useState("content")
  const [activeSection, setActiveSection] = useState("hero")
  const [panelOpen, setPanelOpen] = useState(true)
  const [dragging, setDragging] = useState(null)
  const dragOver = useRef(null)

  const [design, setDesign] = useState({
    fontFamily: "DM Sans",
    accentColor: "#6366f1",
    bgColor: "#ffffff",
    textColor: "#111111",
    borderRadius: "12",
  })

  const [sections, setSections] = useState([
    { id: "hero", label: "Hero", icon: "✦", visible: true },
    { id: "skills", label: "Skills", icon: "⚡", visible: true },
    { id: "projects", label: "Projects", icon: "🚀", visible: true },
    { id: "social", label: "Social", icon: "🔗", visible: true },
    { id: "contact", label: "Contact", icon: "✉️", visible: true },
  ])

  const [form, setForm] = useState({
    name: "", title: "", bio: "", email: "", phone: "", location: "",
    github: "", linkedin: "", twitter: "", website: "",
    photoPreview: null, photo: null,
    skills: ["React", "Figma", "Node.js"],
    projects: [{ name: "My Project", desc: "A cool project I built.", link: "" }],
  })

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }))
  const updateDesign = (key, val) => setDesign(prev => ({ ...prev, [key]: val }))

  const addSkill = () => setForm(prev => ({ ...prev, skills: [...prev.skills, ""] }))
  const updateSkill = (i, val) => { const s = [...form.skills]; s[i] = val; setForm(prev => ({ ...prev, skills: s })) }
  const removeSkill = (i) => setForm(prev => ({ ...prev, skills: prev.skills.filter((_, idx) => idx !== i) }))

  const addProject = () => setForm(prev => ({ ...prev, projects: [...prev.projects, { name: "", desc: "", link: "" }] }))
  const updateProject = (i, key, val) => { const p = [...form.projects]; p[i][key] = val; setForm(prev => ({ ...prev, projects: p })) }
  const removeProject = (i) => setForm(prev => ({ ...prev, projects: prev.projects.filter((_, idx) => idx !== i) }))

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => update("photoPreview", reader.result)
    reader.readAsDataURL(file)
    update("photo", file)
  }

  const handlePreview = () => {
    localStorage.setItem("portfolioData", JSON.stringify({ ...form, design, sections }))
    navigate("/preview")
  }

  // Drag & drop sections
  const handleDragStart = (i) => setDragging(i)
  const handleDragEnter = (i) => { dragOver.current = i }
  const handleDragEnd = () => {
    if (dragging === null || dragOver.current === null || dragging === dragOver.current) {
      setDragging(null); dragOver.current = null; return
    }
    const newSections = [...sections]
    const dragItem = newSections.splice(dragging, 1)[0]
    newSections.splice(dragOver.current, 0, dragItem)
    setSections(newSections)
    setDragging(null); dragOver.current = null
  }

  const toggleSection = (id) => setSections(prev => prev.map(s => s.id === id ? { ...s, visible: !s.visible } : s))

  const fonts = ["DM Sans", "Inter", "Poppins", "Playfair Display", "Space Grotesk", "Syne"]
  const colors = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#3b82f6", "#ec4899", "#8b5cf6", "#14b8a6", "#f97316", "#ffffff", "#111111"]

  const visibleSections = sections.filter(s => s.visible)

  const t = {
    bg: design.bgColor,
    text: design.textColor,
    accent: design.accentColor,
    subtext: design.textColor + "88",
    border: design.textColor + "15",
    cardBg: design.textColor + "08",
    font: design.fontFamily,
    radius: design.borderRadius + "px",
  }

  const isDark = design.bgColor === "#111111" || design.bgColor === "#0a0a0a" || design.bgColor === "#1a1a2e"

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&family=DM+Serif+Display&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; overflow: hidden; background: #0f0f0f; }

        /* ── Top Bar ── */
        .ez-topbar {
          position: fixed; top: 0; left: 0; right: 0; height: 52px; z-index: 1000;
          background: #111111; border-bottom: 1px solid rgba(255,255,255,0.07);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 20px; gap: 12px;
        }
        .ez-topbar-left { display: flex; align-items: center; gap: 12px; }
        .ez-logo { width: 30px; height: 30px; background: #fff; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 800; color: #000; font-family: 'DM Sans', sans-serif; }
        .ez-title { font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.7); font-family: 'DM Sans', sans-serif; }
        .ez-divider-v { width: 1px; height: 20px; background: rgba(255,255,255,0.1); }
        .ez-template-pill { font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.35); padding: 4px 10px; border-radius: 99px; font-family: 'DM Sans', sans-serif; }
        .ez-topbar-right { display: flex; align-items: center; gap: 8px; }
        .ez-btn-ghost { padding: 7px 16px; background: transparent; color: rgba(255,255,255,0.4); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; font-size: 12px; font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
        .ez-btn-ghost:hover { border-color: rgba(255,255,255,0.25); color: rgba(255,255,255,0.8); }
        .ez-btn-primary { padding: 7px 18px; background: #ffffff; color: #0a0a0a; border: none; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
        .ez-btn-primary:hover { background: #e8e8e8; transform: translateY(-1px); }
        .ez-panel-toggle { padding: 7px 14px; background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; font-size: 12px; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
        .ez-panel-toggle:hover { background: rgba(255,255,255,0.1); color: #fff; }

        /* ── Canvas ── */
        .ez-canvas {
          position: fixed; inset: 52px 0 0 0;
          background: #1a1a1a;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .ez-preview-frame {
          width: 100%; height: 100%;
          overflow-y: auto;
          background: ${t.bg};
          font-family: '${t.font}', sans-serif;
        }
        .ez-preview-frame::-webkit-scrollbar { width: 4px; }
        .ez-preview-frame::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.15); border-radius: 99px; }

        /* ── Floating Panel ── */
        .ez-panel {
          position: fixed; top: 64px; right: 12px; bottom: 12px;
          width: 320px; z-index: 900;
          background: #161616;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          display: flex; flex-direction: column;
          box-shadow: 0 24px 60px rgba(0,0,0,0.5);
          transition: transform 0.3s ease, opacity 0.3s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .ez-panel.hidden { transform: translateX(340px); opacity: 0; pointer-events: none; }

        .ez-panel-header {
          padding: 14px 16px 0;
          flex-shrink: 0;
        }
        .ez-panel-tabs {
          display: flex; gap: 2px;
          background: rgba(255,255,255,0.04);
          padding: 3px; border-radius: 10px;
        }
        .ez-panel-tab {
          flex: 1; padding: 7px 8px;
          font-size: 11px; font-weight: 600;
          color: rgba(255,255,255,0.3);
          border: none; background: transparent;
          border-radius: 8px; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.18s;
          letter-spacing: 0.3px;
        }
        .ez-panel-tab.active { background: #2a2a2a; color: #ffffff; }

        .ez-panel-body {
          flex: 1; overflow-y: auto; padding: 16px;
        }
        .ez-panel-body::-webkit-scrollbar { width: 3px; }
        .ez-panel-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 99px; }

        /* Panel sections */
        .ep-section { margin-bottom: 20px; }
        .ep-section-title {
          font-size: 10px; font-weight: 700; letter-spacing: 2px;
          text-transform: uppercase; color: rgba(255,255,255,0.2);
          margin-bottom: 10px;
        }

        /* Section nav buttons */
        .ep-sec-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 9px 12px; border-radius: 9px;
          cursor: pointer; transition: all 0.15s;
          margin-bottom: 3px;
          border: 1px solid transparent;
        }
        .ep-sec-btn:hover { background: rgba(255,255,255,0.04); }
        .ep-sec-btn.active { background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.1); }
        .ep-sec-icon { font-size: 14px; width: 18px; text-align: center; }
        .ep-sec-label { font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.6); flex: 1; }
        .ep-sec-btn.active .ep-sec-label { color: #ffffff; }
        .ep-sec-drag { cursor: grab; color: rgba(255,255,255,0.15); font-size: 12px; }
        .ep-sec-toggle { width: 28px; height: 16px; border-radius: 99px; border: none; cursor: pointer; transition: all 0.2s; position: relative; flex-shrink: 0; }
        .ep-sec-toggle.on { background: #4ade80; }
        .ep-sec-toggle.off { background: rgba(255,255,255,0.1); }
        .ep-sec-toggle::after { content: ''; position: absolute; top: 2px; width: 12px; height: 12px; background: white; border-radius: 50%; transition: left 0.2s; }
        .ep-sec-toggle.on::after { left: 14px; }
        .ep-sec-toggle.off::after { left: 2px; }

        /* Form fields */
        .ep-field { margin-bottom: 12px; }
        .ep-label { display: block; font-size: 10px; font-weight: 600; color: rgba(255,255,255,0.3); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 5px; }
        .ep-input {
          width: 100%; padding: 9px 12px;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px; font-size: 13px; color: #ffffff; outline: none;
          font-family: 'DM Sans', sans-serif; transition: all 0.18s;
        }
        .ep-input:focus { border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.06); }
        .ep-input::placeholder { color: rgba(255,255,255,0.15); }
        textarea.ep-input { resize: vertical; min-height: 80px; line-height: 1.55; }

        .ep-two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

        /* Photo upload */
        .ep-photo-area {
          display: flex; align-items: center; gap: 10px;
          padding: 12px; background: rgba(255,255,255,0.03);
          border: 1px dashed rgba(255,255,255,0.1); border-radius: 10px;
          margin-bottom: 12px; cursor: pointer; transition: all 0.2s;
        }
        .ep-photo-area:hover { border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.05); }
        .ep-photo-circle { width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.06); overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
        .ep-photo-circle img { width: 100%; height: 100%; object-fit: cover; }
        .ep-photo-text { font-size: 12px; color: rgba(255,255,255,0.4); }
        .ep-photo-hint { font-size: 10px; color: rgba(255,255,255,0.2); margin-top: 2px; }

        /* Skills */
        .ep-skill-row { display: flex; gap: 6px; margin-bottom: 6px; }
        .ep-remove { width: 30px; height: 36px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 7px; color: rgba(255,255,255,0.25); font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.2s; }
        .ep-remove:hover { background: rgba(255,60,60,0.08); border-color: rgba(255,60,60,0.2); color: rgba(255,100,100,0.8); }
        .ep-add { width: 100%; padding: 9px; background: transparent; border: 1px dashed rgba(255,255,255,0.08); border-radius: 8px; color: rgba(255,255,255,0.25); font-size: 12px; font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; margin-top: 4px; }
        .ep-add:hover { border-color: rgba(255,255,255,0.18); color: rgba(255,255,255,0.5); }

        /* Project mini card */
        .ep-proj { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 12px; margin-bottom: 10px; }
        .ep-proj-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .ep-proj-num { font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.2); letter-spacing: 1px; text-transform: uppercase; }

        /* Social rows */
        .ep-social { display: flex; align-items: center; gap: 8px; padding: 9px 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 9px; margin-bottom: 7px; transition: all 0.2s; }
        .ep-social:focus-within { border-color: rgba(255,255,255,0.18); background: rgba(255,255,255,0.05); }
        .ep-social-icon { font-size: 15px; flex-shrink: 0; }
        .ep-social-inner { flex: 1; }
        .ep-social-label { font-size: 9px; font-weight: 700; color: rgba(255,255,255,0.25); letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 2px; }
        .ep-social-input { width: 100%; background: transparent; border: none; outline: none; font-size: 12px; color: #ffffff; font-family: 'DM Sans', sans-serif; }
        .ep-social-input::placeholder { color: rgba(255,255,255,0.12); }

        /* Design controls */
        .ep-color-grid { display: flex; flex-wrap: wrap; gap: 6px; }
        .ep-color-dot { width: 26px; height: 26px; border-radius: 50%; cursor: pointer; transition: transform 0.15s; border: 2px solid transparent; }
        .ep-color-dot:hover { transform: scale(1.15); }
        .ep-color-dot.selected { border-color: #fff; transform: scale(1.1); }
        .ep-custom-color { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
        .ep-custom-color input[type=color] { width: 32px; height: 32px; border: none; background: none; cursor: pointer; border-radius: 8px; }
        .ep-custom-label { font-size: 11px; color: rgba(255,255,255,0.3); }

        .ep-font-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        .ep-font-btn { padding: 9px 10px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 8px; color: rgba(255,255,255,0.4); font-size: 12px; cursor: pointer; transition: all 0.18s; text-align: center; }
        .ep-font-btn:hover { border-color: rgba(255,255,255,0.18); color: rgba(255,255,255,0.8); }
        .ep-font-btn.selected { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.25); color: #ffffff; }

        .ep-bg-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 8px; }
        .ep-bg-swatch { height: 36px; border-radius: 8px; cursor: pointer; border: 2px solid transparent; transition: all 0.18s; }
        .ep-bg-swatch:hover { transform: scale(1.05); }
        .ep-bg-swatch.selected { border-color: #6366f1; }

        .ep-slider-row { display: flex; align-items: center; gap: 10px; }
        .ep-slider { flex: 1; -webkit-appearance: none; height: 3px; background: rgba(255,255,255,0.1); border-radius: 99px; outline: none; }
        .ep-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; background: #fff; border-radius: 50%; cursor: pointer; }
        .ep-slider-val { font-size: 11px; color: rgba(255,255,255,0.3); width: 28px; text-align: right; }

        /* ── Live Portfolio Styles ── */
        .pf-nav {
          padding: 18px 60px; display: flex; align-items: center; justify-content: space-between;
          border-bottom: 1px solid ${t.border}; position: sticky; top: 0; background: ${t.bg}; z-index: 10;
        }
        .pf-nav-name { font-size: 18px; font-weight: 700; color: ${t.text}; letter-spacing: -0.3px; }
        .pf-nav-links { display: flex; gap: 24px; }
        .pf-nav-link { font-size: 13px; color: ${t.subtext}; font-weight: 500; }

        .pf-hero { padding: 72px 60px 56px; display: flex; align-items: center; gap: 40px; border-bottom: 1px solid ${t.border}; }
        .pf-photo { width: 90px; height: 90px; border-radius: 50%; background: ${t.cardBg}; border: 2px solid ${t.border}; overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 32px; flex-shrink: 0; }
        .pf-photo img { width: 100%; height: 100%; object-fit: cover; }
        .pf-name { font-size: 44px; font-weight: 700; color: ${t.text}; line-height: 1.1; margin-bottom: 6px; letter-spacing: -1px; }
        .pf-job { font-size: 16px; color: ${t.accent}; font-weight: 500; margin-bottom: 14px; }
        .pf-bio { font-size: 14px; color: ${t.subtext}; line-height: 1.7; font-weight: 300; max-width: 480px; margin-bottom: 20px; }
        .pf-meta { display: flex; gap: 16px; flex-wrap: wrap; }
        .pf-meta-item { font-size: 12px; color: ${t.subtext}; display: flex; align-items: center; gap: 4px; }

        .pf-section { padding: 48px 60px; border-bottom: 1px solid ${t.border}; }
        .pf-section-title { font-size: 22px; font-weight: 700; color: ${t.text}; margin-bottom: 24px; letter-spacing: -0.3px; }

        .pf-skills { display: flex; flex-wrap: wrap; gap: 8px; }
        .pf-skill { padding: 6px 16px; background: ${t.accent}18; color: ${t.accent}; border-radius: ${t.radius}; font-size: 13px; font-weight: 500; border: 1px solid ${t.accent}30; }

        .pf-projects { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .pf-proj { background: ${t.cardBg}; border: 1px solid ${t.border}; border-radius: ${t.radius}; padding: 20px; }
        .pf-proj-name { font-size: 15px; font-weight: 600; color: ${t.text}; margin-bottom: 6px; }
        .pf-proj-desc { font-size: 13px; color: ${t.subtext}; line-height: 1.6; font-weight: 300; margin-bottom: 12px; }
        .pf-proj-link { font-size: 12px; font-weight: 600; color: ${t.accent}; text-decoration: none; }

        .pf-socials { display: flex; gap: 10px; flex-wrap: wrap; }
        .pf-social-btn { padding: 9px 18px; background: ${t.cardBg}; border: 1px solid ${t.border}; border-radius: ${t.radius}; font-size: 13px; font-weight: 500; color: ${t.text}; text-decoration: none; }

        .pf-contact { padding: 48px 60px; display: flex; align-items: center; justify-content: space-between; }
        .pf-contact-heading { font-size: 28px; font-weight: 700; color: ${t.text}; margin-bottom: 6px; }
        .pf-contact-sub { font-size: 13px; color: ${t.subtext}; font-weight: 300; }
        .pf-contact-btn { padding: 13px 28px; background: ${t.accent}; color: #fff; border: none; border-radius: ${t.radius}; font-size: 14px; font-weight: 700; cursor: pointer; text-decoration: none; font-family: inherit; }

        .pf-empty { padding: 32px; text-align: center; color: ${t.subtext}; opacity: 0.4; font-size: 13px; font-style: italic; border: 1px dashed ${t.border}; border-radius: ${t.radius}; }
      `}</style>

      {/* ── Top Bar ── */}
      <div className="ez-topbar">
        <div className="ez-topbar-left">
          <div className="ez-logo">P</div>
          <span className="ez-title">Portfolio Editor</span>
          <div className="ez-divider-v" />
          <span className="ez-template-pill">{template}</span>
        </div>
        <div className="ez-topbar-right">
          <button className="ez-panel-toggle" onClick={() => setPanelOpen(p => !p)}>
            {panelOpen ? "Hide Panel ›" : "‹ Show Panel"}
          </button>
          <button className="ez-btn-ghost" onClick={() => navigate("/template")}>← Template</button>
          <button className="ez-btn-primary" onClick={handlePreview}>Preview & Publish →</button>
        </div>
      </div>

      {/* ── Canvas ── */}
      <div className="ez-canvas">
        <div className="ez-preview-frame" style={{ fontFamily: `'${design.fontFamily}', sans-serif`, paddingRight: panelOpen ? "344px" : "0", transition: "padding 0.3s ease" }}>

          {/* Nav */}
          <div className="pf-nav">
            <div className="pf-nav-name">{form.name || "Your Name"}</div>
            <div className="pf-nav-links">
              {visibleSections.find(s => s.id === "skills") && <span className="pf-nav-link">Skills</span>}
              {visibleSections.find(s => s.id === "projects") && <span className="pf-nav-link">Projects</span>}
              {visibleSections.find(s => s.id === "contact") && <span className="pf-nav-link">Contact</span>}
            </div>
          </div>

          {/* Sections in order */}
          {visibleSections.map(sec => {

            if (sec.id === "hero") return (
              <div key="hero" className="pf-hero">
                <div className="pf-photo">
                  {form.photoPreview ? <img src={form.photoPreview} alt="" /> : "👤"}
                </div>
                <div>
                  <div className="pf-name">{form.name || "Your Name"}</div>
                  <div className="pf-job">{form.title || "Your Job Title"}</div>
                  <div className="pf-bio">{form.bio || "Your bio will appear here. Write something about yourself..."}</div>
                  <div className="pf-meta">
                    {form.location && <span className="pf-meta-item">📍 {form.location}</span>}
                    {form.email && <span className="pf-meta-item">✉️ {form.email}</span>}
                    {form.phone && <span className="pf-meta-item">📞 {form.phone}</span>}
                  </div>
                </div>
              </div>
            )

            if (sec.id === "skills") return (
              <div key="skills" className="pf-section">
                <div className="pf-section-title">Skills</div>
                {form.skills.filter(s => s.trim()).length > 0
                  ? <div className="pf-skills">{form.skills.filter(s => s.trim()).map((s, i) => <span key={i} className="pf-skill">{s}</span>)}</div>
                  : <div className="pf-empty">Add your skills in the panel →</div>
                }
              </div>
            )

            if (sec.id === "projects") return (
              <div key="projects" className="pf-section">
                <div className="pf-section-title">Projects</div>
                {form.projects.filter(p => p.name.trim()).length > 0
                  ? <div className="pf-projects">
                      {form.projects.filter(p => p.name.trim()).map((p, i) => (
                        <div key={i} className="pf-proj">
                          <div className="pf-proj-name">{p.name}</div>
                          <div className="pf-proj-desc">{p.desc || "Project description..."}</div>
                          {p.link && <a href={p.link} className="pf-proj-link">View →</a>}
                        </div>
                      ))}
                    </div>
                  : <div className="pf-empty">Add your projects in the panel →</div>
                }
              </div>
            )

            if (sec.id === "social") return (
              <div key="social" className="pf-section">
                <div className="pf-section-title">Find me on</div>
                {[form.github, form.linkedin, form.twitter, form.website].some(Boolean)
                  ? <div className="pf-socials">
                      {form.github && <a href={form.github} className="pf-social-btn">GitHub</a>}
                      {form.linkedin && <a href={form.linkedin} className="pf-social-btn">LinkedIn</a>}
                      {form.twitter && <a href={form.twitter} className="pf-social-btn">Twitter</a>}
                      {form.website && <a href={form.website} className="pf-social-btn">Website</a>}
                    </div>
                  : <div className="pf-empty">Add social links in the panel →</div>
                }
              </div>
            )

            if (sec.id === "contact") return (
              <div key="contact" className="pf-contact">
                <div>
                  <div className="pf-contact-heading">Let's work together</div>
                  <div className="pf-contact-sub">Open for opportunities & collaborations</div>
                </div>
                {form.email && <a href={`mailto:${form.email}`} className="pf-contact-btn">Get in touch →</a>}
              </div>
            )

            return null
          })}

        </div>
      </div>

      {/* ── Floating Panel ── */}
      <div className={`ez-panel ${panelOpen ? "" : "hidden"}`}>
        <div className="ez-panel-header">
          <div className="ez-panel-tabs">
            {[
              { id: "content", label: "Content" },
              { id: "sections", label: "Sections" },
              { id: "design", label: "Design" },
            ].map(t => (
              <button key={t.id} className={`ez-panel-tab ${panelTab === t.id ? "active" : ""}`} onClick={() => setPanelTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ez-panel-body">

          {/* ── CONTENT TAB ── */}
          {panelTab === "content" && (
            <>
              {/* Section nav */}
              <div className="ep-section">
                <div className="ep-section-title">Jump to section</div>
                {sections.filter(s => s.visible).map(sec => (
                  <div
                    key={sec.id}
                    className={`ep-sec-btn ${activeSection === sec.id ? "active" : ""}`}
                    onClick={() => setActiveSection(sec.id)}
                  >
                    <span className="ep-sec-icon">{sec.icon}</span>
                    <span className="ep-sec-label">{sec.label}</span>
                    <span className="ep-sec-drag">›</span>
                  </div>
                ))}
              </div>

              {/* Hero */}
              {activeSection === "hero" && (
                <div className="ep-section">
                  <div className="ep-section-title">Hero</div>
                  <input type="file" accept="image/*" id="photo-inp" style={{ display: "none" }} onChange={handlePhoto} />
                  <label htmlFor="photo-inp">
                    <div className="ep-photo-area">
                      <div className="ep-photo-circle">
                        {form.photoPreview ? <img src={form.photoPreview} alt="" /> : "👤"}
                      </div>
                      <div>
                        <div className="ep-photo-text">Click to upload photo</div>
                        <div className="ep-photo-hint">JPG, PNG — Max 5MB</div>
                      </div>
                    </div>
                  </label>
                  <div className="ep-two">
                    <div className="ep-field">
                      <label className="ep-label">Name</label>
                      <input className="ep-input" placeholder="Aman Khan" value={form.name} onChange={e => update("name", e.target.value)} />
                    </div>
                    <div className="ep-field">
                      <label className="ep-label">Title</label>
                      <input className="ep-input" placeholder="Developer" value={form.title} onChange={e => update("title", e.target.value)} />
                    </div>
                  </div>
                  <div className="ep-field">
                    <label className="ep-label">Bio</label>
                    <textarea className="ep-input" placeholder="About you..." value={form.bio} onChange={e => update("bio", e.target.value)} />
                  </div>
                  <div className="ep-two">
                    <div className="ep-field">
                      <label className="ep-label">Email</label>
                      <input className="ep-input" placeholder="you@email.com" value={form.email} onChange={e => update("email", e.target.value)} />
                    </div>
                    <div className="ep-field">
                      <label className="ep-label">Phone</label>
                      <input className="ep-input" placeholder="+91..." value={form.phone} onChange={e => update("phone", e.target.value)} />
                    </div>
                  </div>
                  <div className="ep-field">
                    <label className="ep-label">Location</label>
                    <input className="ep-input" placeholder="Delhi, India" value={form.location} onChange={e => update("location", e.target.value)} />
                  </div>
                </div>
              )}

              {/* Skills */}
              {activeSection === "skills" && (
                <div className="ep-section">
                  <div className="ep-section-title">Skills</div>
                  {form.skills.map((skill, i) => (
                    <div className="ep-skill-row" key={i}>
                      <input className="ep-input" placeholder={`Skill ${i + 1}`} value={skill} onChange={e => updateSkill(i, e.target.value)} />
                      {form.skills.length > 1 && <button className="ep-remove" onClick={() => removeSkill(i)}>×</button>}
                    </div>
                  ))}
                  <button className="ep-add" onClick={addSkill}>+ Add Skill</button>
                </div>
              )}

              {/* Projects */}
              {activeSection === "projects" && (
                <div className="ep-section">
                  <div className="ep-section-title">Projects</div>
                  {form.projects.map((proj, i) => (
                    <div className="ep-proj" key={i}>
                      <div className="ep-proj-header">
                        <span className="ep-proj-num">Project {i + 1}</span>
                        {form.projects.length > 1 && <button className="ep-remove" onClick={() => removeProject(i)}>×</button>}
                      </div>
                      <div className="ep-field">
                        <label className="ep-label">Name</label>
                        <input className="ep-input" placeholder="Project name" value={proj.name} onChange={e => updateProject(i, "name", e.target.value)} />
                      </div>
                      <div className="ep-field">
                        <label className="ep-label">Description</label>
                        <textarea className="ep-input" placeholder="What did you build?" value={proj.desc} onChange={e => updateProject(i, "desc", e.target.value)} />
                      </div>
                      <div className="ep-field">
                        <label className="ep-label">Link</label>
                        <input className="ep-input" placeholder="https://github.com/..." value={proj.link} onChange={e => updateProject(i, "link", e.target.value)} />
                      </div>
                    </div>
                  ))}
                  <button className="ep-add" onClick={addProject}>+ Add Project</button>
                </div>
              )}

              {/* Social */}
              {activeSection === "social" && (
                <div className="ep-section">
                  <div className="ep-section-title">Social Links</div>
                  {[
                    { key: "github", label: "GitHub", icon: "🐙", ph: "github.com/username" },
                    { key: "linkedin", label: "LinkedIn", icon: "💼", ph: "linkedin.com/in/username" },
                    { key: "twitter", label: "Twitter", icon: "🐦", ph: "twitter.com/username" },
                    { key: "website", label: "Website", icon: "🌐", ph: "yourwebsite.com" },
                  ].map(s => (
                    <div className="ep-social" key={s.key}>
                      <span className="ep-social-icon">{s.icon}</span>
                      <div className="ep-social-inner">
                        <div className="ep-social-label">{s.label}</div>
                        <input className="ep-social-input" placeholder={s.ph} value={form[s.key]} onChange={e => update(s.key, e.target.value)} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Contact */}
              {activeSection === "contact" && (
                <div className="ep-section">
                  <div className="ep-section-title">Contact</div>
                  <div style={{ padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", lineHeight: "1.6" }}>
                      Contact section automatically uses your <strong style={{ color: "rgba(255,255,255,0.6)" }}>email</strong> from Hero. Make sure it's filled!
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── SECTIONS TAB ── */}
          {panelTab === "sections" && (
            <div className="ep-section">
              <div className="ep-section-title">Drag to reorder • Toggle to show/hide</div>
              {sections.map((sec, i) => (
                <div
                  key={sec.id}
                  className="ep-sec-btn"
                  draggable
                  onDragStart={() => handleDragStart(i)}
                  onDragEnter={() => handleDragEnter(i)}
                  onDragEnd={handleDragEnd}
                  onDragOver={e => e.preventDefault()}
                  style={{ opacity: dragging === i ? 0.4 : 1, cursor: "grab" }}
                >
                  <span className="ep-sec-drag" style={{ fontSize: "14px", marginRight: "4px" }}>⠿</span>
                  <span className="ep-sec-icon">{sec.icon}</span>
                  <span className="ep-sec-label">{sec.label}</span>
                  <button
                    className={`ep-sec-toggle ${sec.visible ? "on" : "off"}`}
                    onClick={e => { e.stopPropagation(); toggleSection(sec.id) }}
                  />
                </div>
              ))}
              <div style={{ marginTop: "16px", padding: "12px", background: "rgba(255,255,255,0.02)", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", lineHeight: "1.6" }}>
                  💡 Drag sections to reorder them. Toggle to show/hide on portfolio.
                </div>
              </div>
            </div>
          )}

          {/* ── DESIGN TAB ── */}
          {panelTab === "design" && (
            <>
              {/* Accent color */}
              <div className="ep-section">
                <div className="ep-section-title">Accent Color</div>
                <div className="ep-color-grid">
                  {colors.map(c => (
                    <div
                      key={c}
                      className={`ep-color-dot ${design.accentColor === c ? "selected" : ""}`}
                      style={{ background: c, border: c === "#ffffff" ? "1px solid rgba(255,255,255,0.2)" : "none" }}
                      onClick={() => updateDesign("accentColor", c)}
                    />
                  ))}
                </div>
                <div className="ep-custom-color">
                  <input type="color" value={design.accentColor} onChange={e => updateDesign("accentColor", e.target.value)} />
                  <span className="ep-custom-label">Custom color</span>
                </div>
              </div>

              {/* Background */}
              <div className="ep-section">
                <div className="ep-section-title">Background</div>
                <div className="ep-bg-grid">
                  {["#ffffff", "#f8f9fa", "#0a0a0a", "#111111", "#0f172a", "#1a0a0a", "#0a0a1a", "#faf5ff"].map(c => (
                    <div
                      key={c}
                      className={`ep-bg-swatch ${design.bgColor === c ? "selected" : ""}`}
                      style={{ background: c, border: "1px solid rgba(255,255,255,0.1)" }}
                      onClick={() => {
                        updateDesign("bgColor", c)
                        updateDesign("textColor", ["#ffffff", "#f8f9fa"].includes(c) ? "#111111" : "#ffffff")
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Font */}
              <div className="ep-section">
                <div className="ep-section-title">Font Family</div>
                <div className="ep-font-grid">
                  {fonts.map(f => (
                    <button
                      key={f}
                      className={`ep-font-btn ${design.fontFamily === f ? "selected" : ""}`}
                      style={{ fontFamily: f }}
                      onClick={() => updateDesign("fontFamily", f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Border radius */}
              <div className="ep-section">
                <div className="ep-section-title">Border Radius</div>
                <div className="ep-slider-row">
                  <input
                    type="range" min="0" max="24" value={design.borderRadius}
                    className="ep-slider"
                    onChange={e => updateDesign("borderRadius", e.target.value)}
                  />
                  <span className="ep-slider-val">{design.borderRadius}px</span>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </>
  )
}

export default Customize;