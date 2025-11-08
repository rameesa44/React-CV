import React from "react";

function About({ aboutText }) {
  return (
    <section className="section">
      <h3 className="section-title">About Me</h3>
      <p className="section-text">{aboutText}</p>
    </section>
  );
}

export default About;
