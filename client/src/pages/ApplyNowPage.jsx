import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { schemeService } from '../services/schemeService';
import { LAST_PROFILE_STORAGE_KEY, readJsonStorage, writeJsonStorage } from '../utils/storage';
import { getDirectApplyLink } from '../utils/applicationLinks';

const buildDraftStorageKey = (schemeId) => `gov-scheme-finder:application-draft:${schemeId}`;
const APPLICANT_PROFILE_STORAGE_KEY = 'gov-scheme-finder:applicant-profile';

const PROFILE_FIELDS = [
  { key: 'fullName', label: 'Full Name', type: 'text', required: true },
  { key: 'age', label: 'Age', type: 'number', required: true },
  { key: 'gender', label: 'Gender', type: 'text', required: true },
  { key: 'phone', label: 'Mobile Number', type: 'tel', required: true },
  { key: 'email', label: 'Email Address', type: 'email' },
  { key: 'income', label: 'Annual Income', type: 'number', required: true },
  { key: 'state', label: 'State', type: 'text', required: true },
  { key: 'district', label: 'District', type: 'text' },
  { key: 'address', label: 'Address', type: 'text', required: true },
  { key: 'profession', label: 'Profession', type: 'text', required: true },
  { key: 'category', label: 'Category', type: 'text', required: true },
  { key: 'educationLevel', label: 'Education Level', type: 'text', required: true },
  { key: 'aadhaarNumber', label: 'Aadhaar Number', type: 'text' },
  { key: 'bankName', label: 'Bank Name', type: 'text' },
  { key: 'accountNumber', label: 'Account Number', type: 'text' },
  { key: 'ifscCode', label: 'IFSC Code', type: 'text' },
  { key: 'guardianName', label: 'Guardian Name', type: 'text' }
];

const formatCurrency = (value) => {
  const amount = Number.parseInt(value, 10);
  if (Number.isNaN(amount)) {
    return 'Not provided';
  }
  return `₹${amount.toLocaleString()}`;
};

const getInitialApplicationForm = (profile = {}) => ({
  fullName: '',
  age: profile.age || '',
  gender: profile.gender || '',
  phone: '',
  email: '',
  income: profile.income || '',
  state: profile.state || '',
  district: '',
  address: '',
  profession: profile.profession || '',
  category: profile.category || '',
  educationLevel: profile.educationLevel || '',
  aadhaarNumber: '',
  bankName: '',
  accountNumber: '',
  ifscCode: '',
  guardianName: ''
});

const buildSummary = (scheme, formData) => {
  if (!scheme || !formData) {
    return '';
  }

  return [
    `Application draft prepared for ${scheme.name}.`,
    `Applicant name: ${formData.fullName || 'Not provided'}.`,
    `Age: ${formData.age || 'Not provided'}, Gender: ${formData.gender || 'Not provided'}, Category: ${formData.category || 'Not provided'}.`,
    `State: ${formData.state || 'Not provided'}, District: ${formData.district || 'Not provided'}, Address: ${formData.address || 'Not provided'}.`,
    `Profession: ${formData.profession || 'Not provided'}, Education: ${formData.educationLevel || 'Not provided'}, Annual income: ${formatCurrency(formData.income)}.`,
    `Mobile: ${formData.phone || 'Not provided'}, Email: ${formData.email || 'Not provided'}.`,
    `Aadhaar: ${formData.aadhaarNumber || 'Not provided'}, Bank: ${formData.bankName || 'Not provided'}, Account: ${formData.accountNumber || 'Not provided'}, IFSC: ${formData.ifscCode || 'Not provided'}.`,
    `Guardian name: ${formData.guardianName || 'Not provided'}.`
  ].join(' ');
};

export default function ApplyNowPage() {
  const { schemeId } = useParams();
  const [scheme, setScheme] = useState(null);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState(null);
  const [documentUploads, setDocumentUploads] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const directApplyLink = getDirectApplyLink(scheme);

  useEffect(() => {
    const loadPage = async () => {
      try {
        setLoading(true);
        const schemeResponse = await schemeService.getSchemeById(schemeId);
        setScheme(schemeResponse.data.data);

        const parsedProfile = readJsonStorage(LAST_PROFILE_STORAGE_KEY, null);
        setProfile(parsedProfile);
        const savedApplicantProfile = readJsonStorage(APPLICANT_PROFILE_STORAGE_KEY, null);

        const draftKey = buildDraftStorageKey(schemeId);
        const savedDraft = readJsonStorage(draftKey, null);

        if (savedDraft) {
          setFormData(savedDraft.formData);
          setDocumentUploads(savedDraft.documentUploads || {});
        } else if (savedApplicantProfile) {
          setFormData(savedApplicantProfile);
        } else {
          setFormData(getInitialApplicationForm(parsedProfile || {}));
        }
      } catch (loadError) {
        console.error('Error loading apply page:', loadError);
        setError('Unable to load the scheme application details right now.');
      } finally {
        setLoading(false);
      }
    };

    loadPage();
  }, [schemeId]);

  const summaryText = useMemo(() => buildSummary(scheme, formData), [scheme, formData]);

  const completedFieldsCount = useMemo(() => {
    if (!formData) {
      return 0;
    }

    return PROFILE_FIELDS.filter(({ key }) => Boolean(formData[key])).length;
  }, [formData]);

  const totalFields = PROFILE_FIELDS.length;
  const totalDocuments = scheme?.documents?.length || 0;
  const uploadedDocumentCount = useMemo(
    () => Object.values(documentUploads).filter(Boolean).length,
    [documentUploads]
  );

  const progressSteps = useMemo(() => [
    { label: 'Scheme fetched', done: Boolean(scheme) },
    { label: 'Application form filled', done: completedFieldsCount >= 10 },
    { label: 'Documents attached', done: totalDocuments === 0 ? true : uploadedDocumentCount === totalDocuments },
    { label: 'Summary prepared', done: Boolean(summaryText) }
  ], [scheme, completedFieldsCount, totalDocuments, uploadedDocumentCount, summaryText]);

  const progressPercentage = useMemo(() => {
    const done = progressSteps.filter((step) => step.done).length;
    return Math.round((done / progressSteps.length) * 100);
  }, [progressSteps]);

  const handleFieldChange = (key, value) => {
    setFormData((current) => ({
      ...current,
      [key]: value
    }));
    setSavedMessage('');
  };

  const handleSaveDraft = () => {
    const draftKey = buildDraftStorageKey(schemeId);
    writeJsonStorage(
      draftKey,
      {
        formData,
        documentUploads
      }
    );
    setSavedMessage('Application form draft saved on this device.');
  };

  const handleSaveApplicantProfile = () => {
    writeJsonStorage(APPLICANT_PROFILE_STORAGE_KEY, formData);
    setSavedMessage('Applicant profile saved for quick reuse across schemes.');
  };

  const handleUseProfileData = () => {
    if (!profile) {
      return;
    }

    setFormData((current) => ({
      ...current,
      age: profile.age || current.age,
      gender: profile.gender || current.gender,
      income: profile.income || current.income,
      state: profile.state || current.state,
      profession: profile.profession || current.profession,
      category: profile.category || current.category,
      educationLevel: profile.educationLevel || current.educationLevel
    }));
    setSavedMessage('Eligibility profile data copied into the application form.');
  };

  const handleDocumentUpload = (documentName, file) => {
    setDocumentUploads((current) => ({
      ...current,
      [documentName]: file ? file.name : ''
    }));
    setSavedMessage('');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyField = async (label, value) => {
    if (!value) {
      setCopyMessage(`No value saved yet for ${label}.`);
      return;
    }

    try {
      await navigator.clipboard.writeText(String(value));
      setCopyMessage(`${label} copied.`);
    } catch (copyError) {
      console.error('Copy failed:', copyError);
      setCopyMessage(`Unable to copy ${label} right now.`);
    }
  };

  const handleDownloadSummary = () => {
    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${scheme?.name || 'application-form'}-summary.txt`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : error ? (
          <div className="max-w-3xl mx-auto bg-red-100 border border-red-300 text-red-700 rounded-xl p-6">
            {error}
          </div>
        ) : (
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-2xl p-8 shadow-lg">
              <p className="text-blue-100 text-sm font-semibold uppercase tracking-wide">Application Form</p>
              <h2 className="text-3xl font-bold mt-2">{scheme?.name}</h2>
              <p className="text-blue-100 mt-3">
                This is your in-app government scheme application form. Fill it here, save the draft, upload your required documents, and then continue to the official portal for final submission.
              </p>
            </div>

            {!formData && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Profile Needed First</h3>
                <p className="text-gray-700 mb-4">
                  We could not find your saved eligibility profile yet. Complete the Government Eligible Scheme Form once, and we will prefill this application form for you.
                </p>
                <Link
                  to="/find-schemes"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-lg transition"
                >
                  Open Government Scheme Form
                </Link>
              </div>
            )}

            {formData && (
              <>
                <div className="bg-white rounded-2xl shadow p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Application Progress Tracker</h3>
                      <p className="text-gray-600 mt-1">Track how much of the scheme application form is complete.</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-blue-700">{progressPercentage}%</p>
                      <p className="text-sm text-gray-500">Application draft ready</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-5">
                    <div className="bg-blue-600 h-3 rounded-full transition-all" style={{ width: `${progressPercentage}%` }}></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {progressSteps.map((step) => (
                      <div key={step.label} className={`rounded-lg border p-3 ${step.done ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <p className={`font-semibold ${step.done ? 'text-green-700' : 'text-gray-700'}`}>
                          {step.done ? '✓' : '○'} {step.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Government Scheme Application Form</h3>
                      <p className="text-gray-600 mt-1">Complete the application details here before you continue to the official portal.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={handleUseProfileData}
                        className="bg-white hover:bg-gray-100 text-gray-800 font-bold py-2.5 px-4 rounded-lg border border-gray-300 transition"
                      >
                        Use Eligibility Data
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveApplicantProfile}
                        className="bg-white hover:bg-gray-100 text-gray-800 font-bold py-2.5 px-4 rounded-lg border border-gray-300 transition"
                      >
                        Save Applicant Profile
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveDraft}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-lg transition"
                      >
                        Save Draft
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PROFILE_FIELDS.map((field) => (
                      <div key={field.key} className={field.key === 'address' ? 'md:col-span-2' : ''}>
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            {field.label}{field.required ? ' *' : ''}
                          </label>
                          <button
                            type="button"
                            onClick={() => handleCopyField(field.label, formData[field.key])}
                            className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                          >
                            Copy
                          </button>
                        </div>
                        {field.key === 'address' ? (
                          <textarea
                            value={formData[field.key] || ''}
                            onChange={(event) => handleFieldChange(field.key, event.target.value)}
                            rows="3"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <input
                            type={field.type}
                            value={formData[field.key] || ''}
                            onChange={(event) => handleFieldChange(field.key, event.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {copyMessage && (
                    <div className="mt-4 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg p-3 text-sm">
                      {copyMessage}
                    </div>
                  )}

                  {savedMessage && (
                    <div className="mt-4 bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 text-sm">
                      {savedMessage}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Document Checklist and Upload Boxes</h3>
                    <div className="space-y-4">
                      {(scheme?.documents || []).map((documentName) => (
                        <div key={documentName} className="border border-gray-200 rounded-xl p-4">
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <p className="font-semibold text-gray-800">{documentName}</p>
                            <span className={`text-sm font-semibold ${documentUploads[documentName] ? 'text-green-600' : 'text-gray-400'}`}>
                              {documentUploads[documentName] ? 'Uploaded' : 'Pending'}
                            </span>
                          </div>
                          <input
                            type="file"
                            onChange={(event) => handleDocumentUpload(documentName, event.target.files?.[0])}
                            className="block w-full text-sm text-gray-600"
                          />
                          {documentUploads[documentName] && (
                            <p className="text-sm text-gray-500 mt-2">Selected file: {documentUploads[documentName]}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Pre-Application Summary</h3>
                        <p className="text-gray-600 mt-1">This summary updates automatically from the application form.</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          type="button"
                          onClick={handlePrint}
                          className="bg-white hover:bg-gray-100 text-gray-800 font-bold py-2.5 px-4 rounded-lg border border-gray-300 transition"
                        >
                          Print Summary
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadSummary}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-lg transition"
                        >
                          Download Summary
                        </button>
                      </div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                      <p className="text-gray-700 leading-7">{summaryText}</p>
                    </div>
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="bg-blue-50 rounded-lg p-3">
                        <p className="text-gray-500">Completed Fields</p>
                        <p className="font-semibold text-gray-800">{completedFieldsCount} / {totalFields}</p>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-3">
                        <p className="text-gray-500">Uploaded Documents</p>
                        <p className="font-semibold text-gray-800">{uploadedDocumentCount} / {totalDocuments}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Final Step</h3>
                  <p className="text-gray-700 mb-5">
                    Your application form is prepared here, but the final official submission still happens on the government portal for this scheme.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to="/find-schemes"
                      className="inline-block text-center bg-white hover:bg-gray-100 text-gray-800 font-bold py-3 px-5 rounded-lg border border-gray-300 transition"
                    >
                      Edit Government Scheme Form
                    </Link>
                    {directApplyLink && (
                      <a
                        href={directApplyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-5 rounded-lg transition"
                      >
                        Continue to Direct Apply
                      </a>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
