import React, { Component } from "react";
import "./Certifications.css";
import { Fade } from "react-reveal";
import { certifications } from "../../portfolio";
import CertificationCard from "../../components/certificationCard/CertificationCard";

class Certifications extends Component {
  render() {
    const theme = this.props.theme;
    const hideHeader = this.props.hideHeader;
    return (
      <div
        className={hideHeader ? "certs-container-embedded" : "main"}
        id="certs"
      >
        {!hideHeader && (
          <div className="certs-header-div">
            <Fade bottom duration={2000} distance="20px">
              <h1 className="certs-header" style={{ color: theme.text }}>
                Certifications
              </h1>
              <p className="certs-header-subtitle" style={{ color: theme.secondaryText }}>
                Verified technical credentials, hackathon honors, and datathon achievements
              </p>
            </Fade>
          </div>
        )}
        <div className="certs-body-div">
          {certifications.certifications.map((cert, index) => {
            return (
              <CertificationCard
                certificate={cert}
                key={index}
                theme={theme}
              />
            );
          })}
        </div>
      </div>
    );
  }
}

export default Certifications;
