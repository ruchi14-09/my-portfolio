
import React from "react";

function About() {
  return (
    <section id="about" className="about section-container">
      <p className="eyebrow">GET TO KNOW ME</p>

      <h2>About Me</h2>

      <div className="about-content">
        <div>
          <h3>I'm Ruchi, a Fullstack Developer.</h3>

          <p>
            I am a Computer Science postgraduate passionate
            about building modern and user-friendly web
            applications.
          </p>

          <p>
            I work with HTML, CSS, JavaScript, React, java,
            Bootstrap,Spingboot. I enjoy learning new technologies
            and creating meaningful digital experiences.
          </p>

          <p>
            My goal is to grow as a software developer and
            contribute to innovative projects.
          </p>
        </div>

        <div className="about-card">
          <h3>My Focus</h3>
          <p>Frontend Development</p>
          <p>Responsive Web Design</p>
          <p>React Development</p>
          <p>Continuous Learning</p>
        </div>
      </div>
    </section>
  );
}

export default About;
