import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import Image from "../assets/at digital.png"; // 

export default function NavbarComponent() {
  return (
    <Navbar expand="lg" style={{ backgroundColor: "#6f42c1" }} variant="dark">
      <Container>
        <Navbar.Brand href="#" className="d-flex align-items-center">
          <img
            src={Image} alt="Brand Logo" height="40" className="me-2" />
          
          
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#">Services</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>
            <Nav.Link href="#">Careers</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
