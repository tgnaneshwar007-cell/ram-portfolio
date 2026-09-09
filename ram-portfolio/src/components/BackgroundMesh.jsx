import React from "react";

export function BackgroundMesh() {
  return (
    <div className="background-mesh" aria-hidden="true">
      {/* Dynamic Ambient Glowing Color Spheres */}
      <div className="ambient-sphere ambient-sphere-red" />
      <div className="ambient-sphere ambient-sphere-ruby" />
      <div className="ambient-sphere ambient-sphere-violet" />
      <div className="ambient-sphere ambient-sphere-center" />
      <div className="ambient-grid-overlay" />
      <div className="ambient-vignette" />
    </div>
  );
}

export default BackgroundMesh;
