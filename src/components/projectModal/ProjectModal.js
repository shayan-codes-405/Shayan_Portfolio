import React, { Component } from "react";
import "./ProjectModal.css";

class ProjectModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeSlide: 0,
      autoPlay: true,
    };
    this.timer = null;
  }

  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
    document.body.style.overflow = "hidden";
    const { project } = this.props;
    if (project && project.images && project.images.length > 1) {
      this.timer = setInterval(this.nextSlide, 2800);
    }
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
    document.body.style.overflow = "auto";
    if (this.timer) clearInterval(this.timer);
  }

  handleKeyDown = (e) => {
    if (e.key === "Escape") {
      this.props.onClose();
    } else if (e.key === "ArrowRight") {
      this.nextSlide();
    } else if (e.key === "ArrowLeft") {
      this.prevSlide();
    }
  };

  nextSlide = () => {
    const { project } = this.props;
    if (!project.images || project.images.length <= 1) return;
    this.setState((prev) => ({
      activeSlide: (prev.activeSlide + 1) % project.images.length,
    }));
  };

  prevSlide = () => {
    const { project } = this.props;
    if (!project.images || project.images.length <= 1) return;
    this.setState((prev) => ({
      activeSlide:
        (prev.activeSlide - 1 + project.images.length) % project.images.length,
    }));
  };

  setSlide = (index) => {
    this.setState({ activeSlide: index });
  };

  toggleAutoPlay = () => {
    if (this.state.autoPlay) {
      clearInterval(this.timer);
      this.setState({ autoPlay: false });
    } else {
      this.timer = setInterval(this.nextSlide, 3500);
      this.setState({ autoPlay: true });
    }
  };

  render() {
    const { project, theme, onClose } = this.props;
    const { activeSlide, autoPlay } = this.state;
    if (!project) return null;

    const images = project.images || [];
    const currentImg = images[activeSlide] || null;

    return (
      <div className="proj-modal-overlay" onClick={onClose}>
        <div
          className="proj-modal-dialog"
          style={{
            backgroundColor: theme.body,
            color: theme.text,
            boxShadow: `0 20px 50px rgba(0,0,0,0.35)`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Icon */}
          <button
            className="proj-modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
            style={{ color: theme.text }}
          >
            &times;
          </button>

          {/* Modal Header */}
          <div className="proj-modal-header">
            <h2 className="proj-modal-title" style={{ color: theme.text }}>
              {project.name}
            </h2>
            <div className="proj-modal-tags">
              {project.languages &&
                project.languages.map((lang, idx) => (
                  <span
                    key={idx}
                    className="proj-modal-tag"
                    style={{
                      backgroundColor: theme.highlight || "#e2e8f0",
                      color: theme.text,
                    }}
                  >
                    {lang.name}
                  </span>
                ))}
            </div>
          </div>

          {/* Slideshow Gallery */}
          {images.length > 0 && (
            <div className="proj-modal-gallery-section">
              <div className="proj-modal-gallery-container">
                {/* Image Display */}
                <div className="proj-modal-slide-view">
                  <img
                    src={process.env.PUBLIC_URL + currentImg.src}
                    alt={currentImg.caption || project.name}
                    className="proj-modal-slide-img"
                  />
                </div>

                {/* Slideshow Navigation Controls */}
                {images.length > 1 && (
                  <>
                    <button
                      className="proj-modal-nav-arrow left"
                      onClick={this.prevSlide}
                      aria-label="Previous Slide"
                    >
                      <i className="fas fa-chevron-left"></i>
                    </button>
                    <button
                      className="proj-modal-nav-arrow right"
                      onClick={this.nextSlide}
                      aria-label="Next Slide"
                    >
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </>
                )}
              </div>

              {currentImg.caption && (
                <div className="proj-modal-slide-caption">
                  <span>{currentImg.caption}</span>
                  <span className="proj-modal-slide-counter">
                    {activeSlide + 1} / {images.length}
                  </span>
                </div>
              )}

              {/* Slide Thumbnails / Module Tabs */}
              {images.length > 1 && (
                <div className="proj-modal-tabs-wrapper">
                  <button
                    className={`proj-modal-play-btn ${autoPlay ? "playing" : ""}`}
                    onClick={this.toggleAutoPlay}
                    title={autoPlay ? "Pause Slideshow" : "Play Slideshow"}
                  >
                    <i className={`fas ${autoPlay ? "fa-pause" : "fa-play"}`}></i>
                  </button>
                  <div className="proj-modal-tabs">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        className={`proj-modal-tab-btn ${
                          activeSlide === idx ? "active" : ""
                        }`}
                        onClick={() => this.setSlide(idx)}
                        style={{
                          borderColor:
                            activeSlide === idx
                              ? theme.imageHighlight
                              : "transparent",
                          backgroundColor:
                            activeSlide === idx
                              ? theme.imageHighlight
                              : theme.highlight || "#edf2f7",
                          color:
                            activeSlide === idx
                              ? "#ffffff"
                              : theme.text,
                        }}
                      >
                        {img.caption ? (
                          img.caption.split("–")[0].trim()
                        ) : (
                          `Slide ${idx + 1}`
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Modal Body / Overview & Highlights */}
          <div className="proj-modal-body">
            <div className="proj-modal-section">
              <h3 className="proj-modal-section-title" style={{ color: theme.text }}>
                <i className="fas fa-info-circle" style={{ color: theme.imageHighlight, marginRight: "8px" }}></i>
                Project Overview
              </h3>
              <p className="proj-modal-desc" style={{ color: theme.secondaryText }}>
                {project.detailed_description || project.description}
              </p>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <div className="proj-modal-section">
                <h3 className="proj-modal-section-title" style={{ color: theme.text }}>
                  <i className="fas fa-check-circle" style={{ color: "#10b981", marginRight: "8px" }}></i>
                  Key Technical Highlights
                </h3>
                <ul className="proj-modal-highlights">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} style={{ color: theme.text }}>
                      <i className="fas fa-check" style={{ color: "#10b981", marginRight: "10px" }}></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Modal Footer / Action Buttons */}
          <div
            className="proj-modal-footer"
            style={{
              backgroundColor: theme.body,
              borderTop: `1px solid rgba(0,0,0,0.08)`,
            }}
          >
            <div className="proj-modal-action-buttons">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-modal-btn live-btn"
                  style={{
                    backgroundColor: "#10b981",
                    color: "#ffffff",
                  }}
                >
                  <i className="fas fa-external-link-alt" style={{ marginRight: "8px" }}></i>
                  <span>Launch Live Web App</span>
                </a>
              )}

              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-modal-btn github-btn"
                  style={{
                    backgroundColor: theme.text,
                    color: theme.body,
                  }}
                >
                  <i className="fab fa-github" style={{ marginRight: "8px" }}></i>
                  <span>View GitHub Repository</span>
                </a>
              )}

              <button
                className="proj-modal-btn close-action-btn"
                onClick={onClose}
                style={{
                  borderColor: theme.secondaryText,
                  color: theme.text,
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ProjectModal;