const skills = [
  "HTML", "CSS", "JavaScript", "React.js",
  "Node.js", "Express.js", "MongoDB", "Java",
  "Python", "SQL", "Git", "REST APIs"
];

export default function Skills() {
  return (
    <section id="skills" className="section-wrap section">
      <p className="eyebrow">WHAT I WORK WITH</p>
      <h2 className="section-title">My <span>Skills</span></h2>
      <div className="skills-grid">
        {skills.map((skill) => <div className="skill" key={skill}>{skill}</div>)}
      </div>
    </section>
  );
}
