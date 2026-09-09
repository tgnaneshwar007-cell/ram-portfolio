import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2, ArrowUpRight, Copy, Check } from "lucide-react";
import { Github, Linkedin } from "../components/Icons";
import { profile } from "../data/profile";
import { SectionHeader } from "../components/SectionHeader";
import { Button } from "../components/Button";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger user's default email client with prepopulated message
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section className="contact-section section-padding" id="contact" aria-label="Contact">
      <div className="section-container">
        <SectionHeader
          number="06"
          label="GET IN TOUCH"
          title={
            <>
              LET'S BUILD SOMETHING
              <br />
              <span className="accent-red-text">MEANINGFUL.</span>
            </>
          }
          subtitle="Actively exploring campus placement opportunities, software engineering roles, and AI/ML collaborations. Reach out directly."
        />

        <div className="contact-grid">
          {/* Left Column: Direct Links & Info Cards */}
          <motion.div
            className="contact-info-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <p className="contact-lead-text">
              Whether you are a recruiter discussing upcoming campus recruitment drives, an engineer sharing project feedback, or a student wanting to collaborate—my inbox is always open.
            </p>

            <div className="contact-cards-stack">
              {/* Email Card */}
              <div className="contact-card">
                <div className="contact-card-icon-bubble">
                  <Mail size={20} className="red-icon" />
                </div>
                <div className="contact-card-info">
                  <span className="contact-card-label">EMAIL ADDRESS</span>
                  <a href={`mailto:${profile.email}`} className="contact-card-value">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy to clipboard"
                >
                  {copiedEmail ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card contact-card-interactive"
                aria-label="Visit Ram Kumar's GitHub profile"
              >
                <div className="contact-card-icon-bubble">
                  <Github size={20} className="red-icon" />
                </div>
                <div className="contact-card-info">
                  <span className="contact-card-label">GITHUB REPOSITORY</span>
                  <span className="contact-card-value">github.com/ramkumar</span>
                </div>
                <ArrowUpRight size={18} className="contact-card-arrow" />
              </a>

              {/* LinkedIn Card */}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card contact-card-interactive"
                aria-label="Visit Ram Kumar's LinkedIn profile"
              >
                <div className="contact-card-icon-bubble">
                  <Linkedin size={20} className="red-icon" />
                </div>
                <div className="contact-card-info">
                  <span className="contact-card-label">LINKEDIN PROFILE</span>
                  <span className="contact-card-value">linkedin.com/in/ramkumar</span>
                </div>
                <ArrowUpRight size={18} className="contact-card-arrow" />
              </a>

              {/* Location Card */}
              <div className="contact-card">
                <div className="contact-card-icon-bubble">
                  <MapPin size={20} className="red-icon" />
                </div>
                <div className="contact-card-info">
                  <span className="contact-card-label">BASE LOCATION</span>
                  <span className="contact-card-value">{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Direct Message Form */}
          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="contact-form-glass-card">
              <h3 className="form-card-title">SEND A DIRECT MESSAGE</h3>
              <p className="form-card-subtitle">
                This will automatically draft a formatted email directly to my inbox.
              </p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Johnson"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="e.g. alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell me about your team, placement opportunity, or project idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-textarea"
                  />
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  icon={Send}
                  className="w-full"
                  onClick={handleSubmit}
                >
                  {isSubmitted ? "Opening Email..." : "Send Message"}
                </Button>

                {isSubmitted && (
                  <div className="form-success-toast">
                    <CheckCircle2 size={16} className="text-success" />
                    <span>Email client opened! You can also copy my email directly.</span>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
