"use client";

import { useState } from "react";

const tabs = [
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "features", label: "Features" },
  { id: "learned", label: "What I Learned" },
];
const screenshots = ["Overview", "Contacts", "Pipeline", "Analytics", "Settings"];

function DashboardPreview({ project, activeScreenshot }) {
  return (
    <div className={`dashboard-preview preview-${activeScreenshot}`}>
      <div className="preview-toolbar">
        <div className="preview-brand"><span>{project.slug === "crm-system" ? "B" : "S"}</span>{project.slug === "crm-system" ? "board" : "store"}</div>
        <div className="preview-search">⌕ <span>Search anything...</span></div>
        <div className="preview-avatar">BD</div>
      </div>
      <div className="preview-body">
        <aside className="preview-sidebar">
          <span className="preview-menu-active">▦ <i>Overview</i></span>
          <span>◉ <i>{project.slug === "crm-system" ? "Contacts" : "Products"}</i></span>
          <span>▤ <i>{project.slug === "crm-system" ? "Deals" : "Orders"}</i></span>
          <span>◷ <i>Activity</i></span>
          <div className="preview-side-bottom">⚙ <i>Settings</i></div>
        </aside>
        <div className="preview-main">
          <div className="preview-heading">
            <div><small>MONDAY, OCTOBER 21</small><h3>{screenshots[activeScreenshot]}</h3></div>
            <button type="button">+ Add new</button>
          </div>
          <div className="preview-metrics">
            <div><small>{project.slug === "crm-system" ? "Total contacts" : "Total products"}</small><b>{activeScreenshot === 0 ? "2,486" : "1,284"}</b><em>↗ 12.8%</em></div>
            <div><small>{project.slug === "crm-system" ? "Active deals" : "Orders this month"}</small><b>{activeScreenshot === 2 ? "184" : "326"}</b><em>↗ 8.2%</em></div>
            <div><small>Monthly revenue</small><b>$24,680</b><em>↗ 16.4%</em></div>
          </div>
          <div className="preview-chart">
            <div className="preview-chart-heading"><b>Performance overview</b><span>Last 30 days⌄</span></div>
            <div className="chart-grid-lines"><i /><i /><i /><i /></div>
            <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="chart-labels"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
          </div>
          <div className="preview-lower-row">
            <div><b>Recent activity</b><span>Sarah M. updated a record</span><span>New lead added today</span></div>
            <div><b>Quick summary</b><span>On track <i>●</i></span><span>Updated just now</span></div>
          </div>
        </div>
      </div>
      <span className="preview-badge">{project.category}</span>
    </div>
  );
}

export default function ProjectDetails({ project }) {
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [activeTab, setActiveTab] = useState("features");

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
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </>
    );
  }

  return (
    <div className="project-detail-page">
      <section className="project-detail-header">
        <span className="eyebrow">Project</span>
        <h1>{project.name}</h1>
        <p>{project.subtitle || "A closer look at the thinking and details behind this build."}</p>
      </section>
      <section className="project-detail-section container" aria-label={`${project.name} details`}>
        <div className="project-detail-grid">
          <div className="project-gallery">
            <DashboardPreview project={project} activeScreenshot={activeScreenshot} />
            <div className="thumbnail-row" aria-label="Project screenshots">
              {screenshots.map((screenshot, index) => (
                <button
                  className={`project-thumbnail ${activeScreenshot === index ? "is-active" : ""}`}
                  key={screenshot}
                  type="button"
                  onClick={() => setActiveScreenshot(index)}
                  aria-label={`Show ${screenshot} screenshot`}
                  aria-pressed={activeScreenshot === index}
                >
                  <span className="thumbnail-top"><i /><i /><i /></span>
                  <span className="thumbnail-content">
                    <i /><i /><i />
                    <b className={`thumbnail-chart thumbnail-chart-${index + 1}`} />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="project-information">
            <div className="project-tabs" role="tablist" aria-label="Project information">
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
              <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit live project <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
