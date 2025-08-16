import React, { useState } from 'react';
import { Plus, Heart, BookOpen, Star, Trash2 } from 'lucide-react';
import type { Scripture } from '../types';

interface ScriptureTabProps {
  scriptures: Scripture[];
  setScriptures: React.Dispatch<React.SetStateAction<Scripture[]>>;
}

const ScriptureTab: React.FC<ScriptureTabProps> = ({ scriptures, setScriptures }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [newScripture, setNewScripture] = useState({
    verse: '',
    reference: '',
    category: 'Faith',
    personalNote: '',
    isFavorite: false
  });

  const categories = [
    'Faith', 'Hope', 'Love', 'Peace', 'Strength', 'Wisdom', 
    'Comfort', 'Guidance', 'Gratitude', 'Forgiveness', 'Joy', 'Protection'
  ];

  const categoryColors: Record<string, string> = {
    'Faith': 'bg-blue-500',
    'Hope': 'bg-green-500',
    'Love': 'bg-red-500',
    'Peace': 'bg-purple-500',
    'Strength': 'bg-orange-500',
    'Wisdom': 'bg-yellow-500',
    'Comfort': 'bg-pink-500',
    'Guidance': 'bg-indigo-500',
    'Gratitude': 'bg-teal-500',
    'Forgiveness': 'bg-cyan-500',
    'Joy': 'bg-lime-500',
    'Protection': 'bg-amber-500'
  };

  const addScripture = () => {
    if (newScripture.verse.trim() && newScripture.reference.trim()) {
      if (newScripture.verse.length > 1000) {
        alert('Scripture verse should be 1,000 characters or less');
        return;
      }
      
      if (newScripture.reference.length > 100) {
        alert('Scripture reference should be 100 characters or less');
        return;
      }
      
      if (newScripture.personalNote.length > 500) {
        alert('Personal note should be 500 characters or less');
        return;
      }
      
      const scripture: Scripture = {
        id: Date.now().toString(),
        verse: newScripture.verse,
        reference: newScripture.reference,
        category: newScripture.category,
        personalNote: newScripture.personalNote,
        isFavorite: newScripture.isFavorite,
        createdAt: new Date().toISOString()
      };
      
      setScriptures([scripture, ...scriptures]);
      setNewScripture({
        verse: '',
        reference: '',
        category: 'Faith',
        personalNote: '',
        isFavorite: false
      });
      setShowAddForm(false);
    }
  };

  const toggleFavorite = (scriptureId: string) => {
    setScriptures(scriptures.map(scripture =>
      scripture.id === scriptureId
        ? { ...scripture, isFavorite: !scripture.isFavorite }
        : scripture
    ));
  };

  const deleteScripture = (scriptureId: string) => {
    if (window.confirm('Are you sure you want to delete this scripture?')) {
      setScriptures(scriptures.filter(scripture => scripture.id !== scriptureId));
    }
  };

  const filteredScriptures = scriptures.filter(scripture => {
    const categoryMatch = selectedCategory === 'all' || scripture.category === selectedCategory;
    const favoriteMatch = !showFavoritesOnly || scripture.isFavorite;
    return categoryMatch && favoriteMatch;
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Scripture</h1>
      </div>

      {/* Add Scripture Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>Add Scripture</span>
        </button>
      </div>

      {/* Add Scripture Form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Add New Scripture</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Scripture reference (e.g., John 3:16)"
              value={newScripture.reference}
              onChange={(e) => setNewScripture({ ...newScripture, reference: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={newScripture.category}
              onChange={(e) => setNewScripture({ ...newScripture, category: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Scripture Verse</label>
            <textarea
              placeholder="Enter the scripture verse..."
              value={newScripture.verse}
              onChange={(e) => setNewScripture({ ...newScripture, verse: e.target.value })}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Personal Note (Optional)</label>
            <textarea
              placeholder="What does this scripture mean to you?"
              value={newScripture.personalNote}
              onChange={(e) => setNewScripture({ ...newScripture, personalNote: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="mb-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={newScripture.isFavorite}
                onChange={(e) => setNewScripture({ ...newScripture, isFavorite: e.target.checked })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Mark as favorite</span>
            </label>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={addScripture}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Add Scripture
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        
        <div className="flex items-end">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showFavoritesOnly}
              onChange={(e) => setShowFavoritesOnly(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-gray-700">Show favorites only</span>
          </label>
        </div>
      </div>

      {/* Scriptures List */}
      <div className="space-y-6">
        {filteredScriptures.map(scripture => (
          <div key={scripture.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className={`text-xs text-white px-2 py-1 rounded-full ${categoryColors[scripture.category]}`}>
                  {scripture.category}
                </span>
                {scripture.isFavorite && (
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleFavorite(scripture.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    scripture.isFavorite 
                      ? 'text-yellow-500 hover:bg-yellow-50' 
                      : 'text-gray-400 hover:bg-gray-50'
                  }`}
                  title={scripture.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart className={`w-4 h-4 ${scripture.isFavorite ? 'fill-current' : ''}`} />
                </button>
                
                <button
                  onClick={() => deleteScripture(scripture.id)}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                  title="Delete scripture"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="mb-3">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">{scripture.reference}</h3>
              <blockquote className="text-gray-800 leading-relaxed border-l-4 border-blue-300 pl-4 italic">
                "{scripture.verse}"
              </blockquote>
            </div>
            
            {scripture.personalNote && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
                <p className="text-sm font-medium text-blue-800 mb-1">Personal Note:</p>
                <p className="text-sm text-blue-700">{scripture.personalNote}</p>
              </div>
            )}
            
            <p className="text-xs text-gray-500">
              Added {new Date(scripture.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {filteredScriptures.length === 0 && scriptures.length > 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No scriptures found
          </h3>
          <p className="text-gray-500 mb-4">
            {showFavoritesOnly 
              ? 'No favorite scriptures in this category yet.' 
              : `No ${selectedCategory === 'all' ? '' : selectedCategory.toLowerCase()} scriptures yet.`
            }
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add Scripture
          </button>
        </div>
      )}

      {scriptures.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No scriptures yet</h3>
          <p className="text-gray-500 mb-4">
            Start building your personal scripture collection with verses that inspire and guide you.
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add Your First Scripture
          </button>
        </div>
      )}
    </div>
  );
};

export default ScriptureTab;