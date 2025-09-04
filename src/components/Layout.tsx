import React from 'react';
import Navbar from './Navbar';
import { Container } from 'react-bootstrap';
import '../styles/Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout-wrapper">
      <Navbar />
      <main className="main-content">
        <Container>
          {children}
        </Container>
      </main>
    </div>
  );
};

export default Layout;