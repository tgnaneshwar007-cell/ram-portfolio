import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { projects, projectCategories } from "../data/projects";
import { SectionHeader } from "../components/SectionHeader";
import { ProjectCard } from "../components/ProjectCard";

export function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const additionalProjects = filteredProjects.filter((p) => !p.featured);
  const showGrouped = featuredProjects.length > 0 && additionalProjects.length > 0;

  return (
    <section className="projects-section section-padding" id="projects" aria-label="Selected Projects">
      <div className="section-container">
        <SectionHeader
          number="02"
          label="SELECTED PROJECTS"
          title={
            <>
              PRACTICAL CODE.
              <br />
              <span className="accent-red-text">REAL LEARNING.</span>
            </>
          }
          subtitle="Explore case studies of software and AI projects built during coursework, internship, and independent experimentation."
        />

        {/* Category Filter Pills */}
        <div className="projects-filter-bar" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? "filter-pill-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid — Featured & Additional */}
        {showGrouped ? (
          <>
            <h3 className="modal-section-heading">FEATURED PROJECTS</h3>
            <div className="projects-grid">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpenModal={onSelectProject}
                />
              ))}
            </div>

            <h3 className="modal-section-heading">ADDITIONAL PROJECTS</h3>
            <div className="projects-grid">
              {additionalProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpenModal={onSelectProject}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpenModal={onSelectProject}
              />
            ))}
          </div>
        )}

        {/* Informational callout for future additions */}
        <motion.div
          className="projects-footnote"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Layers size={15} className="footnote-icon red-icon" />
          <span>
            Continuously building and publishing new work. All project case studies are dynamically loaded from centralized data.
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
