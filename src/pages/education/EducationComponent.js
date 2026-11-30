import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Educations from "../../containers/education/Educations";
import CompetitiveSites from "../../components/competitiveSites/CompetitiveSites";
import EducationImg from "./EducationImg";
import { competitiveSites } from "../../portfolio";
import { Link } from "react-router-dom";
import "./EducationComponent.css";
import { Fade } from "react-reveal";

class Education extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="education-main">
        <Header theme={this.props.theme} />
        <div className="basic-education">
          <Fade bottom duration={2000} distance="40px">
            <div className="heading-div">
              <div className="heading-img-div">
                <EducationImg theme={theme} />
              </div>
              <div className="heading-text-div">
                <h1 className="heading-text" style={{ color: theme.text }}>
                  Education
                </h1>
                <h3 className="heading-sub-text" style={{ color: theme.text }}>
                  Basic Qualification and Academic Degrees
                </h3>
                <CompetitiveSites logos={competitiveSites.competitiveSites} />
              </div>
            </div>
          </Fade>
          <Educations theme={this.props.theme} />
          
          <Fade bottom duration={1500} distance="30px">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                margin: "50px auto 40px auto",
                padding: "30px 20px",
                maxWidth: "700px",
                borderRadius: "14px",
                backgroundColor: theme.headerColor,
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
              }}
            >
              <h3
                style={{
                  color: theme.text,
                  fontFamily: "Google Sans Bold, sans-serif",
                  fontSize: "22px",
                  marginBottom: "10px",
                }}
              >
                Verified Certifications & Hackathon Badges
              </h3>
              <p
                style={{
                  color: theme.secondaryText,
                  fontFamily: "Google Sans Regular, sans-serif",
                  fontSize: "15px",
                  maxWidth: "520px",
                  marginBottom: "20px",
                }}
              >
                Explore accredited technical credentials in Agentic AI, Data Analytics, NPTEL IIT Madras, and Competitive Hackathons in a dedicated section.
              </p>
              <Link
                to="/certifications"
                style={{
                  textDecoration: "none",
                  backgroundColor: theme.imageHighlight,
                  color: "#ffffff",
                  padding: "12px 28px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontFamily: "Google Sans Medium, sans-serif",
                  fontSize: "15px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  transition: "all 0.3s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>View All Certifications</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </Fade>
        </div>
        <Footer theme={this.props.theme} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Education;
