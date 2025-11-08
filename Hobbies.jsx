function Hobbies({ hobbies }) {
  return (
    <section className="section">
      <h3 className="section-title">Hobbies</h3>

      <div className="hobbies-list">
        {hobbies.map((item, i) => (
          <span key={i} className="hobby-item">{item}</span>
        ))}
      </div>
    </section>
  );
}
export default Hobbies;
