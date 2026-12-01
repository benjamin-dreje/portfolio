"use client";

import { useState } from "react";
import projectScreenshots from "../../../data/projectScreenshots";

const tabs = [
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "features", label: "Features" },
  { id: "learned", label: "What I Learned" },
];

export default function ProjectDetails({ project }) {
  const [activeTab, setActiveTab] = useState("features");
  const projectGallery = projectScreenshots[project.slug];
  const galleryItems = projectGallery?.items ?? [];
  const [activeScreenshotId, setActiveScreenshotId] = useState(
    galleryItems[0]?.id,
  );
  const activeScreenshot =
    galleryItems.find((screenshot) => screenshot.id === activeScreenshotId) ??
    galleryItems[0];

  function renderTabContent() {
    if (activeTab === "problem") {
      return <p className="project-tab-copy">{project.problem}</p>;
    }

    if (activeTab === "solution") {
      return <p className="project-tab-copy">{project.solution}</p>;
    }

    if (activeTab === "learned") {
      return <p className="project-tab-copy">{project.learned}</p>;
    }

    return (
      <>
        <div className="technology-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </>
    );
  }

  return (
    <div className="project-detail-page">
      <section className="project-detail-header">
        <span className="eyebrow">Project</span>
        <h1>{project.name}</h1>
        <p>
          {project.subtitle ||
            "A closer look at the thinking and details behind this build."}
        </p>
      </section>
      <section
        className="project-detail-section container"
        aria-label={`${project.name} details`}
      >
        <div className="project-detail-grid">
          <div className="project-gallery">
            {activeScreenshot ? (
              <>
                <figure className="screenshot-frame">
                  <img
                    key={activeScreenshot.id}
                    className="project-screenshot"
                    src={`/images/${projectGallery.directory}/${activeScreenshot.image}`}
                    alt={`${project.name} — ${activeScreenshot.label} page screenshot`}
                  />
                </figure>
                {/* <div
                  className="thumbnail-row"
                  role="group"
                  aria-label="Project screenshots"
                  style={{ "--screenshot-count": galleryItems.length }}
                >
                  {galleryItems.map((screenshot) => (
                    <button
                      className={`project-thumbnail ${activeScreenshot.id === screenshot.id ? "is-active" : ""}`}
                      key={screenshot.id}
                      type="button"
                      onClick={() => setActiveScreenshotId(screenshot.id)}
                      aria-label={`Show ${screenshot.label} screenshot`}
                      aria-pressed={activeScreenshot.id === screenshot.id}
                    >
                      <img
                        src={`/images/${projectGallery.directory}/${screenshot.image}`}
                        alt={`${project.name} ${screenshot.label} screenshot thumbnail`}
                      />
                      <span className="screenshot-thumbnail-label">
                        {screenshot.label}
                      </span>
                    </button>
                  ))}
                </div> */}
              </>
            ) : (
              <div className="screenshot-unavailable">
                Screenshots are not available for this project yet.
              </div>
            )}
          </div>
          <div className="project-information">
            <div
              className="project-tabs"
              role="tablist"
              aria-label="Project information"
            >
              {tabs.map((tab) => (
                <button
                  className={activeTab === tab.id ? "is-active" : ""}
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="project-tab-panel" role="tabpanel">
              <div className="tab-panel-heading">
                <span className="panel-indicator" />
                <h2>{tabs.find((tab) => tab.id === activeTab)?.label}</h2>
              </div>
              {renderTabContent()}
              <a
                className="project-live-link"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit live project <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
