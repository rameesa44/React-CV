function Experience({ experiences }) {
  return (
    <section className="section">
      <h3 className="section-title">Experience</h3>

      {experiences.map((item, i) => (
        <div className="exp-item" key={i}>
          <span className="exp-role">{item.role}</span>
          <p>{item.company}</p>
          <p>{item.year}</p>
        </div>
      ))}
    </section>
  );
}
export default Experience;