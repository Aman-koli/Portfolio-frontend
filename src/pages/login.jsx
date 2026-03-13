import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("http://127.0.0.1:8000/api/user/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.message) {
      // ✅ email aur plan save karo
      localStorage.setItem("email", email)
      localStorage.setItem("plan", data.plan)
      localStorage.setItem("username", data.username)
      navigate("/questions");
    } else {
      alert(data.error);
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
          padding: "48px 50px 42px",
          width: "100%",
          maxWidth: "480px",
          boxShadow: "0 16px 56px rgba(0,0,0,0.12)",
          border: "1px solid #e8e8e8",
        }}>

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
            Welcome Back
          </h1>
          <p style={{ textAlign: "center", fontSize: "14px", color: "#999", marginBottom: "34px" }}>
            Login to your account
          </p>

          <form onSubmit={handleLogin}>

            <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "7px" }}>
              Email Address
            </label>
            <div style={{ position: "relative", marginBottom: "20px" }}>
              <span style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", color: "#bbb", display: "flex" }}>
                <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <input type="email" placeholder="Enter your email" style={inputStyle("email")}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused("email")} onBlur={() => setFocused("")} />
            </div>

            <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "7px" }}>
              Password
            </label>
            <div style={{ position: "relative", marginBottom: "10px" }}>
              <span style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", color: "#bbb", display: "flex" }}>
                <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <input type="password" placeholder="Enter your password" style={inputStyle("password")}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused("password")} onBlur={() => setFocused("")} />
            </div>

            <div style={{ textAlign: "right", marginBottom: "26px" }}>
              <Link to="/forgot-password" style={{ fontSize: "12px", color: "#888", textDecoration: "none", cursor: "pointer" }}>
                Forgot password?
              </Link>
            </div>

            <button type="submit"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              style={{
                width: "100%",
                padding: "15px",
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
              Login →
            </button>
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "22px 0 18px" }}>
            <div style={{ flex: 1, height: "1px", background: "#eee" }} />
            <span style={{ fontSize: "11px", color: "#ccc" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "#eee" }} />
          </div>

          <p style={{ textAlign: "center", fontSize: "13px", color: "#999", marginBottom: "12px" }}>
            Don't have an account?{" "}
            <Link to="/signup" style={{ color: "#111", fontWeight: "600", textDecoration: "none" }}>Sign Up</Link>
          </p>

          <p style={{ textAlign: "center", fontSize: "11px", color: "#bbb" }}>
            By logging in, you agree to our{" "}
            <span style={{ color: "#555", cursor: "pointer" }}>Terms</span> &{" "}
            <span style={{ color: "#555", cursor: "pointer" }}>Privacy Policy</span>
          </p>

        </div>
      </div>
    </>
  );
}

export default Login;