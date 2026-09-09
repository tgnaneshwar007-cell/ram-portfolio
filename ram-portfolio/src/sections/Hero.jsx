import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Terminal, ArrowRight, Sparkles, BrainCircuit, Code2, GraduationCap } from "lucide-react";
import ramTransparent from "../assets/ram-transparent.png";
import { profile } from "../data/profile";
import { Button } from "../components/Button";

export function Hero() {
  return (
    <section className="hero-section hero-centered" id="home" aria-label="Hero Introduction">
      <div className="hero-container-centered">
        {/* Top Header Group */}
        <div className="hero-top-group">
          {/* Status Badge */}
          <motion.div
            className="hero-badge neu-pill"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge-pulse-dot" aria-hidden="true" />
            <span className="badge-text">{profile.statusBadge}</span>
          </motion.div>

          {/* Subtitle / Role Tag */}
          <motion.p
            className="hero-role"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <Terminal size={14} className="role-terminal-icon" aria-hidden="true" />
            <span>{profile.subHeadline}</span>
            <span className="hero-role-divider">•</span>
            <span className="hero-role-spec">{profile.specialization}</span>
          </motion.p>

          {/* Massive Cinematic Name */}
          <motion.h1
            className="hero-name-centered"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            RAM <span className="hero-name-accent">KUMAR</span>
          </motion.h1>
        </div>

        {/* Center: Real Photo Cutout on Neumorphic Glass Pedestal */}
        <motion.div
          className="hero-center-stage"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          {/* Ambient Lighting & Glow Halos */}
          <div className="hero-pedestal-glow" aria-hidden="true" />
          <div className="hero-pedestal-glow-secondary" aria-hidden="true" />

          {/* Floating Glass Chips Around the Photo */}
          <motion.div
            className="floating-chip chip-tl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <BrainCircuit size={14} className="chip-icon red-icon" />
            <span>AI & ML DEVELOPER</span>
          </motion.div>

          <motion.div
            className="floating-chip chip-tr"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Code2 size={14} className="chip-icon red-icon" />
            <span>PYTHON · GENERATIVE AI</span>
          </motion.div>

          <motion.div
            className="floating-chip chip-bl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <GraduationCap size={14} className="chip-icon red-icon" />
            <span>B.TECH (2023 — 2027)</span>
          </motion.div>

          <motion.div
            className="floating-chip chip-br"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <Sparkles size={14} className="chip-icon red-icon" />
            <span>CAMPUS READY</span>
          </motion.div>

          {/* Glassmorphic Capsule & Pedestal */}
          <div className="pedestal-capsule">
            {/* Cutout Photo without Yellow Background */}
            <div className="pedestal-image-container">
              <img
                src={ramTransparent}
                alt="Ram Kumar — AI & ML Developer and Final-Year B.Tech Student"
                className="hero-cutout-img"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            {/* Frosted Glass Bottom Overlay Bar */}
            <div className="pedestal-bottom-glass">
              <div className="pedestal-glass-inner">
                <span className="glass-inner-name">RAM KUMAR</span>
                <span className="glass-inner-dot" />
                <span className="glass-inner-sub">FINAL-YEAR AIML</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Tagline & Actions */}
        <div className="hero-bottom-group">
          <motion.p
            className="hero-tagline-centered"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero-actions-centered"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              icon={ArrowRight}
              aria-label="View Projects Section"
            >
              VIEW PROJECTS
            </Button>
            <Button
              href="#about"
              variant="secondary"
              size="lg"
              aria-label="Learn More About Ram Kumar"
            >
              ABOUT ME
            </Button>
          </motion.div>

          {/* Snapshot Metrics Bar */}
          <motion.div
            className="hero-stats-centered"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.8 }}
          >
            <div className="stat-pill-neu">
              <span className="stat-pill-label">DEGREE</span>
              <strong className="stat-pill-value">B.Tech CSE (AIML)</strong>
            </div>
            <div className="stat-pill-neu">
              <span className="stat-pill-label">TIMELINE</span>
              <strong className="stat-pill-value">2023 — 2027</strong>
            </div>
            <div className="stat-pill-neu">
              <span className="stat-pill-label">LOCATION</span>
              <strong className="stat-pill-value">{profile.location}</strong>
            </div>
            <div className="stat-pill-neu">
              <span className="stat-pill-label">STATUS</span>
              <strong className="stat-pill-value">Placement Ready</strong>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Prompt */}
      <motion.a
        href="#about"
        className="hero-scroll-indicator"
        aria-label="Scroll down to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span className="scroll-text">EXPLORE</span>
        <ArrowDown size={14} className="scroll-icon-animated" />
      </motion.a>
    </section>
  );
}

export default Hero;
