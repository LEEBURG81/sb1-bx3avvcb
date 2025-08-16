import React, { useState } from 'react';
import { Plus, Zap, Trash2, Heart } from 'lucide-react';
import type { Mantra } from '../types';
import type { Habit } from '../types';
interface MantrasTabProps {
  mantras: Mantra[];
  setMantras: React.Dispatch<React.SetStateAction<Mantra[]>>;
  habits: Habit[];
}

const MantrasTab: React.FC<MantrasTabProps> = ({ mantras, setMantras, habits }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [newMantra, setNewMantra] = useState({
    text: '',
    category: 'Confidence',
    relatedToHabit: false,
    linkedHabitId: ''
  });

  const categories = ['Confidence', 'Success', 'Health', 'Relationships', 'Gratitude', 'Peace', 'Abundance'];
  const categoryColors: Record<string, string> = {
    'Confidence': 'bg-red-500',
    'Success': 'bg-blue-500',
    'Health': 'bg-green-500',
    'Relationships': 'bg-pink-500',
    'Gratitude': 'bg-yellow-500',
    'Peace': 'bg-purple-500',
    'Abundance': 'bg-orange-500'
  };

  const addMantra = () => {
    if (newMantra.text.trim()) {
      // Validate mantra text length
      if (newMantra.text.length > 500) {
        alert('Mantra text should be 500 characters or less');
        return;
      }
      
      const mantra: Mantra = {
        id: Date.now().toString(),
        text: newMantra.text,
        category: newMantra.category,
        createdAt: new Date().toISOString(),
        isFavorite: false
      };
      setMantras([mantra, ...mantras]);
      setNewMantra({
        text: '',
        category: 'Confidence',
        relatedToHabit: false,
        linkedHabitId: ''
      });
      setShowAddForm(false);
    }
  };


  const toggleFavorite = (mantraId: string) => {
    setMantras(mantras.map(mantra =>
      mantra.id === mantraId
        ? { ...mantra, isFavorite: !mantra.isFavorite }
        : mantra
    ));
  };

  const deleteMantra = (mantraId: string) => {
    setMantras(mantras.filter(mantra => mantra.id !== mantraId));
  };

  const filteredMantras = mantras.filter(mantra => {
    const categoryMatch = selectedCategory === 'all' || mantra.category === selectedCategory;
    const favoriteMatch = !showFavoritesOnly || mantra.isFavorite;
    return categoryMatch && favoriteMatch;
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">I AM Affirmations</h1>
      </div>

      {/* Add I AM Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>Add I AM</span>
        </button>
      </div>

      {/* Add Mantra Form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Add New I AM</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={newMantra.category}
              onChange={(e) => setNewMantra({ ...newMantra, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">I AM Statement</label>
            <textarea
              placeholder="I am..."
              value={newMantra.text}
              onChange={(e) => setNewMantra({ ...newMantra, text: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Habit Linking Section */}
          <div className="mb-4 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="mb-3">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={newMantra.relatedToHabit}
                  onChange={(e) => setNewMantra({ 
                    ...newMantra, 
                    relatedToHabit: e.target.checked,
                    linkedHabitId: e.target.checked ? newMantra.linkedHabitId : ''
                  })}
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm font-medium text-green-800">
                  Does this relate to a HABIT?
                </span>
              </label>
            </div>
            
            {newMantra.relatedToHabit && (
              <div>
                <label className="block text-sm font-medium text-green-800 mb-2">
                  Select Related Habit
                </label>
                <select
                  value={newMantra.linkedHabitId}
                  onChange={(e) => setNewMantra({ ...newMantra, linkedHabitId: e.target.value })}
                  className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select a habit...</option>
                  {habits.map(habit => (
                    <option key={habit.id} value={habit.id}>
                      {habit.name} ({habit.category})
                    </option>
                  ))}
                </select>
                {habits.length === 0 && (
                  <p className="text-sm text-green-700 mt-2">
                    No habits available. Create habits in the Habits tab or Goals tab first.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Try these powerful affirmation starters:</p>
            <div className="flex flex-wrap gap-2">
              {['I am', 'I have', 'I deserve', 'I attract', 'I create', 'I choose'].map(starter => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => setNewMantra({ ...newMantra, text: starter + ' ' })}
                  className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full hover:bg-green-200 transition-colors"
                >
                  {starter}...
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={addMantra}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              Add I AM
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

      {/* Category Filter Dropdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-gray-900"
          >
            <option value="all">All I AM</option>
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
              className="rounded border-gray-300 text-green-600 focus:ring-green-500"
            />
            <span className="text-sm font-medium text-gray-700">Show favorites only</span>
          </label>
        </div>
      </div>
      {/* Mantras List */}
      <div className="space-y-4">
        {filteredMantras.map(mantra => (
          <div key={mantra.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <span 
                  className={`text-xs text-white px-2 py-1 rounded-full ${categoryColors[mantra.category]} mt-1`}
                >
                  {mantra.category}
                </span>
                {mantra.isFavorite && (
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleFavorite(mantra.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    mantra.isFavorite 
                      ? 'text-red-500 hover:bg-red-50' 
                      : 'text-gray-400 hover:bg-gray-50'
                  }`}
                  title={mantra.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart className={`w-4 h-4 ${mantra.isFavorite ? 'fill-current' : ''}`} />
                </button>
                
                <button
                  onClick={() => deleteMantra(mantra.id)}
                  className="text-red-500 hover:text-red-700 text-xs font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
            
            <blockquote className="text-lg text-gray-800 font-medium leading-relaxed border-l-4 border-green-300 pl-4">
              "{mantra.text}"
            </blockquote>
            
            <p className="text-xs text-gray-500 mt-3">
              Created {new Date(mantra.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {filteredMantras.length === 0 && mantras.length > 0 && (
        <div className="text-center py-12">
          <Zap className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No I AM statements found
          </h3>
          <p className="text-gray-500 mb-4">
            {showFavoritesOnly 
              ? 'No favorite I AM statements in this category yet.' 
              : `No ${selectedCategory === 'all' ? '' : selectedCategory.toLowerCase()} I AM statements yet.`
            }
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            Add I AM Statement
          </button>
        </div>
      )}

      {mantras.length === 0 && (
        <div className="text-center py-12">
          <Zap className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No I AM statements yet</h3>
          <p className="text-gray-500 mb-4">Create powerful I AM affirmations to strengthen your mindset and boost confidence.</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            Add Your First I AM
          </button>
        </div>
      )}
    </div>
  );
};

export default MantrasTab;