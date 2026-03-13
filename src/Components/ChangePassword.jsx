// ChangePassword.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [focused, setFocused] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", success: false });
  const navigate = useNavigate();

  const handleChange = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("http://127.0.0.1:8000/api/user/change-password/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": document.cookie.replace(/(?:(?:^|.*;\s*)csrftoken\s*=\s*([^;]*).*$)|^.*$/, "$1"),
      },
      credentials: "include",
      body: JSON.stringify({ old_password: oldPassword, new_password: newPassword }),
    });
    const data = await res.json();
    setLoading(false);
    if (data.message) {
      setMessage({ text: "Password changed successfully!", success: true });
      setTimeout(() => navigate("/login"), 2000);
    } else {
      setMessage({ text: data.error, success: false });
    }
  };

  const inputStyle = (name) => ({
    width: "100%",
    padding: "13px 16px 13px 46px",
    background: focused === name ? "#fff" : "#f9f9f9",
    border: `1.5px solid ${focused === name ? "#555" : "#e0e0e0"}`,
    borderRadius: "10px",
    fontSize: "14px",
    color: "#1a1a1a",
    outline: "none",
    boxSizing: "border-box",
    boxShadow: focused === name ? "0 0 0 3px rgba(0,0,0,0.07)" : "none",
    transition: "all 0.2s",
    fontFamily: "inherit",
  });

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; overflow: hidden; }
      `}</style>

      <div style={{
        position: "fixed", inset: 0,
        background: "#f4f4f4",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}>
        <div style={{
          background: "#fff",
          borderRadius: "22px",
          padding: "48px 50px 42px",
          width: "100%",
          maxWidth: "480px",
          boxShadow: "0 16px 56px rgba(0,0,0,0.12)",
          border: "1px solid #e8e8e8",
        }}>

          {/* Icon */}
          <div style={{
            width: "60px", height: "60px",
            background: "#111",
            borderRadius: "16px",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px",
          }}>
            <svg width="28" height="28" fill="none" stroke="#fff" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>

          <h1 style={{ textAlign: "center", fontSize: "26px", fontWeight: "700", color: "#111", marginBottom: "6px", letterSpacing: "-0.3px" }}>
            Change Password
          </h1>
          <p style={{ textAlign: "center", fontSize: "14px", color: "#999", marginBottom: "34px" }}>
            Update your current account password
          </p>

          <form onSubmit={handleChange}>
            <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "7px" }}>
              Old Password
            </label>
            <div style={{ position: "relative", marginBottom: "20px" }}>
              <span style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", color: "#bbb", display: "flex" }}>
                <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <input type="password" placeholder="Enter old password" style={inputStyle("oldpass")}
                value={oldPassword} onChange={(e) => setOldPassword(e.target.value)}
                onFocus={() => setFocused("oldpass")} onBlur={() => setFocused("")} required />
            </div>

            <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "7px" }}>
              New Password
            </label>
            <div style={{ position: "relative", marginBottom: "26px" }}>
              <span style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", color: "#bbb", display: "flex" }}>
                <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <input type="password" placeholder="Enter new password" style={inputStyle("newpass")}
                value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                onFocus={() => setFocused("newpass")} onBlur={() => setFocused("")} required />
            </div>

            <button type="submit" style={{
              width: "100%", padding: "15px",
              background: loading ? "#555" : "#111",
              color: "#fff", border: "none",
              borderRadius: "10px", fontSize: "13px", fontWeight: "600",
              letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)", transition: "all 0.2s", fontFamily: "inherit",
            }}>
              {loading ? "Updating..." : "Change Password →"}
            </button>
          </form>

          {message.text && (
            <div style={{
              marginTop: "18px", padding: "12px 16px", borderRadius: "10px",
              background: message.success ? "#f0fdf4" : "#fff1f1",
              border: `1px solid ${message.success ? "#bbf7d0" : "#fecaca"}`,
              fontSize: "13px", color: message.success ? "#166534" : "#991b1b",
              textAlign: "center", fontWeight: "500",
            }}>
              {message.success ? "✓ " : "✕ "}{message.text}
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "22px 0 18px" }}>
            <div style={{ flex: 1, height: "1px", background: "#eee" }} />
            <span style={{ fontSize: "11px", color: "#ccc" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "#eee" }} />
          </div>

          <p style={{ textAlign: "center", fontSize: "13px", color: "#999" }}>
            Back to{" "}
            <a href="/login" style={{ color: "#111", fontWeight: "600", textDecoration: "none" }}>Login</a>
          </p>

        </div>
      </div>
    </>
  );
}

export default ChangePassword;