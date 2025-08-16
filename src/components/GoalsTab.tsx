import React, { useState } from 'react';
import { Plus, Target, Clock, CheckCircle, Trash2 } from 'lucide-react';
import type { Goal, Habit } from '../types';

interface GoalsTabProps {
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  setActiveTab: (tab: string) => void;
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
}

const GoalsTab: React.FC<GoalsTabProps> = ({ 
  goals, 
  setGoals, 
  setActiveTab, 
  habits, 
  setHabits 
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('all');
  const [showCreateHabit, setShowCreateHabit] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    why: '',
    timeframe: '3month' as Goal['timeframe'],
    progress: 0,
    linkedHabitId: ''
  });
  const [newHabit, setNewHabit] = useState({
    name: '',
    category: 'Goal Support',
    color: '#EF4444'
  });

  const categoryColors: Record<string, string> = {
    'Health': '#10B981',
    'Fitness': '#EF4444',
    'Mindset': '#8B5CF6',
    'Productivity': '#F59E0B',
    'Learning': '#3B82F6',
    'Social': '#EC4899',
    'Finance': '#059669',
    'Creativity': '#7C3AED',
    'Wellness': '#06B6D4',
    'Career': '#DC2626',
    'Personal': '#6366F1',
    'Goal Support': '#EF4444',
    'Other': '#6B7280'
  };

  const timeframes = {
    '3month': '3 Months',
    '1year': '1 Year', 
    '5year': '5 Years',
    'life': 'Life Achievement'
  };

  const timeframeColors = {
    '3month': 'bg-green-500',
    '1year': 'bg-blue-500',
    '5year': 'bg-purple-500',
    'life': 'bg-red-500'
  };

  const createHabit = () => {
    if (newHabit.name.trim()) {
      if (newHabit.name.length > 100) {
        alert('Habit name should be 100 characters or less');
        return;
      }
      
      const habit: Habit = {
        id: Date.now().toString(),
        name: newHabit.name,
        category: newHabit.category,
        streak: 0,
        completedDates: [],
        color: categoryColors[newHabit.category] || '#EF4444',
        tasks: []
      };
      setHabits([...habits, habit]);
      setNewGoal({ ...newGoal, linkedHabitId: habit.id });
      setNewHabit({ name: '', category: 'Goal Support', color: '#EF4444' });
      setShowCreateHabit(false);
    }
  };

  const addGoal = () => {
    if (newGoal.title.trim() && newGoal.why.trim()) {
      if (newGoal.title.length > 200) {
        alert('Goal title should be 200 characters or less');
        return;
      }
      
      if (newGoal.description.length > 1000) {
        alert('Goal description should be 1,000 characters or less');
        return;
      }
      
      if (newGoal.why.length > 1000) {
        alert('Goal "why" should be 1,000 characters or less');
        return;
      }
      
      // Validate progress value
      if (newGoal.progress < 0 || newGoal.progress > 100) {
        alert('Progress must be between 0 and 100');
        return;
      }
      
      const goal: Goal = {
        id: Date.now().toString(),
        title: newGoal.title,
        description: newGoal.description,
        why: newGoal.why,
        timeframe: newGoal.timeframe,
        progress: newGoal.progress,
        completed: false,
        createdAt: new Date().toISOString(),
        linkedHabitId: newGoal.linkedHabitId || undefined
      };
      setGoals([goal, ...goals]);
      
      setNewGoal({
        title: '',
        description: '',
        why: '',
        timeframe: '3month',
        progress: 0,
        linkedHabitId: ''
      });
      setShowAddForm(false);
    }
  };

  const updateProgress = (goalId: string, newProgress: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        return {
          ...goal,
          progress: newProgress,
          completed: newProgress === 100
        };
      }
      return goal;
    }));
  };

  const deleteGoal = (goalId: string) => {
    if (window.confirm('Are you sure you want to delete this goal? This action cannot be undone.')) {
      setGoals(goals.filter(goal => goal.id !== goalId));
    }
  };

  // Sort goals: active (incomplete) goals first, then completed goals
  const sortedGoals = selectedTimeframe === 'all' 
    ? [...goals].sort((a, b) => {
        // Active goals (not completed) come first
        if (!a.completed && b.completed) return -1;
        if (a.completed && !b.completed) return 1;
        // Within same completion status, sort by creation date (newest first)
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      })
    : goals.filter(goal => goal.timeframe === selectedTimeframe)
           .sort((a, b) => {
             if (!a.completed && b.completed) return -1;
             if (a.completed && !b.completed) return 1;
             return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
           });

  const goalStats = {
    total: goals.length,
    completed: goals.filter(g => g.completed).length,
    inProgress: goals.filter(g => g.progress > 0 && !g.completed).length
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Goals & Vision</h1>
      </div>

      {/* Stats - Hidden on mobile, shown on desktop */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Goals</p>
              <p className="text-2xl font-bold text-gray-900">{goalStats.total}</p>
            </div>
            <Target className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{goalStats.completed}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">{goalStats.inProgress}</p>
            </div>
            <Clock className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Add Goal Button - Moved up for mobile */}
      <div className="flex justify-center space-x-4 mb-6 md:mb-6">
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>Add Goal</span>
        </button>
      </div>

      {/* Timeframe Filter Dropdown */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Filter by timeframe:</label>
        <select
          value={selectedTimeframe}
          onChange={(e) => setSelectedTimeframe(e.target.value)}
          className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-gray-900"
        >
          <option value="all">All Goals</option>
          {Object.entries(timeframes).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      {/* Add Goal Form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Add New Goal</h3>
          
          {/* Basic Goal Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Goal title"
              value={newGoal.title}
              onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
            <select
              value={newGoal.timeframe}
              onChange={(e) => setNewGoal({ ...newGoal, timeframe: e.target.value as Goal['timeframe'] })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              {Object.entries(timeframes).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="mb-4">
            <textarea
              placeholder="Goal description"
              value={newGoal.description}
              onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Why Section */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Why is this goal important to you? (Your deeper motivation)
            </label>
            <textarea
              placeholder="This goal is important because..."
              value={newGoal.why}
              onChange={(e) => setNewGoal({ ...newGoal, why: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Progress Slider */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Initial Progress: {newGoal.progress}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={newGoal.progress}
              onChange={(e) => setNewGoal({ ...newGoal, progress: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>


          {/* Habit Linking Section */}
          <div className="mb-4 p-4 bg-red-50 rounded-lg">
            <div className="mb-3">
              <h4 className="text-sm font-medium text-red-900 mb-1">Link to a Habit</h4>
              <p className="text-sm text-red-700 mb-3">Connect this goal to a supporting habit</p>
              
              <select
                value={newGoal.linkedHabitId}
                onChange={(e) => setNewGoal({ ...newGoal, linkedHabitId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent mb-3"
              >
                <option value="">Select a habit (optional)</option>
                {habits.map(habit => (
                  <option key={habit.id} value={habit.id}>
                    {habit.name} ({habit.category})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700">Don't see the habit you need?</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateHabit(true)}
                className="flex items-center space-x-2 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Habit</span>
              </button>
            </div>
          </div>

          {/* Create Habit Form */}
          {showCreateHabit && (
            <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Create New Habit</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Habit name"
                  value={newHabit.name}
                  onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                />
                <select
                  value={newHabit.category}
                  onChange={(e) => setNewHabit({ ...newHabit, category: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                >
                  {Object.keys(categoryColors).map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={createHabit}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                >
                  Create & Link
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateHabit(false)}
                  className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex space-x-3">
            <button
              onClick={addGoal}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Add Goal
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

      {/* Goals List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sortedGoals.map(goal => {
          const linkedHabit = habits.find(h => h.id === goal.linkedHabitId);
          
          return (
            <div key={goal.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              {/* Goal Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                    {goal.completed && <CheckCircle className="w-5 h-5 text-green-500" />}
                  </div>
                  <span className={`text-xs text-white px-2 py-1 rounded-full ${timeframeColors[goal.timeframe]}`}>
                    {timeframes[goal.timeframe]}
                  </span>
                </div>
                
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="w-8 h-8 rounded-full border-2 border-red-300 flex items-center justify-center transition-all hover:border-red-500 hover:bg-red-50"
                  title="Delete goal"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>

              {/* Goal Description */}
              {goal.description && (
                <p className="text-gray-600 text-sm mb-3">{goal.description}</p>
              )}

              {/* Why Section */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-sm font-medium text-blue-800 mb-1">Why this matters:</p>
                <p className="text-sm text-blue-700">{goal.why}</p>
              </div>

              {/* Linked Habit */}
              {linkedHabit && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium text-green-800 mb-1">Linked Habit:</p>
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: linkedHabit.color }}
                    />
                    <p className="text-sm text-green-700">{linkedHabit.name}</p>
                    <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">
                      {linkedHabit.streak} day streak
                    </span>
                  </div>
                </div>
              )}

              {/* Progress Section */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{goal.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      goal.completed ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>

              {/* Progress Update */}
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={goal.progress}
                  onChange={(e) => updateProgress(goal.id, parseInt(e.target.value))}
                  className="flex-1 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  disabled={goal.completed}
                />
                <span className="text-xs text-gray-500 whitespace-nowrap">Update progress</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats - Shown at bottom on mobile */}
      <div className="md:hidden mt-8">
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Goals</p>
                <p className="text-xl font-bold text-gray-900">{goalStats.total}</p>
              </div>
              <Target className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-xl font-bold text-gray-900">{goalStats.completed}</p>
                </div>
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-xl font-bold text-gray-900">{goalStats.inProgress}</p>
                </div>
                <Clock className="w-8 h-8 text-purple-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Empty State */}
      {sortedGoals.length === 0 && (
        <div className="text-center py-12">
          <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {selectedTimeframe === 'all' ? 'No goals yet' : `No ${timeframes[selectedTimeframe as keyof typeof timeframes]} goals`}
          </h3>
          <p className="text-gray-500 mb-4">
            Set meaningful goals with clear reasons why they matter to you.
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
          >
            Add Your First Goal
          </button>
        </div>
      )}
    </div>
  );
};

export default GoalsTab;