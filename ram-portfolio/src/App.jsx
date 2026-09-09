import React, { useState, useEffect } from "react";
import "./index.css";
import BackgroundMesh from "./components/BackgroundMesh";
import Navbar from "./components/Navbar";
import MobileMenu from "./components/MobileMenu";
import ProjectModal from "./components/ProjectModal";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Journey from "./sections/Journey";
import Focus from "./sections/Focus";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export function App() {
  // Default to light mode as explicitly requested by user
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("ram_portfolio_theme");
    return saved || "light";
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Sync theme with html data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ram_portfolio_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
  };

  const handleCloseProjectModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="portfolio-app" data-theme={theme}>
      {/* Dynamic Ambient Glowing Mesh for Authentic Glass Refraction */}
      <BackgroundMesh />

      {/* Floating Neumorphic Glass Navigation */}
      <Navbar
        onToggleMobileMenu={toggleMobileMenu}
        isMobileMenuOpen={isMobileMenuOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Accessible Mobile Menu Overlay Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero />
        <About />
        <Projects onSelectProject={handleSelectProject} />
        <Skills />
        <Journey />
        <Focus />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* In-depth Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={handleCloseProjectModal}
      />
    </div>
  );
}

export default App;