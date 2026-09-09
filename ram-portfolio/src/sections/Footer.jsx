import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { Github, Linkedin } from "../components/Icons";
import { profile } from "../data/profile";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrapper" aria-label="Footer">
      <div className="footer-container">
        <div className="footer-top-row">
          <div className="footer-brand">
            <span className="footer-name">{profile.name.toUpperCase()}</span>
            <p className="footer-desc">
              {profile.education} • {profile.specialization}
            </p>
          </div>

          <button
            type="button"
            className="footer-back-to-top"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp size={16} />
          </button>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom-row">
          <p className="footer-copy">
            © {currentYear} {profile.name}. Built with React, Vite & Framer Motion.
          </p>

          <div className="footer-social-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="footer-social-link"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="footer-social-link"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Ram Kumar"
              className="footer-social-link"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
