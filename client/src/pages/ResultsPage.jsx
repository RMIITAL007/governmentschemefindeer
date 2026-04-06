import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EligibilityForm from '../components/EligibilityForm';
import SchemeCard from '../components/SchemeCard';
import SchemeDetailsModal from '../components/SchemeDetailsModal';
import { schemeService } from '../services/schemeService';
import { FavoritesContext } from '../context/FavoritesContext';
import {
  buildMissedBenefitsDetector,
  buildRoadmapEngine,
  buildStackOptimizer,
  buildThirtyDayPlanner
} from '../utils/schemeInsights';
import {
  DOCUMENT_VAULT_STORAGE_KEY,
  LAST_PROFILE_STORAGE_KEY,
  readJsonStorage,
  writeJsonStorage
} from '../utils/storage';
import { getDirectApplyLink } from '../utils/applicationLinks';

export default function ResultsPage() {
  const { isFavorited, toggleFavorite, deviceId } = React.useContext(FavoritesContext);
  const [schemes, setSchemes] = useState([]);
  const [allSchemes, setAllSchemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [prefillProfile, setPrefillProfile] = useState(null);
  const [vaultItems, setVaultItems] = useState([]);

  useEffect(() => {
    const parsedProfile = readJsonStorage(LAST_PROFILE_STORAGE_KEY, null);
    if (parsedProfile) {
      setPrefillProfile(parsedProfile);
    }

    setVaultItems(readJsonStorage(DOCUMENT_VAULT_STORAGE_KEY, []));
  }, []);

  const handleFindSchemes = async (formData) => {
    setLoading(true);
    setError('');
    setSearched(true);

    try {
      const [eligibleResponse, allSchemesResponse] = await Promise.all([
        schemeService.findEligibleSchemes(formData),
        schemeService.getAllSchemes()
      ]);
      setSchemes(eligibleResponse.data.eligibleSchemes || []);
      setAllSchemes(allSchemesResponse.data.data || []);
      setUserProfile(formData);
      setPrefillProfile(formData);
      writeJsonStorage(LAST_PROFILE_STORAGE_KEY, formData);
      
      if (eligibleResponse.data.eligibleCount === 0) {
        setError('No eligible schemes found. Try different criteria.');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error fetching schemes');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (scheme) => {
    setSelectedScheme(scheme);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedScheme(null);
  };

  const stackRecommendations = userProfile ? buildStackOptimizer(schemes) : [];
  const roadmap = buildRoadmapEngine(schemes, vaultItems);
  const missedBenefits = buildMissedBenefitsDetector(schemes);
  const thirtyDayPlanner = buildThirtyDayPlanner(schemes, vaultItems);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      {!searched ? (
        <div className="flex-1">
          <EligibilityForm onSubmit={handleFindSchemes} initialValues={prefillProfile} />
        </div>
      ) : (
        <div className="flex-1 container mx-auto px-4 py-8">
          <button
            onClick={() => setSearched(false)}
            className="mb-6 text-blue-600 hover:text-blue-800 font-semibold flex items-center"
          >
            ← Back to Government Scheme Form
          </button>

          {userProfile && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-bold text-gray-800 mb-2">Your Profile:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-700">
                <p><span className="font-semibold">Age:</span> {userProfile.age}</p>
                <p><span className="font-semibold">State:</span> {userProfile.state}</p>
                <p><span className="font-semibold">Income:</span> ₹{parseInt(userProfile.income).toLocaleString()}</p>
                <p><span className="font-semibold">Category:</span> {userProfile.category}</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {!error && schemes.length > 0 && (
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                🎉 You're Eligible for {schemes.length} Scheme{schemes.length !== 1 ? 's' : ''}!
              </h2>
              <p className="text-gray-600">
                Schemes are sorted by best match percentage. Open any scheme to see full information and use your saved form details.
              </p>
            </div>
          )}

          {!loading && stackRecommendations.length > 0 && (
            <div className="bg-white rounded-2xl shadow p-6 mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Scheme Stack Optimizer</h3>
              <p className="text-gray-600 mb-5">
                These are the strongest combinations to apply first so you cover multiple benefit areas instead of choosing schemes randomly.
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {stackRecommendations.slice(0, 4).map((stack) => (
                  <div key={stack.theme} className="border border-blue-100 bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide">{stack.theme} Stack</p>
                    <p className="text-gray-700 mt-2">{stack.explanation}</p>
                    <div className="mt-3 space-y-2">
                      {stack.schemes.map((scheme) => (
                        <div key={scheme._id} className="bg-white rounded-lg px-3 py-3 border border-blue-100">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-semibold text-gray-800">{scheme.name}</span>
                            <span className="text-sm text-blue-700 font-bold">{scheme.matchPercentage}%</span>
                          </div>
                          {getDirectApplyLink(scheme) && (
                            <a
                              href={getDirectApplyLink(scheme)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block mt-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                              Direct Apply →
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && schemes.length > 0 && (
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl shadow p-6 mb-6">
              <p className="text-emerald-100 text-sm font-semibold uppercase tracking-wide">Missed Benefits Detector</p>
              <h3 className="text-2xl font-bold mt-2">What happens if you do nothing?</h3>
              <p className="mt-3 text-emerald-50">{missedBenefits.message}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
                {missedBenefits.highValueSchemes.map((scheme) => (
                  <div key={scheme._id} className="bg-white/10 border border-white/20 rounded-xl p-4">
                    <p className="font-bold">{scheme.name}</p>
                    <p className="text-sm text-emerald-50 mt-1">
                      Potential value: {scheme.estimatedValue > 0 ? `₹${scheme.estimatedValue.toLocaleString()}` : 'Not publicly stated'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && roadmap.grouped.some((group) => group.schemes.length > 0) && (
            <div className="bg-white rounded-2xl shadow p-6 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Scheme Roadmap Engine</h3>
                  <p className="text-gray-600">
                    This is your application order, based on match quality, likely value, and whether your vault already has the required documents.
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl px-4 py-3 border border-blue-100">
                  <p className="text-sm text-blue-700 font-semibold">Estimated Total Benefit Value</p>
                  <p className="text-2xl font-bold text-blue-800">₹{roadmap.totalEstimatedValue.toLocaleString()}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {roadmap.grouped.map((group) => (
                  <div key={group.lane} className="rounded-xl border border-gray-200 p-4 bg-gray-50">
                    <h4 className="font-bold text-gray-800 mb-3">{group.lane}</h4>
                    <div className="space-y-3">
                      {group.schemes.map((scheme) => (
                        <div key={scheme._id} className="bg-white rounded-lg border border-gray-200 p-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="font-semibold text-gray-800">{scheme.name}</p>
                            <span className="text-sm font-bold text-blue-700">{scheme.matchPercentage}%</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            Estimated value: {scheme.estimatedValue > 0 ? `₹${scheme.estimatedValue.toLocaleString()}` : 'Value not stated'}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            {scheme.missingDocuments.length === 0
                              ? 'Document-ready from your vault'
                              : `${scheme.missingDocuments.length} document step${scheme.missingDocuments.length !== 1 ? 's' : ''} remaining`}
                          </p>
                          {getDirectApplyLink(scheme) && (
                            <a
                              href={getDirectApplyLink(scheme)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block mt-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                              Direct Apply →
                            </a>
                          )}
                        </div>
                      ))}
                      {group.schemes.length === 0 && (
                        <p className="text-sm text-gray-500">No schemes in this lane right now.</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && thirtyDayPlanner.some((week) => week.tasks.length > 0) && (
            <div className="bg-white rounded-2xl shadow p-6 mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">First 30 Days Action Planner</h3>
              <p className="text-gray-600 mb-5">
                This is your direct execution plan for the next month, built from your highest-value eligible schemes and current document readiness.
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {thirtyDayPlanner.map((week) => (
                  <div key={week.week} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide">{week.week}</p>
                    <p className="font-bold text-gray-800 mt-1">{week.focus}</p>
                    <div className="mt-3 space-y-2">
                      {week.tasks.map((task) => (
                        <div key={task} className="bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-700">
                          {task}
                        </div>
                      ))}
                      {week.tasks.length === 0 && (
                        <p className="text-sm text-gray-500">No tasks planned for this week yet.</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}

          {!loading && schemes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schemes.map((scheme) => (
                <SchemeCard
                  key={scheme._id}
                  scheme={scheme}
                  isFavorited={isFavorited(scheme._id)}
                  onFavoriteClick={() => toggleFavorite(scheme._id, scheme.name)}
                  onDetailsClick={() => handleOpenModal(scheme)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <SchemeDetailsModal
        scheme={selectedScheme}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        userProfile={userProfile}
        eligibleSchemes={schemes}
        deviceId={deviceId}
      />

      <Footer />
    </div>
  );
}
