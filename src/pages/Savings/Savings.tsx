import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Savings.css';

const Savings = () => {

  return (
    <div className="savings-page fade-in">
      <Container>
        <h1 className="section-title text-center mb-5">Savings Guide</h1>

        <Row className="mt-5">
          <Col>
            <div className="info-section">
              <h2 className="section-title">Understanding the 50-30-20 Rule</h2>
              <p>
                The 50-30-20 rule is a simple budgeting method that helps you manage your money effectively. It divides your after-tax income into three categories:
              </p>
              
              <h5>50% - Needs</h5>
              <p>
                Half of your budget goes toward necessities and essential expenses that you must pay, such as:
              </p>
              <ul>
                <li>Rent or mortgage payments</li>
                <li>Groceries and essential food items</li>
                <li>Utilities (electricity, water, gas)</li>
                <li>Health insurance and medical care</li>
                <li>Car payments and transportation</li>
                <li>Minimum debt payments</li>
              </ul>
              
              <h5>30% - Wants</h5>
              <p>
                This portion covers non-essential expenses that improve your lifestyle but aren't absolutely necessary:
              </p>
              <ul>
                <li>Dining out and takeout meals</li>
                <li>Entertainment subscriptions (Netflix, Spotify)</li>
                <li>Shopping for non-essential items</li>
                <li>Hobbies and recreation</li>
                <li>Vacations and travel</li>
                <li>Gym memberships</li>
              </ul>
              
              <h5>20% - Savings</h5>
              <p>
                The final portion is dedicated to building financial security and future wealth:
              </p>
              <ul>
                <li>Emergency fund contributions</li>
                <li>Retirement account contributions (401(k), IRA)</li>
                <li>Investments</li>
                <li>Debt repayment beyond minimum payments</li>
                <li>Education or future goal savings</li>
              </ul>
              
              <div className="tips-box mt-4">
                <h5>Tips for Success</h5>
                <ul>
                  <li>Track your spending for a month to see where your money currently goes</li>
                  <li>Adjust percentages if needed based on your circumstances (e.g., high cost of living area)</li>
                  <li>Automate transfers to savings accounts on payday</li>
                  <li>Review and adjust your budget quarterly</li>
                  <li>Focus on reducing largest expenses first for biggest impact</li>
                </ul>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Savings;