import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { profile } from "../data/profile";
import { ThemeToggle } from "./ThemeToggle";

export function MobileMenu({ isOpen, onClose, theme, onToggleTheme }) {
  const navLinks = [
    { label: "ABOUT", href: "#about", desc: "Background & Philosophy" },
    { label: "PROJECTS", href: "#projects", desc: "Case Studies & Work" },
    { label: "SKILLS", href: "#skills", desc: "Technical Competencies" },
    { label: "JOURNEY", href: "#journey", desc: "Education & Milestones" },
    { label: "FOCUS", href: "#focus", desc: "Current Aspirations" },
    { label: "CONTACT", href: "#contact", desc: "Get In Touch" },
  ];

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="mobile-menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className="mobile-menu-panel"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-menu-header">
              <div>
                <span className="mobile-menu-title">{profile.name}</span>
                <span className="mobile-menu-badge">{profile.specialization}</span>
              </div>
              <div className="mobile-header-actions">
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                <button
                  type="button"
                  className="mobile-close-btn"
                  onClick={onClose}
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <nav className="mobile-menu-links">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="mobile-menu-item"
                  onClick={onClose}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                >
                  <span className="mobile-menu-index">0{idx + 1}</span>
                  <div className="mobile-menu-text">
                    <strong className="mobile-menu-label">{link.label}</strong>
                    <span className="mobile-menu-desc">{link.desc}</span>
                  </div>
                </motion.a>
              ))}
            </nav>

            <div className="mobile-menu-footer">
              <p className="mobile-menu-footer-tag">LET'S CONNECT</p>
              <div className="mobile-social-row">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="mobile-social-icon"
                >
                  <Github size={18} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="mobile-social-icon"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send Email"
                  className="mobile-social-icon"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;
