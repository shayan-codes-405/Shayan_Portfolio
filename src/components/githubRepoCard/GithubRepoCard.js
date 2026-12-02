import React, { useState, useEffect } from "react";
import ProjectLanguages from "../../components/projectLanguages/ProjectLanguages";
import "./GithubRepoCard.css";
import { Fade } from "react-reveal";

export default function GithubRepoCard({ repo, theme, onSelectProject }) {
  const images = repo.images || [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [images.length]);

  const currentImage = images.length > 0 ? images[activeIndex] : null;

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
          {/* Auto-Cycling Project Preview Showcase */}
          {currentImage && (
            <div className="repo-thumbnail-wrapper">
              <img
                key={currentImage.src}
                src={process.env.PUBLIC_URL + currentImage.src}
                alt={currentImage.caption || repo.name}
                className="repo-thumbnail-img"
              />
              <div className="repo-thumbnail-overlay">
                <span className="repo-overlay-btn">About Project</span>
              </div>
            </div>
          )}

          {/* Project Info Header */}
          <div className="repo-content-wrapper">
            {repo.live_url && (
              <div className="repo-badges-row">
                <span className="repo-live-badge">
                  <span className="repo-pulse-dot"></span>
                  Live Web App
                </span>
              </div>
            )}

            <div className="repo-name-div">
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
                About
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
