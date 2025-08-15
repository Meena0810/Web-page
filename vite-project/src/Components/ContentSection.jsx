import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaLaptopCode } from "react-icons/fa";

export default function ContentSection() {
  const styles = {
    icon: {
      fontSize: "5rem",
      color: "#7f5af0",
      textAlign: "center",
      marginBottom: "20px",
    },
    title: {
      fontSize: "2rem",
      fontWeight: "bold",
      marginBottom: "15px",
    },
    paragraph: {
      fontSize: "1rem",
      marginBottom: "20px",
    },
    button: {
      backgroundColor: "#e8823c",
      border: "none",
      padding: "10px 25px",
      fontWeight: "bold",
      borderRadius: "6px",
      cursor: "pointer",
      color: "#fff",
    },
    searchContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "200px",
    },
    searchOuter: {
      width: "140px", // bigger outer circle
      height: "140px",
      borderRadius: "50%",
      backgroundColor: "#003366", // outer dark blue
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    searchMiddle: {
      width: "110px",
      height: "110px",
      borderRadius: "50%",
      backgroundColor: "#e8823c", // middle orange layer
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    searchInner: {
      width: "85px",
      height: "85px",
      borderRadius: "50%",
      backgroundColor: "#fff", // inner white circle
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    searchIconImage: {
      width: "50px", // bigger icon
      height: "50px",
    },
  };

  return (
    <>
      {/* Existing Section */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-center">
              <FaLaptopCode style={styles.icon} />
            </Col>
            <Col md={6}>
              <h2 style={styles.title}>WEB & APPLICATION DEVELOPMENT</h2>
              <p style={styles.paragraph}>
                We create modern, responsive web and mobile applications that help
                your business grow, improve efficiency, and reach more customers.
              </p>
              <Button style={styles.button}>Learn More</Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* New Consulting Section */}
      <section className="py-5" style={{ backgroundColor: "#f5f5f5" }}>
        <Container>
          <Row className="align-items-center">
            {/* Left Side */}
            <Col md={6} className="text-center text-md-start mb-4 mb-md-0">
              <h2 style={styles.title}>Digital Strategy Consulting</h2>
              <p style={styles.paragraph}>
                Your dogital strategy should coplement the overall marketing strategy of the compny.In 
                online marketing, each component will never work in isolation and every business a different mix. 
                We provide a clear concept and strategic overview to find the most efficient model for your business.
              </p>
              <Button style={styles.button}>Learn More</Button>
            </Col>

            {/* Right Side: Bigger Icon with Double Layer */}
            <Col md={6}>
              <div style={styles.searchContainer}>
                <div style={styles.searchOuter}>
                  <div style={styles.searchMiddle}>
                    <div style={styles.searchInner}>
                      <img
                        style={styles.searchIconImage}
                        src="https://img.icons8.com/external-yogi-aprelliyanto-basic-outline-yogi-aprelliyanto/64/external-magnifying-glass-stationery-yogi-aprelliyanto-basic-outline-yogi-aprelliyanto.png"
                        alt="Search Icon"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
