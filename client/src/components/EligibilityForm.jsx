import React, { useEffect, useState } from 'react';

const DEFAULT_FORM_DATA = {
  age: '',
  gender: 'Male',
  income: '',
  state: 'Select State',
  profession: 'Student',
  category: 'General',
  educationLevel: 'Graduate'
};

const STATE_OPTIONS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];

export default function EligibilityForm({ onSubmit, initialValues = null }) {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const hasInitialValues = Boolean(
    initialValues && (initialValues.age || initialValues.income || initialValues.state)
  );

  useEffect(() => {
    if (!initialValues) {
      return;
    }

    setFormData({
      age: initialValues.age ? String(initialValues.age) : '',
      gender: initialValues.gender || DEFAULT_FORM_DATA.gender,
      income: initialValues.income ? String(initialValues.income) : '',
      state: initialValues.state || DEFAULT_FORM_DATA.state,
      profession: initialValues.profession || DEFAULT_FORM_DATA.profession,
      category: initialValues.category || DEFAULT_FORM_DATA.category,
      educationLevel: initialValues.educationLevel || DEFAULT_FORM_DATA.educationLevel
    });
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.age || !formData.income || formData.state === 'Select State') {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message || 'Error finding schemes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Government Eligible Scheme Form</h2>
        <p className="text-gray-600 text-center mb-6">Fill this government scheme eligibility form to discover the schemes that best match your profile.</p>

        {hasInitialValues && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-sm text-green-900">
                Earlier information found. Your last submitted profile has been loaded into the form.
              </p>
              <button
                type="button"
                onClick={() => setFormData(DEFAULT_FORM_DATA)}
                className="text-sm font-semibold text-green-800 hover:text-green-900"
              >
                Clear form
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Age *</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="0"
                max="100"
                placeholder="Enter your age"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Income (₹) *</label>
              <input
                type="number"
                name="income"
                value={formData.income}
                onChange={handleChange}
                min="0"
                placeholder="Enter annual income"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">State *</label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Select State</option>
                {STATE_OPTIONS.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Profession</label>
              <select
                name="profession"
                value={formData.profession}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Student</option>
                <option>Farmer</option>
                <option>Business Owner</option>
                <option>Unemployed</option>
                <option>Salaried</option>
                <option>Self-employed</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>General</option>
                <option>OBC</option>
                <option>SC</option>
                <option>ST</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Education Level</label>
              <select
                name="educationLevel"
                value={formData.educationLevel}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>10th</option>
                <option>12th</option>
                <option>Diploma</option>
                <option>Graduate</option>
                <option>Post-graduate</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Checking Eligibility...' : 'Check Government Eligible Schemes'}
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          (* Required fields)
        </p>
      </div>
    </div>
  );
}
