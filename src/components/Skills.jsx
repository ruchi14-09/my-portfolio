
import React from "react";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"]
    },
    {
      title: "Programming Languages",
      skills: ["Java", "C", "JavaScript"]
    },
    {
      title: "Backend Development",
      skills: ["Core Java", "Advanced Java"]
    },
    {
      title: "Database",
      skills: ["MySQL", "SQL"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="skills section-container">
      <p className="eyebrow">MY EXPERTISE</p>
      <h2>Technical Skills</h2>
      <p className="skills-description">
        Technologies and tools I use to build modern web applications.
      </p>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.title}>
            <h3>{category.title}</h3>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
