import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Sparkles, Code2 } from "lucide-react";
import { Github } from "./Icons";

export function ProjectCard({ project, onOpenModal, index }) {
  return (
    <motion.article
      className={`project-card ${project.featured ? "project-card-featured" : ""}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
    >
      {/* Top Banner / Meta */}
      <div className="card-top-row">
        <div className="card-category-badge">
          <Code2 size={13} className="category-icon" />
          <span>{project.category}</span>
        </div>
        {project.featured && (
          <div className="card-featured-pill">
            <Sparkles size={12} />
            <span>FEATURED</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="card-content">
        <h3 className="card-title">
          <button
            type="button"
            className="card-title-btn"
            onClick={() => onOpenModal(project)}
          >
            {project.title}
          </button>
        </h3>

        <p className="card-tagline">{project.tagline}</p>
        <p className="card-desc">{project.description}</p>

        {/* Tech Stack Chips */}
        <div className="card-tech-chips" aria-label="Technologies used">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span key={idx} className="tech-chip">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tech-chip tech-chip-more">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="card-footer">
        <button
          type="button"
          className="card-case-study-btn"
          onClick={() => onOpenModal(project)}
          aria-label={`View case study for ${project.title}`}
        >
          <span>Case Study</span>
          <ArrowUpRight size={15} />
        </button>

        <div className="card-links-row">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-icon-link"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <Github size={17} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="card-icon-link"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink size={17} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
