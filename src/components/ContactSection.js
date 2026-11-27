"use client";

import { useState } from "react";
import "./ContactSection.css";

export default function ContactSection() {
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setFormMessage(
      "This demo form is not connected yet. Please email me directly instead.",
    );
  }

  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-form-area">
            <span className="eyebrow">Get in touch</span>
            <h2 className="section-heading">Contact Me</h2>
            <p className="contact-intro">
              Have a project in mind or a role you think I would be a good fit
              for? I would love to hear from you.
            </p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  placeholder="Tell me a little about what you have in mind..."
                  rows="4"
                  required
                />
              </label>
              <button
                className="button button-primary contact-submit"
                type="submit"
              >
                Send Message <span aria-hidden="true">↗</span>
              </button>
              <p className="form-message" aria-live="polite">
                {formMessage}
              </p>
            </form>
          </div>

          <aside className="connect-card">
            <div className="connect-card-top">
              <div>
                <span className="eyebrow">A little about me</span>
                <h3>Let&apos;s Connect</h3>
              </div>
              <span className="connect-mark" aria-hidden="true">
                ✳
              </span>
            </div>
            <p className="connect-copy">
              I enjoy collaborating with kind people to make useful, polished
              products for the web.
            </p>
            <div className="connect-details">
              <a href="mailto:hello@example.com">
                <span className="detail-icon" aria-hidden="true">
                  @
                </span>
                <span>
                  <small>Email</small>benjamindreje@gmail.com
                </span>
              </a>
              <div>
                <span className="detail-icon" aria-hidden="true">
                  ⌖
                </span>
                <span>
                  <small>Location</small>Kiryat Motzkin, Israel
                </span>
              </div>
            </div>
            <div className="availability-badge">
              <span aria-hidden="true" />
              Open to Fullstack Roles
            </div>
            <div className="social-links">
              {/* <a
                className="button button-outline"
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                <span aria-hidden="true">⌘</span> GitHub
              </a> */}
              <a
                className="button button-outline"
                href="https://www.linkedin.com/in/benjamin-dreje/"
                target="_blank"
                rel="noreferrer"
              >
                <span aria-hidden="true"></span> LinkedIn
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
