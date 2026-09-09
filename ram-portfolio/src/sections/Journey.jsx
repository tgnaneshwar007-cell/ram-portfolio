import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, ChevronRight } from "lucide-react";
import { journeyMilestones } from "../data/journey";
import { SectionHeader } from "../components/SectionHeader";

export function Journey() {
  return (
    <section className="journey-section section-padding" id="journey" aria-label="Education and Journey">
      <div className="section-container">
        <SectionHeader
          number="04"
          label="ACADEMIC MILESTONES"
          title={
            <>
              ACADEMIC PATH &
              <br />
              <span className="accent-red-text">PROGRESSION.</span>
            </>
          }
          subtitle="A progressive look at my educational journey from first-year foundational programming to final-year AI/ML development."
        />

        <div className="timeline-wrapper">
          {/* Vertical central spine on desktop, left spine on mobile */}
          <div className="timeline-spine" aria-hidden="true" />

          <div className="timeline-items">
            {journeyMilestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                className="timeline-item"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
              >
                {/* Glowing Node Dot */}
                <div className="timeline-node" aria-hidden="true">
                  <div className="node-inner-dot" />
                </div>

                {/* Milestone Card */}
                <div className="timeline-card">
                  <div className="timeline-card-header">
                    <div className="timeline-period-badge">
                      <Calendar size={13} className="calendar-icon" />
                      <span>{milestone.period}</span>
                    </div>
                    <span className="timeline-tag-pill">{milestone.tag}</span>
                  </div>

                  <h3 className="timeline-title">{milestone.title}</h3>
                  <p className="timeline-institution">
                    <GraduationCap size={15} className="institution-icon red-icon" />
                    <span>{milestone.institution}</span>
                  </p>

                  <p className="timeline-summary">{milestone.summary}</p>

                  <ul className="timeline-highlights-list">
                    {milestone.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="timeline-highlight-item">
                        <ChevronRight size={14} className="highlight-arrow red-icon" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
