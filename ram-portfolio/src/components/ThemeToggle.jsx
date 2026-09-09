import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="neu-theme-toggle"
      onClick={onToggle}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <div className="toggle-track">
        <div className={`toggle-icon-wrap ${!isDark ? "icon-active" : ""}`}>
          <Sun size={14} />
        </div>
        <div className={`toggle-icon-wrap ${isDark ? "icon-active" : ""}`}>
          <Moon size={14} />
        </div>

        <motion.div
          className="toggle-thumb"
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{
            left: isDark ? "calc(100% - 26px)" : "3px",
          }}
        >
          {isDark ? <Moon size={12} className="thumb-icon" /> : <Sun size={12} className="thumb-icon" />}
        </motion.div>
      </div>
    </button>
  );
}

export default ThemeToggle;

