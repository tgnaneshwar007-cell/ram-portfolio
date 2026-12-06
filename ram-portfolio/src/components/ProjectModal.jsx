import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, BookOpen, Lightbulb, AlertCircle } from "lucide-react";
import { Github } from "./Icons";
import { Button } from "./Button";

export function ProjectModal({ project, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && project) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  // Lock body scroll
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="modal-container"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Modal Header */}
            <div className="modal-header">
              <div className="modal-header-meta">
                <span className="modal-category">{project.category}</span>
                {project.featured && <span className="modal-badge-featured">FEATURED CASE STUDY</span>}
                {project.status && <span className="modal-category">{project.status}</span>}
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label="Close project modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Title & Hook */}
            <div className="modal-title-area">
              <h3 id="modal-project-title" className="modal-title">
                {project.title}
              </h3>
              <p className="modal-tagline">{project.tagline}</p>
            </div>

            {/* Modal Scrollable Body */}
            <div className="modal-body custom-scrollbar">
              {/* Overview */}
              <div className="modal-section">
                <p className="modal-overview-text">{project.description}</p>
              </div>

              {/* Contribution (when established) */}
              {project.contribution && (
                <div className="modal-card modal-solution-card">
                  <div className="modal-card-header">
                    <CheckCircle2 size={18} className="modal-card-icon gold-icon" />
                    <h4>MY CONTRIBUTION & ACHIEVEMENT</h4>
                  </div>
                  <p>{project.contribution}</p>
                </div>
              )}

              {/* The Problem */}
              <div className="modal-card modal-problem-card">
                <div className="modal-card-header">
                  <AlertCircle size={18} className="modal-card-icon red-icon" />
                  <h4>THE PROBLEM</h4>
                </div>
                <p>{project.problem}</p>
              </div>

              {/* The Solution */}
              <div className="modal-card modal-solution-card">
                <div className="modal-card-header">
                  <Lightbulb size={18} className="modal-card-icon gold-icon" />
                  <h4>THE SOLUTION & ARCHITECTURE</h4>
                </div>
                <p>{project.solution}</p>
              </div>

              {/* Key Features */}
              <div className="modal-section">
                <h4 className="modal-section-heading">KEY IMPLEMENTATION FEATURES</h4>
                <ul className="modal-features-list">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="modal-feature-item">
                      <CheckCircle2 size={16} className="feature-check-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What I Learned */}
              <div className="modal-card modal-learning-card">
                <div className="modal-card-header">
                  <BookOpen size={18} className="modal-card-icon cyan-icon" />
                  <h4>WHAT I LEARNED WHILE BUILDING THIS</h4>
                </div>
                <p>{project.learning}</p>
              </div>

              {/* Technologies */}
              <div className="modal-section">
                <h4 className="modal-section-heading">TECHNOLOGIES & TOOLING</h4>
                <div className="modal-tech-row">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="modal-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="modal-footer">
              <div className="modal-actions-left">
                {project.github && (
                  <Button
                    href={project.github}
                    external
                    variant="primary"
                    size="sm"
                    icon={Github}
                  >
                    View Source on GitHub
                  </Button>
                )}
                {project.demo && (
                  <Button
                    href={project.demo}
                    external
                    variant="secondary"
                    size="sm"
                    icon={ExternalLink}
                  >
                    Live Demo
                  </Button>
                )}
              </div>
              <Button variant="outline" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
