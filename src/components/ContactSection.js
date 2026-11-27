"use client";

import { useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import "./ContactSection.css";

export default function ContactSection() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!captchaToken) {
      setResult("Please complete the captcha verification.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append("access_key", "6d4a8771-8079-446f-8b50-2c619391ff6a");

    formData.append("subject", "New Contact Message - Portfolio");

    formData.append("h-captcha-response", captchaToken);

    setLoading(true);
    setResult("Sending...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setResult("Message sent successfully!");
        form.reset();
        setCaptchaToken("");
      } else {
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setResult("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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

            <form className="contact-form" onSubmit={onSubmit}>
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

              <HCaptcha
                sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                reCaptchaCompat={false}
                onVerify={(token) => setCaptchaToken(token)}
                onExpire={() => setCaptchaToken("")}
                onError={() => setCaptchaToken("")}
              />

              <button
                className="button button-primary contact-submit"
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                <span aria-hidden="true">↗</span>
              </button>

              <p className="form-message" aria-live="polite">
                {result}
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
              <a href="mailto:benjamindreje@gmail.com">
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
