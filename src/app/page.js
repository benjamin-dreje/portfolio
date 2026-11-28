import Link from "next/link";
import projectsData from "../data/projectsData";
import "./page.css";

const technologies = [
  { name: "React", mark: "⚛", className: "tech-react" },
  { name: "Next.js", mark: "N", className: "tech-next" },
  { name: "Node.js", mark: "JS", className: "tech-node" },
  { name: "Express", mark: "Ex", className: "tech-express" },
  { name: "MongoDB", mark: "M", className: "tech-mongo" },
  { name: "JavaScript", mark: "JS", className: "tech-javascript" },
];

function WorkspaceIllustration() {
  return (
    <div
      className="workspace-art"
      aria-label="Illustration of a developer workspace"
      role="img"
    >
      <div className="art-glow" />
      <div className="art-window">
        <div className="art-window-bar">
          <span />
          <span />
          <span />
          <div className="art-tab">portfolio.js</div>
        </div>
        <div className="art-editor">
          <div className="art-gutter">
            01
            <br />
            02
            <br />
            03
            <br />
            04
            <br />
            05
            <br />
            06
            <br />
            07
            <br />
            08
          </div>
          <div className="art-code">
            <p>
              <i>const</i> developer = {"{"}
            </p>
            <p className="indent">
              <b>name:</b> <em>&quot;Benjamin&quot;</em>,
            </p>
            <p className="indent">
              <b>role:</b> <em>&quot;Fullstack Developer&quot;</em>,
            </p>
            <p className="indent">
              <b>stack:</b> [<em>&quot;MERN&quot;</em>,{" "}
              <em>&quot;Next.js&quot;</em>],
            </p>
            <p>{"}"}</p>
            <p className="art-comment">// building ideas into experiences</p>
            <p>
              <i>export default</i> developer;
            </p>
          </div>
        </div>
        <div className="art-status">
          <span>●</span> Ready to build <span>JavaScript</span>
        </div>
      </div>
      <div className="art-floating-card art-card-top">
        <span>✦</span> Thoughtful by design
      </div>
      <div className="art-floating-card art-card-bottom">
        <span>⌘</span> MERN stack <b>●</b>
      </div>
      <div className="art-orbit art-orbit-one" />
      <div className="art-orbit art-orbit-two" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Fullstack developer · Israel</span>
            <h1>
              Benjamin Dreje <span>|</span> MERN Fullstack Developer
            </h1>
            <p>
              I build thoughtful, reliable web experiences from the first idea
              to the final interaction. I enjoy turning complex problems into
              clean, useful products.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Projects <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-outline" href="#contact">
                Contact
              </a>
              <a
                className="button button-outline"
                href="/Benjamin-Dreje-CV.pdf"
                download="Benjamin-Dreje-CV.pdf"
              >
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span /> Open to new opportunities
            </div>
          </div>
          <WorkspaceIllustration />
        </div>
        <a
          className="scroll-cue"
          href="#tech-stack"
          aria-label="Scroll to tech stack"
        >
          <span />
        </a>
      </section>

      <section className="tech-section section" id="tech-stack">
        <div className="container">
          <div className="section-kicker">
            <span className="eyebrow">Tools I work with</span>
          </div>
          <h2 className="section-heading">Tech Stack</h2>
          <div className="tech-grid">
            {technologies.map((technology) => (
              <div className="tech-item" key={technology.name}>
                <div
                  className={`tech-icon ${technology.className}`}
                  aria-hidden="true"
                >
                  {technology.mark}
                </div>
                <span>{technology.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section section" id="projects">
        <div className="container">
          <div className="projects-heading-row">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 className="section-heading">Projects</h2>
            </div>
            <span className="projects-count">
              02 <span>projects</span>
            </span>
          </div>
          <div className="project-grid">
            {projectsData.map((project, index) => (
              <article
                className={`project-card project-card-${index + 1}`}
                key={project.slug}
              >
                <div className="project-card-art" aria-hidden="true">
                  <div className="mini-browser">
                    <div className="mini-browser-top">
                      <i />
                      <i />
                      <i />
                      <span>
                        {index === 0
                          ? "Client overview"
                          : "Discover something good"}
                      </span>
                    </div>
                    <div className="mini-dashboard">
                      <div className="mini-sidebar">
                        <b>{index === 0 ? "B." : "shop"}</b>
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="mini-content">
                        <div className="mini-title" />
                        <div className="mini-stats">
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="mini-chart">
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="project-number">0{index + 1}</span>
                </div>
                <div className="project-card-content">
                  <div className="project-title-line">
                    <h3>{project.name}</h3>
                    <span className="project-type">Fullstack</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-actions">
                    <Link
                      className="button button-primary"
                      href={`/projects/${project.slug}`}
                    >
                      Discover <span aria-hidden="true">↗</span>
                    </Link>
                    <a
                      className="button button-outline"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
