import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Certifications from "../../containers/certifications/Certifications";
import CompetitiveSites from "../../components/competitiveSites/CompetitiveSites";
import { competitiveSites } from "../../portfolio";
import "./CertificationsComponent.css";
import { Fade } from "react-reveal";

class CertificationsComponent extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="certifications-main">
        <Header theme={theme} />
        <div className="basic-certifications">
          <Fade bottom duration={2000} distance="40px">
            <div className="cert-heading-div">
              <div className="cert-heading-text-div">
                <h1 className="cert-main-heading" style={{ color: theme.text }}>
                  Certifications & Badges
                </h1>
                <p className="cert-main-subtitle" style={{ color: theme.secondaryText }}>
                  Industry-recognized credentials, hackathons, and technical training in
                  Agentic AI, Data Analytics, Python, and Software Development.
                </p>
                <div className="cert-competitive-sites">
                  <CompetitiveSites logos={competitiveSites.competitiveSites} />
                </div>
              </div>
            </div>
          </Fade>
          <Certifications theme={theme} hideHeader={true} />
        </div>
        <Footer theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default CertificationsComponent;
