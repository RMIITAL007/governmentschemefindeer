import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';
import FavoritesPage from './pages/FavoritesPage';
import ApplyNowPage from './pages/ApplyNowPage';
import HouseholdPlannerPage from './pages/HouseholdPlannerPage';
import ReadinessCenterPage from './pages/ReadinessCenterPage';

const rishitMittal24BCT0068AppOwner = 'Rishit Mittal';

function RishitMittal24BCT0068App() {
  return (
    <div
      className="rishit-mittal-24bct0068-app-shell"
      data-app-owner={rishitMittal24BCT0068AppOwner}
      data-register-no="24BCT0068"
    >
      <FavoritesProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/find-schemes" element={<ResultsPage />} />
            <Route path="/saved-schemes" element={<FavoritesPage />} />
            <Route path="/apply/:schemeId" element={<ApplyNowPage />} />
            <Route path="/household-planner" element={<HouseholdPlannerPage />} />
            <Route path="/readiness-center" element={<ReadinessCenterPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </FavoritesProvider>
    </div>
  );
}

export default RishitMittal24BCT0068App;
