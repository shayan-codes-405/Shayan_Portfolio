import React, { Component } from "react";
import "./DegreeCard.css";
import { Fade, Flip } from "react-reveal";

class DegreeCard extends Component {
  render() {
    const degree = this.props.degree;
    const theme = this.props.theme;
    const hasBodyContent =
      (degree.descriptions && degree.descriptions.length > 0) ||
      Boolean(degree.website_link);

    return (
      <div className="degree-card">
        {degree.logo_path && (
          <Flip left duration={2000}>
            <div className="card-img">
              <img
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
                src={require(`../../assets/images/${degree.logo_path}`)}
                alt={degree.alt_name}
              />
            </div>
          </Flip>
        )}
        <Fade right duration={2000} distance="40px">
          <div
            className="card-body"
            style={{ width: degree.logo_path ? "90%" : "100%" }}
          >
            <div
              className={`body-header ${!hasBodyContent ? "body-header-only" : ""}`}
              style={{ backgroundColor: theme.headerColor }}
            >
              <div className="body-header-title">
                <h2 className="card-title" style={{ color: theme.text }}>
                  {degree.title}
                </h2>
                <h3 className="card-subtitle" style={{ color: theme.text }}>
                  {degree.subtitle}
                </h3>
              </div>
              <div className="body-header-duration">
                {degree.location && (
                  <p className="degree-location" style={{ color: theme.text }}>
                    {degree.location}
                  </p>
                )}
                <h3 className="duration" style={{ color: theme.text }}>
                  {degree.duration}
                </h3>
              </div>
            </div>
            {hasBodyContent && (
              <div className="body-content">
                {degree.descriptions.map((sentence, idx) => {
                  return (
                    <p key={idx} className="content-list" style={{ color: theme.text }}>
                      {sentence}
                    </p>
                  );
                })}
                {degree.website_link && (
                  <a
                    href={degree.website_link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div
                      className="visit-btn"
                      style={{ backgroundColor: theme.headerColor }}
                    >
                      <p className="btn" style={{ color: theme.text }}>
                        Visit Website
                      </p>
                    </div>
                  </a>
                )}
              </div>
            )}
          </div>
        </Fade>
      </div>
    );
  }
}

export default DegreeCard;
