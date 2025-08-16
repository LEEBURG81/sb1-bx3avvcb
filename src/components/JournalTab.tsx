import React, { useState } from 'react';
import { Plus, Calendar, Tag, Smile, Trash2, Clock } from 'lucide-react';
import type { JournalEntry, Habit } from '../types';

interface JournalTabProps {
  entries: JournalEntry[];
  setEntries: React.Dispatch<React.SetStateAction<JournalEntry[]>>;
  habits: Habit[];
}

const JournalTab: React.FC<JournalTabProps> = ({ entries, setEntries, habits }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    timestamp: new Date().toISOString(),
    content: '',
    mood: 5,
    tags: [] as string[],
    tagInput: '',
    selectedHabitId: '',
    habitReflection: ''
  });

  const today = new Date().toISOString().split('T')[0];
  const todayEntries = entries.filter(entry => entry.date.startsWith(today));

  const addEntry = () => {
    if (newEntry.content.trim()) {
      if (newEntry.content.length > 10000) {
        alert('Journal entry should be 10,000 characters or less');
        return;
      }
      
      if (newEntry.habitReflection && newEntry.habitReflection.length > 5000) {
        alert('Habit reflection should be 5,000 characters or less');
        return;
      }
      
      // Validate timestamp
      const timestamp = new Date(newEntry.timestamp + (newEntry.timestamp.includes('T') ? '' : 'T00:00'));
      if (isNaN(timestamp.getTime())) {
        alert('Please enter a valid date and time');
        return;
      }
      
      // Validate tags
      if (newEntry.tags.some(tag => tag.length > 50)) {
        alert('Tags should be 50 characters or less');
        return;
      }
      
      if (newEntry.tags.length > 10) {
        alert('Maximum 10 tags allowed per entry');
        return;
      }
      
      const entry: JournalEntry = {
        id: Date.now().toString(),
        date: timestamp.toISOString(),
        content: newEntry.content,
        mood: newEntry.mood,
        tags: newEntry.tags,
        habitId: newEntry.selectedHabitId || undefined,
        habitReflection: newEntry.habitReflection || undefined
      };
      
      setEntries([entry, ...entries]);
      
      setNewEntry({
        timestamp: new Date().toISOString(),
        content: '',
        mood: 5,
        tags: [],
        tagInput: '',
        selectedHabitId: '',
        habitReflection: ''
      });
      setShowAddForm(false);
    }
  };

  const addTag = () => {
    const trimmedTag = newEntry.tagInput.trim();
    if (trimmedTag && !newEntry.tags.includes(trimmedTag)) {
      if (newEntry.tags.length >= 10) {
        alert('Maximum 10 tags allowed per entry');
        return;
      }
      
      if (trimmedTag.length > 50) {
        alert('Tag should be 50 characters or less');
        return;
      }
      
      setNewEntry({
        ...newEntry,
        tags: [...newEntry.tags, trimmedTag],
        tagInput: ''
      });
    }
  };

  const removeTag = (tagToRemove: string) => {
    setNewEntry({
      ...newEntry,
      tags: newEntry.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const deleteEntry = (entryId: string) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      setEntries(entries.filter(entry => entry.id !== entryId));
    }
  };

  const getMoodEmoji = (mood: number) => {
    const moods = ['😢', '😟', '😐', '🙂', '😊', '😄', '😁', '🤩', '🥳', '✨'];
    return moods[mood - 1] || '😐';
  };

  const getMoodLabel = (mood: number) => {
    const labels = ['Terrible', 'Bad', 'Poor', 'Okay', 'Good', 'Great', 'Amazing', 'Fantastic', 'Euphoric', 'Stellar'];
    return labels[mood - 1] || 'Neutral';
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Captain's Log</h1>
        <div className="flex justify-center">
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-1 bg-purple-500 text-white px-2 py-1 rounded-lg hover:bg-purple-600 transition-colors text-sm"
          >
            <Plus className="w-3 h-3" />
            <span>Add New Entry</span>
          </button>
        </div>
      </div>

      {/* Today's Entries Preview */}
      {todayEntries.length > 0 && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-purple-900">
              Today's Entries ({todayEntries.length})
            </h3>
          </div>
          <div className="space-y-3">
            {todayEntries.slice(0, 3).map(entry => (
              <div key={entry.id} className="bg-white rounded p-3 border border-purple-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-purple-600">
                    {new Date(entry.date).toLocaleTimeString()}
                  </span>
                  <span className="text-lg">{getMoodEmoji(entry.mood)}</span>
                </div>
                <p className="text-sm text-gray-700 line-clamp-2">{entry.content}</p>
              </div>
            ))}
            {todayEntries.length > 3 && (
              <p className="text-xs text-purple-600 text-center">
                +{todayEntries.length - 3} more entries today
              </p>
            )}
          </div>
        </div>
      )}

      {/* Add/Edit Entry Form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">
            New Captain's Log Entry
          </h3>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Timestamp</label>
            <input
              type="datetime-local"
              value={new Date(newEntry.timestamp).toISOString().slice(0, 16)}
              onChange={(e) => setNewEntry({ ...newEntry, timestamp: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mood: {getMoodEmoji(newEntry.mood)} {getMoodLabel(newEntry.mood)}
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={newEntry.mood}
              onChange={(e) => setNewEntry({ ...newEntry, mood: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ef4444 0%, #f59e0b 25%, #eab308 50%, #84cc16 75%, #10b981 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Terrible</span>
              <span>Perfect</span>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Log Entry</label>
            <textarea
              value={newEntry.content}
              onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              placeholder="How was your day? What are you thinking about?"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Habit Reflection (Optional)</label>
            <select
              value={newEntry.selectedHabitId}
              onChange={(e) => setNewEntry({ ...newEntry, selectedHabitId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-3"
            >
              <option value="">Select a habit to reflect on...</option>
              {habits.map(habit => (
                <option key={habit.id} value={habit.id}>
                  {habit.name} ({habit.category})
                </option>
              ))}
            </select>
            
            {newEntry.selectedHabitId && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <label className="block text-sm font-medium text-purple-800 mb-2">
                  Reflect on: {habits.find(h => h.id === newEntry.selectedHabitId)?.name}
                </label>
                <textarea
                  value={newEntry.habitReflection}
                  onChange={(e) => setNewEntry({ ...newEntry, habitReflection: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  placeholder="How did this habit go today? What challenges did you face? What went well?"
                />
              </div>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                value={newEntry.tagInput}
                onChange={(e) => setNewEntry({ ...newEntry, tagInput: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                placeholder="Add a tag..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={addTag}
                className="bg-purple-100 text-purple-700 px-3 py-2 rounded-lg hover:bg-purple-200 transition-colors"
              >
                Add
              </button>
            </div>
            {newEntry.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {newEntry.tags.map(tag => (
                  <span
                    key={tag}
                    onClick={() => removeTag(tag)}
                    className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full cursor-pointer hover:bg-purple-300 transition-colors"
                  >
                    {tag} ×
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={addEntry}
              className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
            >
              Save Entry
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

      {/* Entries List */}
      <div className="space-y-6">
        {entries.map(entry => (
          <div key={entry.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3 flex-1">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="font-medium text-gray-900">
                    {new Date(entry.date).toLocaleDateString()}
                  </span>
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    {new Date(entry.date).toLocaleTimeString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">{getMoodEmoji(entry.mood)}</span>
                  <span className="text-sm text-gray-600">{getMoodLabel(entry.mood)}</span>
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
                  title="Delete entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <p className="text-gray-700 mb-3 whitespace-pre-wrap leading-relaxed">{entry.content}</p>
            
            {entry.habitId && entry.habitReflection && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: habits.find(h => h.id === entry.habitId)?.color || '#8B5CF6' }}
                  />
                  <span className="text-sm font-medium text-purple-800">
                    Habit Reflection: {habits.find(h => h.id === entry.habitId)?.name}
                  </span>
                </div>
                <p className="text-sm text-purple-700 whitespace-pre-wrap leading-relaxed">
                  {entry.habitReflection}
                </p>
              </div>
            )}

            {entry.tags.length > 0 && (
              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-gray-400" />
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map(tag => (
                    <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {entries.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No log entries yet</h3>
          <p className="text-gray-500 mb-4">Start your captain's log to document your journey, thoughts, and experiences.</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors"
          >
            Create Your First Log Entry
          </button>
        </div>
      )}
    </div>
  );
};

export default JournalTab;