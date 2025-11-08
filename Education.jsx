import React from "react";

function Education({ education }) {
  return (
    <section className="section education-section">
      <h3 className="section-title">Education</h3>
      <ul>
        {education.map((edu, i) => (
          <li
            key={i}
            className={`education-item ${
              edu.degree.includes("Software") || edu.degree.includes("Intermediate")
                ? "highlight"
                : ""
            }`}
          >
            <h4>{edu.degree}</h4>
            <p>{edu.institute}</p>
            <span>{edu.year}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
export default Education;