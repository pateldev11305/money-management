import React from 'react';
import { Container, Row, Col, Tab, Nav } from 'react-bootstrap';
import './Investments.css';

const Investments = () => {

  return (
    <div className="investments-page fade-in">
      <Container>
        <h1 className="section-title text-center mb-5">Investment Guide</h1>

        {/* Investment Options */}
        <h2 className="section-title text-center mb-4">Investment Options</h2>
        <p className="text-center mb-5">Explore different investment vehicles to grow your wealth over time.</p>

        <Tab.Container defaultActiveKey="stocks">
          <Row>
            <Col lg={3} md={4} className="mb-4 mb-md-0">
              <Nav variant="pills" className="flex-column investment-nav">
                <Nav.Item>
                  <Nav.Link eventKey="stocks" className="d-flex align-items-center">
                    Stocks
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="mutual-funds" className="d-flex align-items-center">
                    Mutual Funds & ETFs
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="real-estate" className="d-flex align-items-center">
                    Real Estate
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="gold-silver" className="d-flex align-items-center">
                    Gold & Silver
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Col>
            <Col lg={9} md={8}>
              <Tab.Content>
                <Tab.Pane eventKey="stocks">
                  <div className="investment-content">
                    <h3>Stocks</h3>
                    <p>
                      Stocks represent ownership in a company and offer the potential for high returns through price appreciation and dividends.
                    </p>
                    
                    <h5>Key Benefits:</h5>
                    <ul>
                      <li>Potential for high returns (historically 7-10% annually over the long term)</li>
                      <li>Liquidity - easily bought and sold during market hours</li>
                      <li>Dividend income from established companies</li>
                      <li>Ownership stake in businesses you believe in</li>
                    </ul>
                    
                    <h5>Considerations:</h5>
                    <ul>
                      <li>Higher volatility and risk compared to other investments</li>
                      <li>Requires research and monitoring or professional management</li>
                      <li>Best suited for long-term investment horizons (5+ years)</li>
                    </ul>
                    
                    <h5>Getting Started:</h5>
                    <p>
                      Begin with a diversified portfolio through index funds before selecting individual stocks.
                      Consider dollar-cost averaging by investing a fixed amount regularly regardless of market conditions.
                    </p>
                    
                    <div className="risk-return-indicator">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Risk Level:</span>
                        <span>Moderate to High</span>
                      </div>
                      <div className="progress">
                        <div className="progress-bar bg-warning" role="progressbar" style={{width: '75%'}} aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}></div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
                
                <Tab.Pane eventKey="mutual-funds">
                  <div className="investment-content">
                    <h3>Mutual Funds & ETFs</h3>
                    <p>
                      Mutual funds and Exchange-Traded Funds (ETFs) pool money from multiple investors to purchase a diversified portfolio of stocks, bonds, or other securities.
                    </p>
                    
                    <h5>Key Benefits:</h5>
                    <ul>
                      <li>Instant diversification across multiple securities</li>
                      <li>Professional management (for actively managed funds)</li>
                      <li>Lower risk through diversification</li>
                      <li>Options for various investment goals and risk tolerances</li>
                      <li>ETFs offer intraday trading flexibility</li>
                    </ul>
                    
                    <h5>Considerations:</h5>
                    <ul>
                      <li>Management fees and expense ratios reduce returns</li>
                      <li>Actively managed funds may underperform market indexes</li>
                      <li>Less control over specific investments in the portfolio</li>
                    </ul>
                    
                    <h5>Getting Started:</h5>
                    <p>
                      Look for low-cost index funds or ETFs that track major market indexes like the S&P 500.
                      Consider target-date funds that automatically adjust risk as you approach retirement.
                    </p>
                    
                    <div className="risk-return-indicator">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Risk Level:</span>
                        <span>Low to Moderate</span>
                      </div>
                      <div className="progress">
                        <div className="progress-bar bg-success" role="progressbar" style={{width: '50%'}} aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}></div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
                
                <Tab.Pane eventKey="real-estate">
                  <div className="investment-content">
                    <h3>Real Estate</h3>
                    <p>
                      Real estate investments involve purchasing property for rental income or price appreciation over time.
                    </p>
                    
                    <h5>Key Benefits:</h5>
                    <ul>
                      <li>Potential for both rental income and property value appreciation</li>
                      <li>Tangible asset that can serve as inflation hedge</li>
                      <li>Tax advantages through depreciation and mortgage interest deductions</li>
                      <li>Ability to leverage investments with mortgage financing</li>
                    </ul>
                    
                    <h5>Considerations:</h5>
                    <ul>
                      <li>High initial capital requirement</li>
                      <li>Less liquidity compared to stocks and bonds</li>
                      <li>Property management responsibilities or costs</li>
                      <li>Market-dependent and location-specific risks</li>
                    </ul>
                    
                    <h5>Getting Started:</h5>
                    <p>
                      Consider Real Estate Investment Trusts (REITs) for lower-cost entry into real estate investing.
                      Research local markets thoroughly before direct property investment.
                    </p>
                    
                    <div className="risk-return-indicator">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Risk Level:</span>
                        <span>Moderate</span>
                      </div>
                      <div className="progress">
                        <div className="progress-bar bg-info" role="progressbar" style={{width: '60%'}} aria-valuenow={60} aria-valuemin={0} aria-valuemax={100}></div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
                
                <Tab.Pane eventKey="gold-silver">
                  <div className="investment-content">
                    <h3>Gold & Silver</h3>
                    <p>
                      Precious metals like gold and silver have been stores of value for thousands of years and often serve as hedges against inflation and economic uncertainty.
                    </p>
                    
                    <h5>Key Benefits:</h5>
                    <ul>
                      <li>Traditional hedge against inflation and currency devaluation</li>
                      <li>Historically maintains value during economic downturns</li>
                      <li>Physical asset not dependent on any company's performance</li>
                      <li>Global recognition and liquidity</li>
                    </ul>
                    
                    <h5>Considerations:</h5>
                    <ul>
                      <li>No passive income generation (dividends or interest)</li>
                      <li>Storage and insurance costs for physical metals</li>
                      <li>Price volatility in short to medium term</li>
                      <li>May underperform other assets during economic growth periods</li>
                    </ul>
                    
                    <h5>Getting Started:</h5>
                    <p>
                      Consider gold or silver ETFs for easier trading without physical storage concerns.
                      Limit precious metals to 5-10% of your overall investment portfolio for diversification.
                    </p>
                    
                    <div className="risk-return-indicator">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Risk Level:</span>
                        <span>Moderate</span>
                      </div>
                      <div className="progress">
                        <div className="progress-bar bg-info" role="progressbar" style={{width: '55%'}} aria-valuenow={55} aria-valuemin={0} aria-valuemax={100}></div>
                      </div>
                    </div>
                  </div>
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>

        {/* Investment Strategy */}
        <Row className="mt-5">
          <Col>
            <div className="strategy-section">
              <h2 className="section-title mb-4">Building Your Investment Strategy</h2>
              
              <div className="strategy-steps">
                <div className="strategy-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h5>Define Your Goals</h5>
                    <p>
                      Determine what you're investing for (retirement, home purchase, education) and your time horizon.
                      Different goals require different investment approaches.
                    </p>
                  </div>
                </div>
                
                <div className="strategy-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h5>Assess Your Risk Tolerance</h5>
                    <p>
                      Understand how much volatility you can emotionally and financially handle.
                      Younger investors with longer time horizons can typically accept more risk.
                    </p>
                  </div>
                </div>
                
                <div className="strategy-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h5>Diversify Your Portfolio</h5>
                    <p>
                      Spread investments across different asset classes (stocks, bonds, real estate) and within those classes.
                      Diversification helps reduce risk while maintaining return potential.
                    </p>
                  </div>
                </div>
                
                <div className="strategy-step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h5>Start Early and Be Consistent</h5>
                    <p>
                      The power of compound interest works best over time. Even small regular investments can grow significantly.
                      Set up automatic contributions to maintain discipline.
                    </p>
                  </div>
                </div>
                
                <div className="strategy-step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h5>Review and Rebalance</h5>
                    <p>
                      Periodically review your portfolio and rebalance to maintain your target asset allocation.
                      Consider rebalancing annually or when allocations drift significantly.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="strategy-note mt-4">
                <p>
                  <strong>Note:</strong> This information is for educational purposes only and not financial advice.
                  Consider consulting with a financial advisor for personalized investment guidance.
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Investments;