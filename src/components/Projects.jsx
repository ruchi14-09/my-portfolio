
import React from "react";

function Projects() {
  const projects = [
    {
      title: "TaskFlow",
      category: "Task Management System",
      description:
        "A task management application that helps users organize, track and manage daily tasks with different priorities and statuses.",
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      github: "https://github.com/ruchi14-09"
    },
    {
      title: "Personal Portfolio",
      category: "Web Development",
      description:
        "A responsive personal portfolio website to showcase my profile, technical skills, projects and professional achievements.",
      technologies: ["React", "JavaScript", "CSS"],
      github: "https://github.com/ruchi14-09"
    },
    {
      title: "Bite Box",
      category: "Food Website",
      description:
        "A modern food website featuring a user-friendly interface and login experience.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      github: "https://github.com/ruchi14-09"
    }
  ];

  return (
    <section id="projects" className="projects section-container">
      <p className="eyebrow">MY RECENT WORK</p>
      <h2>Featured Projects</h2>

      <p className="projects-description">
        Some projects that demonstrate my development skills
        and practical learning.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View GitHub ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
