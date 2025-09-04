import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';
import './App.css';


const Home = React.lazy(() => import('./pages/Home/Home'));
const Savings = React.lazy(() => import('./pages/Savings/Savings'));
const Investments = React.lazy(() => import('./pages/Investments/Investments'));
const About = React.lazy(() => import('./pages/About/About'));

function App() {
  return (
    <Router>
      <React.Suspense fallback={<div className="loading-spinner">Loading...</div>}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/savings" element={<Savings />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </React.Suspense>
    </Router>
  );
}

export default App;
