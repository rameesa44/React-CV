function Skills({ skills }) {
  return (
    <section className="section">
      <h3 className="section-title">Skills</h3>

      <div className="skills-list">
        {skills.professional.map((item, i) => (
          <span key={i} className="skill-item">{item}</span>
        ))}
      </div>

      <div className="skills-list" style={{ marginTop: "15px" }}>
        {skills.soft.map((item, i) => (
          <span key={i} className="skill-item">{item}</span>
        ))}
      </div>
    </section>
  );
}
export default Skills;
