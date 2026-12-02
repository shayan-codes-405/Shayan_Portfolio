import React, { Component } from "react";
import "./CertificationCard.css";
import { Fade } from "react-reveal";

class CertificationCard extends Component {
  render() {
    const certificate = this.props.certificate;
    const theme = this.props.theme;

    const certLink =
      certificate.certificate_link &&
      certificate.certificate_link.startsWith("http")
        ? certificate.certificate_link
        : process.env.PUBLIC_URL + "/certificates/" + certificate.logo_path;

    // Extract Certificate ID if present in subtitle
    const idMatch = certificate.subtitle.match(/Certificate ID:\s*([A-Za-z0-9]+)/i);
    const certId = idMatch ? idMatch[1] : null;
    const cleanSubtitle = certId
      ? certificate.subtitle.replace(/\|\s*Certificate ID:.*$/i, "").trim()
      : certificate.subtitle;

    return (
      <Fade bottom duration={1500} distance="20px">
        <div
          className="cert-card"
          style={{
            backgroundColor: theme.body,
            borderColor: "rgba(0, 0, 0, 0.08)",
          }}
        >
          {/* Accent Color Bar at Top */}
          <div
            className="cert-accent-bar"
            style={{ backgroundColor: certificate.color_code || theme.imageHighlight }}
          />

          <a
            href={certLink}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-preview-wrapper"
            aria-label={`View ${certificate.title}`}
          >
            <img
              className="cert-preview-img"
              src={require(`../../assets/images/${certificate.logo_path}`)}
              alt={certificate.alt_name}
            />
            <div className="cert-overlay">
              <span className="cert-overlay-text">
                <i className="fas fa-search-plus" style={{ marginRight: "8px" }}></i>
                View Full Certificate
              </span>
            </div>
          </a>

          <div className="cert-body">
            <div>
              {certificate.alt_name && (
                <div className="cert-meta-row">
                  <span
                    className="cert-issuer-badge"
                    style={{
                      backgroundColor: certificate.color_code || theme.imageHighlight,
                    }}
                  >
                    {certificate.alt_name}
                  </span>
                </div>
              )}

              <h2 className="cert-body-title" style={{ color: theme.text }}>
                {certificate.title}
              </h2>
              <p className="cert-body-subtitle" style={{ color: theme.secondaryText }}>
                {cleanSubtitle}
              </p>
              {certId && (
                <div className="cert-id-tag" style={{ color: theme.text }}>
                  <i className="fas fa-shield-alt" style={{ color: "#10b981", marginRight: "6px" }}></i>
                  ID: <span className="cert-id-code">{certId}</span>
                </div>
              )}
            </div>

            <div className="cert-footer">
              <a
                href={certLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-verify-btn"
                style={{
                  backgroundColor: theme.imageHighlight,
                  color: "#ffffff",
                }}
              >
                <span>
                  {certificate.certificate_link && certificate.certificate_link.startsWith("http")
                    ? "Verify Online"
                    : "View Certificate"}
                </span>
                <i className="fas fa-external-link-alt" style={{ marginLeft: "8px", fontSize: "12px" }}></i>
              </a>
            </div>
          </div>
        </div>
      </Fade>
    );
  }
}

export default CertificationCard;
