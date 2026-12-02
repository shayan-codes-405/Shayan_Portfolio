import React from "react";
import ProjectLanguages from "../../components/projectLanguages/ProjectLanguages";
import "./GithubRepoCard.css";
import { Fade } from "react-reveal";

export default function GithubRepoCard({ repo, theme, onSelectProject }) {
  const images = repo.images || [];
  const thumbnail = images.length > 0 ? images[0] : null;

  const handleClick = (e) => {
    // If user clicked directly on an external anchor tag, let the anchor work
    if (e.target.closest("a")) return;
    if (onSelectProject) {
      onSelectProject(repo);
    }
  };

  return (
    <div
      className="repo-card-div"
      style={{
        backgroundColor: theme.highlight || "#ffffff",
        color: theme.text,
      }}
      onClick={handleClick}
    >
      <Fade bottom duration={1500} distance="30px">
        <div key={repo.id} className="repo-card-inner">
          {/* Project Preview Thumbnail Banner */}
          {thumbnail && (
            <div className="repo-thumbnail-wrapper">
              <img
                src={process.env.PUBLIC_URL + thumbnail.src}
                alt={thumbnail.caption || repo.name}
                className="repo-thumbnail-img"
              />
              <div className="repo-thumbnail-overlay">
                <span className="repo-overlay-btn">
                  <i className="fas fa-images" style={{ marginRight: "6px" }}></i>
                  View Overview & Slideshow
                </span>
              </div>
            </div>
          )}

          {/* Project Info Header */}
          <div className="repo-content-wrapper">
            {(repo.live_url || images.length > 1) && (
              <div className="repo-badges-row">
                {repo.live_url && (
                  <span className="repo-live-badge">
                    <span className="repo-pulse-dot"></span>
                    Live Web App
                  </span>
                )}
                {images.length > 1 && (
                  <span
                    className="repo-slide-count-badge"
                    style={{
                      backgroundColor: theme.body,
                      color: theme.text,
                      borderColor: "rgba(0, 0, 0, 0.12)",
                    }}
                  >
                    <i className="fas fa-layer-group" style={{ marginRight: "5px" }}></i>
                    {images.length} Slides
                  </span>
                )}
              </div>
            )}

            <div className="repo-name-div">
              <i
                className="fas fa-project-diagram repo-icon"
                style={{ color: theme.imageHighlight }}
              ></i>
              <p className="repo-name" style={{ color: theme.text }}>
                {repo.name}
              </p>
            </div>

            <p
              className="repo-description"
              style={{ color: theme.secondaryText }}
            >
              {repo.description}
            </p>

            <div className="repo-details">
              {repo.createdAt && (
                <p
                  className="repo-creation-date subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  <i className="far fa-calendar-alt" style={{ marginRight: "5px" }}></i>
                  {repo.createdAt.split("T")[0]}
                </p>
              )}
              <ProjectLanguages
                className="repo-languages"
                logos={repo.languages}
              />
            </div>

            {/* Quick Action Buttons */}
            <div className="repo-actions-div">
              <button
                type="button"
                className="repo-action-btn overview-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectProject) onSelectProject(repo);
                }}
                style={{
                  backgroundColor: theme.imageHighlight,
                  color: "#ffffff",
                }}
              >
                <i className="fas fa-expand-arrows-alt" style={{ marginRight: "6px" }}></i>
                Overview & Slides
              </button>

              {repo.live_url && (
                <a
                  href={repo.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-action-btn live-btn"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    backgroundColor: "#10b981",
                    color: "#ffffff",
                  }}
                >
                  <i className="fas fa-external-link-alt" style={{ marginRight: "6px" }}></i>
                  Live Demo
                </a>
              )}

              {repo.github_url && (
                <a
                  href={repo.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-action-btn github-btn"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    backgroundColor: theme.body,
                    color: theme.text,
                    border: "1px solid rgba(0,0,0,0.15)",
                  }}
                >
                  <i className="fab fa-github" style={{ marginRight: "6px" }}></i>
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </Fade>
    </div>
  );
}
