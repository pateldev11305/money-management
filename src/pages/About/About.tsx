import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './About.css';

const About = () => {
  return (
    <div className="about-page fade-in">
      <Container>
        <section className="about-header text-center">
          <h1 className="section-title mb-4">About Money Manager</h1>
          <p className="lead mb-5">
            Empowering individuals to make informed financial decisions through education, tools, and guidance.
          </p>
        </section>

        <Row className="mb-5">
          <Col>
            <div className="about-content">
              <h2 className="section-title">Our Mission</h2>
              <p>
                At Money Manager, we believe that financial literacy is essential for everyone. Our mission is to demystify personal finance and provide accessible tools that help people make better financial decisions.
              </p>
              <p>
                We created this platform to address the growing need for practical financial education that goes beyond theory. By combining educational content with interactive tools, we aim to empower users to take control of their financial future.
              </p>
              <p>
                In a world where money's value constantly changes due to inflation and economic shifts, understanding how to protect and grow your assets is more important than ever. We're here to guide you through that journey.
              </p>
            </div>
          </Col>
        </Row>

        <section className="values-section">
          <h2 className="section-title text-center mb-5">Our Core Values</h2>
          <Row className="g-4">
            <Col md={6} lg={3}>
              <Card className="value-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Education
                  </div>
                  <Card.Title>Education First</Card.Title>
                  <Card.Text>
                    We believe in the power of knowledge. Our content is designed to educate and inform, helping you make decisions based on understanding rather than fear or hype.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="value-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Access
                  </div>
                  <Card.Title>Accessibility</Card.Title>
                  <Card.Text>
                    Financial knowledge shouldn't be exclusive. We present information in clear, jargon-free language that anyone can understand, regardless of their financial background.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="value-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Empower
                  </div>
                  <Card.Title>Empowerment</Card.Title>
                  <Card.Text>
                    We don't just provide information—we provide tools that empower you to take action. Our calculators and guides help translate knowledge into practical steps.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="value-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Growth
                  </div>
                  <Card.Title>Long-term Thinking</Card.Title>
                  <Card.Text>
                    We focus on sustainable financial strategies that build wealth over time, not get-rich-quick schemes. Our approach emphasizes patience and consistent action.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>

        <section className="goals-section mt-5">
          <Row className="align-items-center">
            <Col>
              <div className="goals-content">
                <h2 className="section-title">Our Goals</h2>
                <ul className="goals-list">
                  <li>
                    <strong>Increase Financial Literacy:</strong> Provide clear, accessible information about personal finance topics that helps users build their financial knowledge.
                  </li>
                  <li>
                    <strong>Offer Practical Tools:</strong> Develop calculators and interactive tools that translate financial concepts into actionable plans tailored to individual circumstances.
                  </li>
                  <li>
                    <strong>Build Financial Confidence:</strong> Help users feel more confident in making financial decisions by providing them with both knowledge and practical guidance.
                  </li>
                  <li>
                    <strong>Promote Long-term Thinking:</strong> Encourage users to consider the long-term impact of their financial decisions and develop sustainable habits.
                  </li>
                  <li>
                    <strong>Create Financial Independence:</strong> Ultimately, help users work toward financial independence and security through informed decision-making.
                  </li>
                </ul>
              </div>
            </Col>
          </Row>
        </section>

        <section className="disclaimer-section mt-5">
          <div className="disclaimer-box">
            <h5>Educational Purpose Disclaimer</h5>
            <p>
              The content and tools provided on Money Manager are for educational and informational purposes only. We are not financial advisors, and the information presented here should not be considered financial advice.
            </p>
            <p>
              Every individual's financial situation is unique, and what works for one person may not work for another. We encourage users to consult with qualified financial professionals for advice specific to their circumstances before making significant financial decisions.
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
};

export default About;