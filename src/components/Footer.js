import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© 2026 Benjamin Dreje. Made with care.</p>
        <div className="footer-socials" aria-label="Social links">
          {/* <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            GH
          </a> */}
          <a
            href="https://www.linkedin.com/in/benjamin-dreje/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            in
          </a>
        </div>
      </div>
    </footer>
  );
}
