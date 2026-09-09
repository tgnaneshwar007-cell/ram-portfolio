import React from "react";
import { motion } from "framer-motion";
import { Cpu, Code2, BrainCircuit, Palette, Heart } from "lucide-react";
import { profile } from "../data/profile";
import { SectionHeader } from "../components/SectionHeader";

export function About() {
  const pillarIcons = [BrainCircuit, Code2, Cpu, Palette];

  return (
    <section className="about-section section-padding" id="about" aria-label="About Me">
      <div className="section-container">
        <SectionHeader
          number="01"
          label="ABOUT ME"
          title={
            <>
              LEARNING.
              <br />
              BUILDING.
              <br />
              <span className="accent-red-text">GROWING.</span>
            </>
          }
          subtitle="An honest look into my journey as a final-year AI & Machine Learning student preparing for a career in software and intelligent systems."
        />

        <div className="about-grid">
          {/* Main Narrative Column */}
          <motion.div
            className="about-narrative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="about-lead-text">{profile.about.lead}</p>
            <p className="about-story-text">{profile.about.story}</p>

            {/* Quick Metrics Bar */}
            <div className="about-stats-container">
              {profile.stats.map((stat, idx) => (
                <div key={idx} className="about-stat-box">
                  <span className="stat-label">{stat.label}</span>
                  <strong className="stat-value">{stat.value}</strong>
                </div>
              ))}
            </div>

            {/* Beyond Tech / Interests */}
            <div className="about-interests-box">
              <div className="interests-header">
                <Heart size={16} className="interests-icon red-icon" aria-hidden="true" />
                <span className="interests-title">BEYOND CODE & ALGORITHMS</span>
              </div>
              <div className="interests-tags">
                {profile.interests.map((interest, idx) => (
                  <span key={idx} className="interest-chip">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 4 Pillars Cards Column */}
          <div className="about-pillars-grid">
            {profile.about.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || Code2;
              return (
                <motion.div
                  key={idx}
                  className="pillar-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="pillar-icon-wrap">
                    <Icon size={22} className="pillar-icon" aria-hidden="true" />
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
