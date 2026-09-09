import React from "react";
import { motion } from "framer-motion";

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  icon: Icon = null,
  ...props
}) {
  const baseClass = `custom-btn btn-${variant} btn-${size} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon className="btn-icon" size={16} aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClass}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={baseClass}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
}

export default Button;

