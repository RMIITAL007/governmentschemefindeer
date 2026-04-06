import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { schemeService } from '../services/schemeService';
import { buildHouseholdRecommendations } from '../utils/schemeInsights';

const EMPTY_MEMBER = {
  name: '',
  age: '',
  gender: 'Male',
  income: '',
  state: 'Maharashtra',
  profession: 'Student',
  category: 'General',
  educationLevel: 'Graduate'
};

export default function HouseholdPlannerPage() {
  const [allSchemes, setAllSchemes] = useState([]);
  const [members, setMembers] = useState([{ ...EMPTY_MEMBER, name: 'Member 1' }]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSchemes = async () => {
      try {
        const response = await schemeService.getAllSchemes();
        setAllSchemes(response.data.data || []);
      } catch (error) {
        console.error('Error loading schemes for household planner:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSchemes();
  }, []);

  const updateMember = (index, field, value) => {
    setMembers((current) =>
      current.map((member, memberIndex) =>
        memberIndex === index ? { ...member, [field]: value } : member
      )
    );
  };

  const addMember = () => {
    setMembers((current) => [
      ...current,
      { ...EMPTY_MEMBER, name: `Member ${current.length + 1}` }
    ]);
  };

  const normalizedMembers = members.map((member) => ({
    ...member,
    age: Number(member.age || 0),
    income: Number(member.income || 0)
  }));

  const recommendations = buildHouseholdRecommendations(normalizedMembers, allSchemes);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-gradient-to-r from-teal-600 to-blue-700 text-white rounded-2xl p-8 shadow-lg">
            <p className="text-teal-100 text-sm font-semibold uppercase tracking-wide">Household Benefit Map</p>
            <h2 className="text-3xl font-bold mt-2">Plan Schemes for the Full Family</h2>
            <p className="text-blue-100 mt-3">
              Instead of checking one person at a time, map benefits for every household member and see the total number of unique schemes your family can stack together.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Household Members</h3>
              <button
                type="button"
                onClick={addMember}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                Add Member
              </button>
            </div>

            <div className="space-y-5">
              {members.map((member, index) => (
                <div key={`${member.name}-${index}`} className="border border-gray-200 rounded-xl p-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input value={member.name} onChange={(e) => updateMember(index, 'name', e.target.value)} placeholder="Name" className="px-4 py-2 border border-gray-300 rounded-lg" />
                    <input value={member.age} onChange={(e) => updateMember(index, 'age', e.target.value)} type="number" placeholder="Age" className="px-4 py-2 border border-gray-300 rounded-lg" />
                    <input value={member.income} onChange={(e) => updateMember(index, 'income', e.target.value)} type="number" placeholder="Income" className="px-4 py-2 border border-gray-300 rounded-lg" />
                    <input value={member.state} onChange={(e) => updateMember(index, 'state', e.target.value)} placeholder="State" className="px-4 py-2 border border-gray-300 rounded-lg" />
                    <input value={member.gender} onChange={(e) => updateMember(index, 'gender', e.target.value)} placeholder="Gender" className="px-4 py-2 border border-gray-300 rounded-lg" />
                    <input value={member.profession} onChange={(e) => updateMember(index, 'profession', e.target.value)} placeholder="Profession" className="px-4 py-2 border border-gray-300 rounded-lg" />
                    <input value={member.category} onChange={(e) => updateMember(index, 'category', e.target.value)} placeholder="Category" className="px-4 py-2 border border-gray-300 rounded-lg" />
                    <input value={member.educationLevel} onChange={(e) => updateMember(index, 'educationLevel', e.target.value)} placeholder="Education" className="px-4 py-2 border border-gray-300 rounded-lg" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow p-6 text-center">
              <p className="text-4xl font-bold text-blue-700">{members.length}</p>
              <p className="text-gray-600 mt-2">Household Members</p>
            </div>
            <div className="bg-white rounded-2xl shadow p-6 text-center">
              <p className="text-4xl font-bold text-blue-700">{recommendations.uniqueSchemeCount}</p>
              <p className="text-gray-600 mt-2">Unique Scheme Opportunities</p>
            </div>
            <div className="bg-white rounded-2xl shadow p-6 text-center">
              <p className="text-4xl font-bold text-blue-700">{loading ? '...' : allSchemes.length}</p>
              <p className="text-gray-600 mt-2">Schemes Checked</p>
            </div>
          </div>

          {recommendations.perMember.map(({ member, eligibleSchemes }) => (
            <div key={member.name} className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name || 'Unnamed Member'}</h3>
              <p className="text-gray-600 mb-4">
                {eligibleSchemes.length} scheme{eligibleSchemes.length !== 1 ? 's' : ''} matched for this household member.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {eligibleSchemes.slice(0, 6).map((scheme) => (
                  <div key={`${member.name}-${scheme._id}`} className="border border-gray-200 rounded-xl p-4">
                    <p className="font-bold text-gray-800">{scheme.name}</p>
                    <p className="text-sm text-gray-600 mt-1">{scheme.matchPercentage}% family-fit match</p>
                  </div>
                ))}
                {eligibleSchemes.length === 0 && (
                  <div className="text-sm text-gray-500">No strong matches yet. Try adjusting the member details.</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
