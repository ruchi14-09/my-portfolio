import { Download, FileText } from "lucide-react";

function Resume() {
  return (
    <section id="resume" className="section section-container">
      <div className="resume-box">
        <div className="resume-icon">
          <FileText size={35} />
        </div>

        <div>
          <span className="eyebrow">MY RESUME</span>
          <h2>Want to know more about my experience?</h2>
          <p>
            Download my resume to explore my education,
            technical skills and projects.
          </p>
        </div>

        <a href="/resume.pdf" download className="primary-button">
          <Download size={18} /> Download Resume
        </a>
      </div>
    </section>
  );
}

export default Resume;