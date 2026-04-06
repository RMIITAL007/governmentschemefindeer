import React from 'react';

export default function SchemeCard({ scheme, isFavorited, onFavoriteClick, onDetailsClick }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-l-4 border-blue-500">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{scheme.name}</h3>
          <p className="text-gray-600 text-sm line-clamp-2">{scheme.description}</p>
        </div>
      </div>

      {scheme.matchPercentage && (
        <div className="mb-4 flex items-center">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${scheme.matchPercentage}%` }}
            ></div>
          </div>
          <span className="ml-3 font-bold text-green-600 text-sm whitespace-nowrap">
            {scheme.matchPercentage}% Match
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        {scheme.eligibility?.income?.max && (
          <div className="bg-blue-50 p-2 rounded">
            <p className="text-gray-600">Max Income</p>
            <p className="font-semibold text-gray-800">₹{scheme.eligibility.income.max.toLocaleString()}</p>
          </div>
        )}
        {scheme.eligibility?.minAge && (
          <div className="bg-blue-50 p-2 rounded">
            <p className="text-gray-600">Age Range</p>
            <p className="font-semibold text-gray-800">{scheme.eligibility.minAge} - {scheme.eligibility.maxAge || '∞'}</p>
          </div>
        )}
      </div>

      {scheme.benefits && scheme.benefits.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">Key Benefits:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            {scheme.benefits.slice(0, 2).map((benefit, idx) => (
              <li key={idx} className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                {benefit}
              </li>
            ))}
            {scheme.benefits.length > 2 && (
              <li className="text-blue-600 font-semibold">+{scheme.benefits.length - 2} more benefits</li>
            )}
          </ul>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={onDetailsClick}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition text-sm"
        >
          View Details
        </button>
        <button
          onClick={onFavoriteClick}
          className={`px-4 py-2 rounded transition font-bold text-sm ${
            isFavorited
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
          }`}
        >
          {isFavorited ? '❤️ Saved' : '🤍'}
        </button>
      </div>
    </div>
  );
}
