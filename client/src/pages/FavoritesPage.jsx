import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SchemeCard from '../components/SchemeCard';
import SchemeDetailsModal from '../components/SchemeDetailsModal';
import { FavoritesContext } from '../context/FavoritesContext';
import { schemeService } from '../services/schemeService';

export default function FavoritesPage() {
  const { favorites, toggleFavorite, isFavorited, deviceId } = React.useContext(FavoritesContext);
  const [favoriteSchemes, setFavoriteSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadFavoriteSchemes();
  }, [favorites]);

  const loadFavoriteSchemes = async () => {
    try {
      setLoading(true);
      const schemes = await Promise.all(
        favorites.map(fav => schemeService.getSchemeById(fav.schemeId || fav._id))
      );
      setFavoriteSchemes(schemes.map(s => s.data.data).filter(s => s));
    } catch (error) {
      console.error('Error loading favorite schemes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (scheme) => {
    setSelectedScheme(scheme);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <div className="flex-1 container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">❤️ Saved Schemes</h2>
        <p className="text-gray-600 mb-6">
          Schemes you've saved for later reference
        </p>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : favoriteSchemes.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-2xl mb-4">📋</p>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Saved Schemes Yet</h3>
            <p className="text-gray-600 mb-4">
              Find eligible schemes and save them to refer back later.
            </p>
            <a href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition">
              Find Schemes
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteSchemes.map((scheme) => (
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

      <SchemeDetailsModal
        scheme={selectedScheme}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        deviceId={deviceId}
      />

      <Footer />
    </div>
  );
}
