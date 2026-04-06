import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {
  DEADLINE_TRACKER_STORAGE_KEY,
  DOCUMENT_VAULT_STORAGE_KEY,
  readJsonStorage,
  writeJsonStorage
} from '../utils/storage';

export default function ReadinessCenterPage() {
  const [vaultItems, setVaultItems] = useState(() => readJsonStorage(DOCUMENT_VAULT_STORAGE_KEY, []));
  const [deadlines, setDeadlines] = useState(() => readJsonStorage(DEADLINE_TRACKER_STORAGE_KEY, []));
  const [docName, setDocName] = useState('');
  const [deadlineForm, setDeadlineForm] = useState({
    title: '',
    scheme: '',
    dueDate: ''
  });

  const addVaultItem = (file) => {
    if (!file) {
      return;
    }

    const nextItems = [
      ...vaultItems,
      {
        name: file.name,
        size: file.size,
        uploadedAt: new Date().toISOString()
      }
    ];
    setVaultItems(nextItems);
    writeJsonStorage(DOCUMENT_VAULT_STORAGE_KEY, nextItems);
  };

  const addNamedDocument = () => {
    if (!docName.trim()) {
      return;
    }

    const nextItems = [
      ...vaultItems,
      {
        name: docName.trim(),
        size: 0,
        uploadedAt: new Date().toISOString()
      }
    ];
    setVaultItems(nextItems);
    writeJsonStorage(DOCUMENT_VAULT_STORAGE_KEY, nextItems);
    setDocName('');
  };

  const addDeadline = () => {
    if (!deadlineForm.title || !deadlineForm.dueDate) {
      return;
    }

    const nextDeadlines = [
      ...deadlines,
      {
        ...deadlineForm,
        createdAt: new Date().toISOString()
      }
    ];
    setDeadlines(nextDeadlines);
    writeJsonStorage(DEADLINE_TRACKER_STORAGE_KEY, nextDeadlines);
    setDeadlineForm({ title: '', scheme: '', dueDate: '' });
  };

  const sortedDeadlines = [...deadlines].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl p-8 shadow-lg">
            <p className="text-orange-100 text-sm font-semibold uppercase tracking-wide">Readiness Center</p>
            <h2 className="text-3xl font-bold mt-2">Document Vault and Deadline Tracker</h2>
            <p className="text-orange-100 mt-3">
              Keep reusable documents in one place, then track upcoming application and renewal dates so benefits are never missed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Document Reuse Vault</h3>
              <div className="space-y-4">
                <input
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="Add a document name manually"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={addNamedDocument}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
                  >
                    Add Document
                  </button>
                  <input
                    type="file"
                    onChange={(e) => addVaultItem(e.target.files?.[0])}
                    className="block w-full text-sm text-gray-600"
                  />
                </div>
                <div className="space-y-3">
                  {vaultItems.map((item, index) => (
                    <div key={`${item.name}-${index}`} className="border border-gray-200 rounded-xl px-4 py-3">
                      <p className="font-semibold text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Added on {new Date(item.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                  {vaultItems.length === 0 && (
                    <p className="text-sm text-gray-500">No documents saved yet.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Renewal and Deadline Tracker</h3>
              <div className="grid grid-cols-1 gap-3 mb-4">
                <input
                  value={deadlineForm.title}
                  onChange={(e) => setDeadlineForm((current) => ({ ...current, title: e.target.value }))}
                  placeholder="Deadline title"
                  className="px-4 py-2 border border-gray-300 rounded-lg"
                />
                <input
                  value={deadlineForm.scheme}
                  onChange={(e) => setDeadlineForm((current) => ({ ...current, scheme: e.target.value }))}
                  placeholder="Scheme name"
                  className="px-4 py-2 border border-gray-300 rounded-lg"
                />
                <input
                  type="date"
                  value={deadlineForm.dueDate}
                  onChange={(e) => setDeadlineForm((current) => ({ ...current, dueDate: e.target.value }))}
                  className="px-4 py-2 border border-gray-300 rounded-lg"
                />
                <button
                  type="button"
                  onClick={addDeadline}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
                >
                  Add Deadline
                </button>
              </div>
              <div className="space-y-3">
                {sortedDeadlines.map((item, index) => (
                  <div key={`${item.title}-${index}`} className="border border-gray-200 rounded-xl px-4 py-3">
                    <p className="font-semibold text-gray-800">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.scheme || 'General reminder'}</p>
                    <p className="text-sm text-orange-600 mt-1">Due: {new Date(item.dueDate).toLocaleDateString()}</p>
                  </div>
                ))}
                {sortedDeadlines.length === 0 && (
                  <p className="text-sm text-gray-500">No deadlines tracked yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
