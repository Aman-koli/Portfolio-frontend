import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    const res = await fetch("http://127.0.0.1:8000/api/user/signup/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await res.json();
    if (data.message) {
      alert("Signup successful");
      navigate("/login");
    } else {
      alert(data.error);
    }
  };

  const inputStyle = (name) => ({
    width: "100%",
    padding: "12px 16px 12px 44px",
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
      {/* Global style to kill ALL scroll */}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; overflow: hidden; }
      `}</style>

      <div style={{
        position: "fixed",
        inset: 0,
        background: "#f4f4f4",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}>
        <div style={{
          background: "#ffffff",
          borderRadius: "22px",
          padding: "44px 48px 38px",
          width: "100%",
          maxWidth: "480px",
          boxShadow: "0 16px 56px rgba(0,0,0,0.12)",
          border: "1px solid #e8e8e8",
        }}>

          {/* Icon */}
          <div style={{
            width: "54px", height: "54px",
            background: "#111",
            borderRadius: "14px",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
          }}>
            <svg width="26" height="26" fill="none" stroke="#fff" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>

          <h1 style={{ textAlign: "center", fontSize: "24px", fontWeight: "700", color: "#111", marginBottom: "5px", letterSpacing: "-0.3px" }}>
            Create Account
          </h1>
          <p style={{ textAlign: "center", fontSize: "13px", color: "#999", marginBottom: "28px" }}>
            Sign up to get started today
          </p>

          <form onSubmit={handleSignup}>

            {/* Username */}
            <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>
              Username
            </label>
            <div style={{ position: "relative", marginBottom: "16px" }}>
              <span style={{ position: "absolute", top: "50%", left: "14px", transform: "translateY(-50%)", color: "#bbb", display: "flex" }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </span>
              <input type="text" placeholder="Enter your username" style={inputStyle("username")}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={() => setFocused("username")} onBlur={() => setFocused("")} />
            </div>

            {/* Email */}
            <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>
              Email Address
            </label>
            <div style={{ position: "relative", marginBottom: "16px" }}>
              <span style={{ position: "absolute", top: "50%", left: "14px", transform: "translateY(-50%)", color: "#bbb", display: "flex" }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <input type="email" placeholder="Enter your email" style={inputStyle("email")}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused("email")} onBlur={() => setFocused("")} />
            </div>

            {/* Password */}
            <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>
              Password
            </label>
            <div style={{ position: "relative", marginBottom: "24px" }}>
              <span style={{ position: "absolute", top: "50%", left: "14px", transform: "translateY(-50%)", color: "#bbb", display: "flex" }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <input type="password" placeholder="Create a strong password" style={inputStyle("password")}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused("password")} onBlur={() => setFocused("")} />
            </div>

            {/* Button */}
            <button type="submit"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              style={{
                width: "100%",
                padding: "14px",
                background: hovering ? "#222" : "#111",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                fontSize: "13px",
                fontWeight: "600",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: hovering ? "0 10px 28px rgba(0,0,0,0.28)" : "0 4px 16px rgba(0,0,0,0.15)",
                transform: hovering ? "translateY(-1px)" : "translateY(0)",
                transition: "all 0.2s",
                fontFamily: "inherit",
              }}>
              Create Account →
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "20px 0 16px" }}>
            <div style={{ flex: 1, height: "1px", background: "#eee" }} />
            <span style={{ fontSize: "11px", color: "#ccc" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "#eee" }} />
          </div>

          <p style={{ textAlign: "center", fontSize: "13px", color: "#999", marginBottom: "10px" }}>
            Already have an account?{" "}
            <a href="/" style={{ color: "#111", fontWeight: "600", textDecoration: "none" }}>Login</a>
          </p>

          <p style={{ textAlign: "center", fontSize: "11px", color: "#bbb" }}>
            By signing up, you agree to our{" "}
            <span style={{ color: "#555", cursor: "pointer" }}>Terms</span> &{" "}
            <span style={{ color: "#555", cursor: "pointer" }}>Privacy Policy</span>
          </p>

        </div>
      </div>
    </>
  );
}

export default Signup;