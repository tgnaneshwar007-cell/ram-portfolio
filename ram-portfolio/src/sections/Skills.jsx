import React from "react";
import { motion } from "framer-motion";
import { Terminal, Cpu, Globe, Wrench, Sparkles } from "lucide-react";
import { skillCategories } from "../data/skills";
import { SectionHeader } from "../components/SectionHeader";

export function Skills() {
  const categoryIcons = {
    programming: Terminal,
    "ai-ml": Cpu,
    "web-dev": Globe,
    tools: Wrench,
    "creative-core": Sparkles,
  };

  return (
    <section className="skills-section section-padding" id="skills" aria-label="Technical Skills">
      <div className="section-container">
        <SectionHeader
          number="03"
          label="TECHNICAL TOOLKIT"
          title={
            <>
              COMPETENCIES &
              <br />
              <span className="accent-red-text">TECHNOLOGIES.</span>
            </>
          }
          subtitle="Honest skills organized by discipline. No inflated percentages—just practical competencies I actively use and develop."
        />

        <div className="skills-categories-grid">
          {skillCategories.map((category, catIdx) => {
            const Icon = categoryIcons[category.id] || Terminal;

            return (
              <motion.div
                key={category.id}
                className="skill-category-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="category-header">
                  <div className="category-icon-bubble">
                    <Icon size={20} className="category-icon-svg" />
                  </div>
                  <div>
                    <h3 className="category-title">{category.title}</h3>
                    <p className="category-desc">{category.description}</p>
                  </div>
                </div>

                <div className="skills-list">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className={`skill-item ${skill.highlight ? "skill-item-highlight" : ""}`}
                    >
                      <div className="skill-main">
                        <span className="skill-bullet" aria-hidden="true" />
                        <span className="skill-name">{skill.name}</span>
                        {skill.highlight && <span className="skill-core-badge">CORE</span>}
                      </div>
                      <span className="skill-note">{skill.note}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
