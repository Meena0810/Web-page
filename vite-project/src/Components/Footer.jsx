import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "../assets/at digital.png";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#6a5acd" }} className="text-white pt-4">
      <div className="container">
        <div className="row text-center text-md-start">
          {/* Left Column */}
          <div className="col-md-4 mb-3">
            <img
              src="/at digital.png" // Change to your logo path
              alt="Company Logo"
              style={{ width: "60px" }}
              className="mb-2"
            />
            <p style={{ fontSize: "14px" }}>
              Our goal is your target. Not anything else.
            </p>
          </div>

          {/* Center Column */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Our Technology</h5>
            <ul className="list-unstyled" style={{ fontSize: "14px" }}>
              <li>React.js</li>
              <li>Next.js</li>
              <li>Node.js</li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Our Services</h5>
            <ul className="list-unstyled" style={{ fontSize: "14px" }}>
              <li>Social Media</li>
              <li>Web & Mobile App Development</li>
              <li>Data & Analytics</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="text-center mt-3 pt-3 border-top"
          style={{ borderColor: "rgba(255,255,255,0.2)" }}
        >
          <small>
            <a href="#privacy" className="text-white text-decoration-none me-2">
              Privacy Policy
            </a>
            |
            <a href="#terms" className="text-white text-decoration-none ms-2">
              Terms & Conditions
            </a>
          </small>
        </div>
      </div>
    </footer>
  );
}
