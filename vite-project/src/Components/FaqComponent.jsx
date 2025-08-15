import React from "react";
import { Container, Accordion } from "react-bootstrap";

export default function FAQSection() {
  return (
    <section className="py-5" style={{ backgroundColor: "#f0f0f0" }}>
      <Container>
        <h2
  className="text-center mb-4"
  style={{ fontWeight: "bold", color: "#6f42c1" }}>

  Frequently Asked Questions
    </h2>

        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <Accordion.Header>What services do you offer?</Accordion.Header>
            <Accordion.Body>
              We provide web & mobile app development, UI/UX design, digital
              marketing, and data analytics solutions tailored to your business.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>How long does a project take?</Accordion.Header>
            <Accordion.Body>
              Project duration depends on the scope and complexity. Typical web
              projects range from 4-12 weeks, while larger platforms may take
              longer.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>Do you provide post-launch support?</Accordion.Header>
            <Accordion.Body>
              Yes! We offer maintenance, updates, and technical support after
              your product goes live to ensure smooth operation.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="3">
            <Accordion.Header>Can I customize my project?</Accordion.Header>
            <Accordion.Body>
              Absolutely. All our solutions are fully customizable to meet your
              business requirements and goals.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Container>
    </section>
  );
}
