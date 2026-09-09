import React from "react";
import { motion } from "framer-motion";
import { currentFocusAreas } from "../data/focus";
import { SectionHeader } from "../components/SectionHeader";

export function Focus() {
  return (
    <section className="focus-section section-padding" id="focus" aria-label="Current Focus">
      <div className="section-container">
        <SectionHeader
          number="05"
          label="WHAT DRIVES ME NOW"
          title={
            <>
              CURRENT FOCUS &
              <br />
              <span className="accent-red-text">ACTIVE OBJECTIVES.</span>
            </>
          }
          subtitle="Areas where I am investing deliberate daily practice to prepare for campus recruitment and future software roles."
        />

        <div className="focus-grid">
          {currentFocusAreas.map((area, idx) => (
            <motion.div
              key={area.number}
              className="focus-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div className="focus-card-top">
                <span className="focus-card-number">{area.number}</span>
                <span className="focus-badge-pill">{area.badge}</span>
              </div>

              <h3 className="focus-title">{area.title}</h3>
              <p className="focus-desc">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Focus;
