import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { schemeService } from '../services/schemeService';
import { buildLifeEventJourneys } from '../utils/schemeInsights';

export default function HomePage() {
  const [stats, setStats] = useState(null);
  const [recentSchemes, setRecentSchemes] = useState([]);
  const [allSchemes, setAllSchemes] = useState([]);
  const [selectedJourney, setSelectedJourney] = useState('student-launch');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, schemesRes] = await Promise.all([
        schemeService.getStats(),
        schemeService.getAllSchemes(),
      ]);
      setStats(statsRes.data.stats);
      setRecentSchemes(schemesRes.data.data.slice(0, 3));
      setAllSchemes(schemesRes.data.data || []);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const journeys = buildLifeEventJourneys(allSchemes);
  const activeJourney = journeys.find((journey) => journey.id === selectedJourney) || journeys[0];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Government Schemes You're Eligible For
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Simple, Quick, and Accurate Matching with 50+ Government Schemes
            </p>
            <Link
              to="/find-schemes"
              className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition"
            >
              Get Started →
            </Link>
          </div>
        </section>

        {stats && (
          <section className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-4xl font-bold text-blue-600">{stats.totalSchemes}</p>
                <p className="text-gray-600 mt-2">Government Schemes</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-4xl font-bold text-blue-600">{stats.totalStatesSupported}</p>
                <p className="text-gray-600 mt-2">States Supported</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-4xl font-bold text-blue-600">{stats.totalUsers}+</p>
                <p className="text-gray-600 mt-2">Users Served</p>
              </div>
            </div>
          </section>
        )}

        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Why Choose Government Scheme Finder?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-4xl mb-4">🎯</p>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Smart Matching</h3>
              <p className="text-gray-600">
                Advanced eligibility algorithm matches you with relevant schemes based on your profile.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-4xl mb-4">💾</p>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Save for Later</h3>
              <p className="text-gray-600">
                Bookmark your favorite schemes and access them anytime from your saved list.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-4xl mb-4">📱</p>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Mobile Friendly</h3>
              <p className="text-gray-600">
                Access the platform on any device with our responsive design.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
            New Differentiator Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Scheme Stack Optimizer</h3>
              <p className="text-gray-600">See the best combination of schemes to apply for first, instead of browsing one scheme at a time.</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Why Not Eligible Coach</h3>
              <p className="text-gray-600">Understand exactly what is missing and how close you are to each near-match scheme.</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Household Benefit Map</h3>
              <p className="text-gray-600">Plan scheme coverage for an entire family and see all unique opportunities across members.</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Readiness Center</h3>
              <p className="text-gray-600">Track deadlines and keep a reusable document vault so applications can move faster.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link to="/household-planner" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition text-center">
              Open Household Map
            </Link>
            <Link to="/readiness-center" className="inline-block bg-white hover:bg-gray-100 text-blue-700 font-bold py-3 px-6 rounded-lg border border-blue-200 transition text-center">
              Open Readiness Center
            </Link>
          </div>
        </section>

        {journeys.length > 0 && activeJourney && (
          <section className="container mx-auto px-4 py-12">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide">Life Event Journey Builder</p>
                  <h2 className="text-3xl font-bold text-gray-800 mt-2">Start from a real life situation, not a search box</h2>
                  <p className="text-gray-600 mt-3">
                    Pick a journey and the app builds a ready-made scheme path that covers the most important stages for that life event.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                {journeys.map((journey) => (
                  <button
                    key={journey.id}
                    type="button"
                    onClick={() => setSelectedJourney(journey.id)}
                    className={`px-4 py-2 rounded-full border font-semibold transition ${
                      selectedJourney === journey.id
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-blue-300'
                    }`}
                  >
                    {journey.title}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                  <h3 className="text-xl font-bold text-gray-800">{activeJourney.title}</h3>
                  <p className="text-gray-600 mt-2">{activeJourney.profile}</p>
                  <div className="mt-5 space-y-3">
                    {activeJourney.schemes.map((scheme, index) => (
                      <div key={scheme._id} className="bg-white border border-blue-100 rounded-xl p-4">
                        <p className="text-sm font-semibold text-blue-700">Stage {index + 1}</p>
                        <p className="font-bold text-gray-800 mt-1">{scheme.name}</p>
                        <p className="text-sm text-gray-600 mt-1">{scheme.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                  <h3 className="text-xl font-bold text-gray-800">Why this is different</h3>
                  <div className="mt-4 space-y-3 text-sm text-gray-700">
                    <p>It groups schemes into a real-world sequence instead of making users guess what to apply for first.</p>
                    <p>It reduces confusion for students, women, farmers, and small business owners who need a guided path, not just a long list.</p>
                    <p>It turns discovery into an action journey, which is still very uncommon in scheme tools.</p>
                  </div>
                  <Link
                    to="/find-schemes"
                    className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-5 rounded-lg transition"
                  >
                    Build My Scheme Journey
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="bg-blue-50 py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
                <h4 className="font-bold text-gray-800 mb-2">Fill Form</h4>
                <p className="text-gray-600 text-sm">Enter your basic details</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
                <h4 className="font-bold text-gray-800 mb-2">Submit</h4>
                <p className="text-gray-600 text-sm">Submit your information</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
                <h4 className="font-bold text-gray-800 mb-2">Discover</h4>
                <p className="text-gray-600 text-sm">See eligible schemes</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">4</div>
                <h4 className="font-bold text-gray-800 mb-2">Apply</h4>
                <p className="text-gray-600 text-sm">Apply on official websites</p>
              </div>
            </div>
          </div>
        </section>

        {recentSchemes.length > 0 && (
          <section className="container mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Popular Schemes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentSchemes.map((scheme) => (
                <div key={scheme._id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{scheme.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{scheme.description}</p>
                  <Link to="/find-schemes" className="text-blue-600 hover:text-blue-800 font-semibold">
                    Learn More →
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="bg-gray-100 py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-bold text-gray-800 mb-2">Is this service free?</h3>
                <p className="text-gray-600">Yes! Government Scheme Finder is completely free to use for everyone.</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-bold text-gray-800 mb-2">How are my details secured?</h3>
                <p className="text-gray-600">Your information is only used to find eligible schemes and is not shared with third parties.</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-bold text-gray-800 mb-2">Can I apply directly from this platform?</h3>
                <p className="text-gray-600">We show you eligible schemes and provide links to official websites for application.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
