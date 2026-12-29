
import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact section-container">
      <p className="eyebrow">GET IN TOUCH</p>
      <h2>Let's Work Together</h2>

      <p className="contact-description">
        Have an opportunity or exciting project?
        I'd love to hear from you.
      </p>

      <div className="contact-grid">

        <div className="contact-info">
          <h3>Let's Connect</h3>

          <p>
            I'm open to entry-level Software Developer
            and Frontend Developer opportunities.
          </p>

          <a href="https://github.com/ruchi14-09"
             target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://www.linkedin.com/"
             target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          />

          <button type="submit">
            Send Message ↗
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;
