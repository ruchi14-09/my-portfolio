
import React from "react";

function Education() {
  const education = [
    {
      degree: "Master of Science (M.Sc.)",
      institution: "University of Mumbai",
      score: "CGPA: 8.54",
      description: "Postgraduate qualification in Computer Science."
    },
    {
      degree: "Bachelor of Science (B.Sc.)",
      institution: "University of Mumbai",
      score: "Undergraduate Degree",
      description: "Completed undergraduate studies in Science."
    }
  ];

  return (
    <section id="education" className="education section-container">
      <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
      <h2>Education</h2>

      <div className="education-grid">
        {education.map((item) => (
          <div className="education-card" key={item.degree}>
            <span className="education-icon">🎓</span>

            <h3>{item.degree}</h3>

            <h4>{item.institution}</h4>

            <p className="education-score">{item.score}</p>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
