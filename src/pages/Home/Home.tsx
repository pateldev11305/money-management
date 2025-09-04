import React from 'react';
import { Row, Col, Card, Button, Container } from 'react-bootstrap';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page fade-in">
      
      <section className="hero-section text-center">
        <h1 className="hero-title">Take Control of Your Financial Future</h1>
        <p className="hero-subtitle">
          Learn how to manage, save, and grow your money with our simple, effective strategies.
        </p>
        <div className="hero-buttons">
          <Button variant="primary" size="lg" href="/savings" className="me-3">
            Start Saving
          </Button>
          <Button variant="outline-primary" size="lg" href="/investments">
            Explore Investments
          </Button>
        </div>
      </section>

     
      <section className="principles-section">
        <Container>
          <h2 className="section-title text-center mb-5">Money Management Principles</h2>
          <Row className="g-4">
            <Col md={6} lg={3}>
              <Card className="principle-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Budget
                  </div>
                  <Card.Title>Budget Wisely</Card.Title>
                  <Card.Text>
                    Create a realistic budget that tracks income and expenses. Follow the 50-30-20 rule: 50% for needs, 30% for wants, and 20% for savings and debt repayment.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="principle-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Emergency
                  </div>
                  <Card.Title>Build Emergency Fund</Card.Title>
                  <Card.Text>
                    Save 3-6 months of living expenses in an easily accessible account for unexpected emergencies, providing financial security and peace of mind.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="principle-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Debt
                  </div>
                  <Card.Title>Eliminate Debt</Card.Title>
                  <Card.Text>
                    Prioritize paying off high-interest debt first while maintaining minimum payments on other debts. Consider debt consolidation for better interest rates.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="principle-card h-100">
                <Card.Body className="text-center">
                  <div className="icon-wrapper">
                    Invest
                  </div>
                  <Card.Title>Invest for Growth</Card.Title>
                  <Card.Text>
                    Start investing early to benefit from compound interest. Diversify your investments across different asset classes to minimize risk and maximize returns.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Why Money Management Matters */}
      <section className="why-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h2 className="section-title">Why Money Management Matters</h2>
              <p className="mb-4">
                Effective money management is crucial in today's economy to protect your financial future and achieve your goals. Without proper management, money loses value over time due to inflation.
              </p>
              <ul className="why-list">
                <li>
                  <strong>Beat Inflation:</strong> Money sitting idle loses purchasing power. The average inflation rate is 2-3% annually, meaning your money needs to grow at least that much to maintain its value.
                </li>
                <li>
                  <strong>Financial Security:</strong> Proper money management creates a safety net for unexpected expenses and emergencies, reducing financial stress.
                </li>
                <li>
                  <strong>Goal Achievement:</strong> Whether it's buying a home, funding education, or retiring comfortably, good money management helps you reach your financial goals faster.
                </li>
                <li>
                  <strong>Freedom of Choice:</strong> Financial stability gives you more options in life, from career choices to lifestyle decisions.
                </li>
              </ul>
              <Button variant="primary" href="/savings">
                Start Your Plan
              </Button>
            </Col>
            
          </Row>
        </Container>
      </section>

     
    </div>
  );
};

export default Home;