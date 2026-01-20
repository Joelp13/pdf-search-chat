import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const sections = ["home", "about", "services", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-50% 0px -40% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    navigate("/"); // 🔁 back to Welcome
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div
        className="nav-left"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        LOGOME
      </div>

      {/* NAV LINKS */}
      <ul className="nav-links">
        {sections.map((item) => (
          <li key={item}>
            <a
              href={`#${item}`}
              className={active === item ? "active" : ""}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          </li>
        ))}
      </ul>

      {/* AUTH BUTTON */}
      {!token ? (
        <button
          className="signup-btn"
          onClick={() => navigate("/register")}
        >
          Sign Up
        </button>
      ) : (
        <button
          className="signout-btn"
          onClick={handleSignOut}
        >
          Sign Out
        </button>
      )}
    </nav>
  );
}
