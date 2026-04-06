import React from 'react';
import { Link } from 'react-router-dom';
import { analyzeSchemeForProfile, buildSchemeConflictDetails } from '../utils/schemeInsights';
import { getDirectApplyLink } from '../utils/applicationLinks';

export default function SchemeDetailsModal({ scheme, isOpen, onClose, userProfile, eligibleSchemes = [] }) {
  if (!isOpen || !scheme) return null;
  const personalizedInsight = analyzeSchemeForProfile(userProfile, scheme);
  const conflictDetails = buildSchemeConflictDetails(scheme, eligibleSchemes);
  const directApplyLink = getDirectApplyLink(scheme);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold">{scheme.name}</h2>
            {scheme.matchPercentage && (
              <p className="text-blue-100 mt-2">
                Eligibility Match: <span className="font-bold text-lg">{scheme.matchPercentage}%</span>
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-2xl font-bold hover:text-blue-200 transition"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">About the Scheme</h3>
            <p className="text-gray-600">{scheme.description}</p>
            {scheme.overview && (
              <p className="text-gray-600 mt-2 italic">{scheme.overview}</p>
            )}
          </div>

          {scheme.benefits && scheme.benefits.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Key Benefits</h3>
              <ul className="space-y-2">
                {scheme.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span className="text-gray-600">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Eligibility Criteria</h3>
            <div className="grid grid-cols-2 gap-4">
              {scheme.eligibility?.minAge && (
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-gray-600 font-semibold">Age Range</p>
                  <p className="text-gray-800 text-lg">{scheme.eligibility.minAge} - {scheme.eligibility.maxAge || '∞'} years</p>
                </div>
              )}
              {scheme.eligibility?.income?.max && (
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-gray-600 font-semibold">Income (Annual)</p>
                  <p className="text-gray-800 text-lg">Max ₹{scheme.eligibility.income.max.toLocaleString()}</p>
                </div>
              )}
              {scheme.eligibility?.categories && scheme.eligibility.categories.length > 0 && (
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-gray-600 font-semibold">Categories</p>
                  <p className="text-gray-800 text-lg">{scheme.eligibility.categories.join(', ')}</p>
                </div>
              )}
              {scheme.eligibility?.professions && scheme.eligibility.professions.length > 0 && (
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-gray-600 font-semibold">Professions</p>
                  <p className="text-gray-800 text-lg">{scheme.eligibility.professions.join(', ')}</p>
                </div>
              )}
            </div>
          </div>

          {personalizedInsight && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Personalized Fit for You</h3>
              <div className={`rounded-xl border p-4 ${personalizedInsight.isStrongFit ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
                <p className={`font-semibold ${personalizedInsight.isStrongFit ? 'text-green-700' : 'text-amber-700'}`}>
                  {personalizedInsight.matchPercentage}% profile fit
                </p>
                <p className="text-gray-700 mt-2">{personalizedInsight.personalAdvice}</p>
                <p className="text-gray-700 mt-2">{personalizedInsight.nextStep}</p>
                {personalizedInsight.missingReasons.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {personalizedInsight.missingReasons.map((reason) => (
                      <span key={reason} className="text-sm bg-white border border-amber-200 rounded-full px-3 py-1 text-gray-700">
                        {reason}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {conflictDetails.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Conflict Check for This Scheme</h3>
              <div className="space-y-3">
                {conflictDetails.map((conflict) => (
                  <div key={conflict.scheme._id} className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <p className="font-semibold text-gray-800">Potential overlap with {conflict.scheme.name}</p>
                      <span className="text-sm font-semibold text-rose-700">{conflict.severity}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2">{conflict.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {scheme.documents && scheme.documents.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Documents Required</h3>
              <ul className="space-y-2">
                {scheme.documents.map((doc, idx) => (
                  <li key={idx} className="flex items-center text-gray-600">
                    <span className="mr-2">📄</span>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scheme.applicationProcess && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">How to Apply</h3>
              <p className="text-gray-600">{scheme.applicationProcess}</p>
            </div>
          )}

          {scheme.contactInfo && (
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
              <p className="text-gray-600 font-semibold">Contact Information</p>
              <p className="text-gray-800">{scheme.contactInfo}</p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Link
              to={`/apply/${scheme._id}`}
              onClick={onClose}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition text-center"
            >
              Apply Now
            </Link>
            {directApplyLink && (
              <a
                href={directApplyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded transition text-center"
              >
                Direct Apply →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
