import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <Link to="/" className="text-3xl font-bold inline-block">🏛️ Government Scheme Finder</Link>
            <p className="text-blue-100 mt-1">Find schemes you are eligible for</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <Link to="/find-schemes" className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition">Scheme Form</Link>
            <Link to="/household-planner" className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition">Household Map</Link>
            <Link to="/readiness-center" className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition">Readiness Center</Link>
            <Link to="/saved-schemes" className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition">Saved Schemes</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
