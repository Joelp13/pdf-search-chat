import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css"; // reuse same styles as Register
import loginIllustration from "../assets/hero.svg";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.detail || "Login failed");
        return;
      }

      // ✅ SAVE TOKEN
      localStorage.setItem("token", data.access_token);

      alert("Login successful 🎉");
      navigate("/dashboard");
    } catch (error) {
      alert("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      {/* LEFT IMAGE */}
      <div className="register-left">
        <img src={loginIllustration} alt="Login Illustration" />
      </div>

      {/* RIGHT FORM */}
      <div className="register-right">
        <div className="register-card">
          <h1>Welcome Back 👋</h1>
          <p className="subtitle">Login to your account</p>

          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="register-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="login-text">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/register")}>Sign Up</span>
          </p>
        </div>
      </div>
    </div>
  );
}
