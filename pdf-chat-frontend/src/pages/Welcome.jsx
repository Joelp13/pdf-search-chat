import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";
import heroImage from "../assets/hero.svg";

export default function Welcome() {
  const sectionsRef = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="welcome-wrapper">
      {/* LEFT CONTENT */}
      <div className="welcome-content">
        {/* HERO */}
        <section
          id="home"
          className="hero fade-section"
          ref={(el) => (sectionsRef.current[0] = el)}
        >
          <h1>WELCOME</h1>
          <h2>PDF SEARCH & CHAT</h2>
          <p>
            Upload PDFs and search inside them instantly. Fast, secure, and
            user-friendly document search.
          </p>

          {/* CONTINUE → REGISTER */}
          <button
            className="continue-btn"
            onClick={() => navigate("/register")}
          >
            Continue
          </button>
        </section>

        <div className="divider" />

        {/* ABOUT */}
        <section
          id="about"
          className="section fade-section"
          ref={(el) => (sectionsRef.current[1] = el)}
        >
          <h2>About</h2>
          <p>
            PDF Search & Chat helps you upload documents and instantly search
            inside them using a secure backend powered by FastAPI and MongoDB.
          </p>
        </section>

        <div className="divider" />

        {/* SERVICES */}
        <section
          id="services"
          className="section fade-section"
          ref={(el) => (sectionsRef.current[2] = el)}
        >
          <h2>Services</h2>
          <ul>
            <li>PDF Upload</li>
            <li>Document Search</li>
            <li>User Authentication</li>
            <li>Secure Storage</li>
          </ul>
        </section>

        <div className="divider" />

        {/* CONTACT */}
        <section
          id="contact"
          className="section fade-section"
          ref={(el) => (sectionsRef.current[3] = el)}
        >
          <h2>Contact</h2>
          <p>Email: support@pdfchat.com</p>
        </section>
      </div>

      {/* RIGHT IMAGE */}
      <div className="welcome-image">
        <img src={heroImage} alt="Hero Illustration" />
      </div>
    </div>
  );
}
