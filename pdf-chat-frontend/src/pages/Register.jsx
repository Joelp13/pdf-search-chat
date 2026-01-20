import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import signupIllustration from "../assets/hero.svg";

export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8080/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.detail || "Registration failed");
        return;
      }

      // ✅ SUCCESS → GO TO LOGIN
      alert("Registration successful! Please login.");
      navigate("/login");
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
        <img src={signupIllustration} alt="Signup Illustration" />
      </div>

      {/* RIGHT FORM */}
      <div className="register-right">
        <div className="register-card">
          <h1>Welcome 👋</h1>
          <p className="subtitle">Create your account</p>

          <form onSubmit={handleRegister}>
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
              placeholder="Create password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="register-btn" disabled={loading}>
              {loading ? "Creating account..." : "Sign Up"}
            </button>
          </form>

          <p className="login-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
          </p>
        </div>
      </div>
    </div>
  );
}
