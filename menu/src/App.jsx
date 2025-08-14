import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TimeAttackPage from './components/TimeAttack.jsx';
import HomePage from './components/HomePage.jsx';
import DriftPage from './components/DriftPage.jsx';
import ForzaPage from './components/ForzaPage.jsx';
import Menu from './components/Menu.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <div>
        <Menu />
        <div className="page">
          <Routes>
            <Route path="/" element={<HomePage />} exact />
            <Route path="/drift" element={<DriftPage />} />
            <Route path="/timeattack" element={<TimeAttackPage />} />
            <Route path="/forza" element={<ForzaPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;