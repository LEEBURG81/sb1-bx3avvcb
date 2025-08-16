import React from 'react';
import { useMemo } from 'react';
import { DollarSign, Plus, Clock, CheckSquare, Target, TrendingUp, AlertCircle } from 'lucide-react';
import type { Expense, Reminder, Habit } from '../types';

interface DailyBriefingTabProps {
  expenses: Expense[];
  reminders: Reminder[];
  habits: Habit[];
  onAddExpense: () => void;
  onCompleteReminder: (reminderId: string) => void;
  onNavigateToTab: (tab: string) => void;
}

const DailyBriefingTab: React.FC<DailyBriefingTabProps> = ({
  expenses,
  reminders,
  habits,
  onAddExpense,
  onCompleteReminder,
  onNavigateToTab
}) => {
  // Memoized calculations for better performance
  const { currentBalance, totalExpenses, income } = useMemo(() => {
    const income = parseFloat(localStorage.getItem('lifeTracker_income') || '0');
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const currentBalance = income - totalExpenses;
    return { currentBalance, totalExpenses, income };
  }, [expenses]);

  // Memoized pending reminders
  const pendingReminders = useMemo(() => 
    reminders.filter(reminder => !reminder.completed), 
    [reminders]
  );

  // Memoized habit calculations
  const { habitCompletionRate, habitsCompletedToday, totalHabits, avgStreak } = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const habitsCompletedToday = habits.filter(habit => habit.completedDates.includes(today)).length;
    const totalHabits = habits.length;
    const habitCompletionRate = totalHabits > 0 ? Math.round((habitsCompletedToday / totalHabits) * 100) : 0;
    
    // Get current streak info
    const totalStreaks = habits.reduce((sum, habit) => sum + habit.streak, 0);
    const avgStreak = totalHabits > 0 ? Math.round(totalStreaks / totalHabits) : 0;
    
    return { habitCompletionRate, habitsCompletedToday, totalHabits, avgStreak };
  }, [habits]);


  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-green-500 bg-green-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  return (
    <div className="p-3 sm:p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">Daily Briefing</h1>
        <p className="text-sm sm:text-base text-gray-600">Your daily overview and quick actions</p>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        
        {/* Box 1: Current Cash Balance */}
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Current Balance</h3>
                <p className="text-xs sm:text-sm text-gray-500">Available funds</p>
              </div>
            </div>
          </div>
          
          <div className="mb-4">
            <p className={`text-xl sm:text-3xl font-bold ${currentBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${currentBalance.toFixed(2)}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Income: ${income.toFixed(2)} | Expenses: ${totalExpenses.toFixed(2)}
            </p>
          </div>

          <button
            onClick={onAddExpense}
            className="w-full flex items-center justify-center space-x-2 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Go to Cashflow</span>
          </button>
        </div>

        {/* Box 2: Non-Completed Reminders */}
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500" />
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Pending Reminders</h3>
                <p className="text-xs sm:text-sm text-gray-500">{pendingReminders.length} items to complete</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3 max-h-48 sm:max-h-64 overflow-y-auto">
            {pendingReminders.length > 0 ? (
              pendingReminders.slice(0, 5).map(reminder => (
                <button
                  key={reminder.id}
                  onClick={() => onCompleteReminder(reminder.id)}
                  className={`w-full text-left p-2 sm:p-3 rounded-lg border-2 hover:shadow-sm transition-all ${getPriorityColor(reminder.priority)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 sm:space-x-2 mb-1">
                        <span>{getPriorityIcon(reminder.priority)}</span>
                        <h4 className="font-medium text-gray-900 text-xs sm:text-sm">{reminder.title}</h4>
                      </div>
                      {reminder.description && (
                        <p className="text-xs text-gray-600 line-clamp-1 sm:line-clamp-2">{reminder.description}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-0.5 sm:mt-1">
                        Due: {new Date(reminder.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                    <CheckSquare className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 ml-1 sm:ml-2 flex-shrink-0" />
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-4 sm:py-8">
                <CheckSquare className="w-8 h-8 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-2 sm:mb-3" />
                <p className="text-gray-500 text-xs sm:text-sm">No pending reminders</p>
                <p className="text-gray-400 text-xs">You're all caught up!</p>
              </div>
            )}
            
            {pendingReminders.length > 5 && (
              <button
                onClick={() => onNavigateToTab('reminders')}
                className="w-full text-center py-1 sm:py-2 text-xs sm:text-sm text-blue-600 hover:text-blue-800 transition-colors"
              >
                View all {pendingReminders.length} reminders →
              </button>
            )}
          </div>
        </div>

        {/* Box 3: Habit Progress */}
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Target className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Habit Progress</h3>
                <p className="text-xs sm:text-sm text-gray-500">Today's completion</p>
              </div>
            </div>
          </div>

          {totalHabits > 0 ? (
            <div className="space-y-3 sm:space-y-4">
              {/* Completion Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs sm:text-sm font-medium text-gray-700">Today's Progress</span>
                  <span className="text-xs sm:text-sm font-bold text-gray-900">{habitCompletionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
                  <div 
                    className="bg-blue-500 h-2 sm:h-3 rounded-full transition-all duration-300"
                    style={{ width: `${habitCompletionRate}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {habitsCompletedToday} of {totalHabits} habits completed
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                <div className="text-center p-2 sm:p-3 bg-blue-50 rounded-lg">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 mx-auto mb-1" />
                  <p className="text-sm sm:text-lg font-bold text-blue-600">{avgStreak}</p>
                  <p className="text-xs text-blue-700">Avg Streak</p>
                </div>
                <div className="text-center p-2 sm:p-3 bg-green-50 rounded-lg">
                  <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mx-auto mb-1" />
                  <p className="text-sm sm:text-lg font-bold text-green-600">{totalHabits}</p>
                  <p className="text-xs text-green-700">Total Habits</p>
                </div>
              </div>

              <button
                onClick={() => onNavigateToTab('habits')}
                className="w-full bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-xs sm:text-sm"
              >
                View All Habits
              </button>
            </div>
          ) : (
            <div className="text-center py-4 sm:py-8">
              <Target className="w-8 h-8 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-2 sm:mb-3" />
              <p className="text-gray-500 text-xs sm:text-sm mb-2">No habits yet</p>
              <button
                onClick={() => onNavigateToTab('habits')}
                className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-xs sm:text-sm"
              >
                Create Your First Habit
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-200">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
          <button
            onClick={() => onNavigateToTab('journal')}
            className="flex flex-col items-center p-3 sm:p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
          >
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-500 rounded-full flex items-center justify-center mb-1 sm:mb-2">
              <span className="text-white text-xs sm:text-sm">📝</span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-purple-700 text-center">Add Journal Entry</span>
          </button>
          
          <button
            onClick={() => onNavigateToTab('goals')}
            className="flex flex-col items-center p-3 sm:p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-red-500 rounded-full flex items-center justify-center mb-1 sm:mb-2">
              <Target className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-medium text-red-700 text-center">Review Goals</span>
          </button>
          
          <button
            onClick={() => onNavigateToTab('mantras')}
            className="flex flex-col items-center p-3 sm:p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full flex items-center justify-center mb-1 sm:mb-2">
              <span className="text-white text-xs sm:text-sm">✨</span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-green-700 text-center">Practice I AM</span>
          </button>
          
          <button
            onClick={() => onNavigateToTab('scripture')}
            className="flex flex-col items-center p-3 sm:p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-full flex items-center justify-center mb-1 sm:mb-2">
              <span className="text-white text-xs sm:text-sm">📖</span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-blue-700 text-center">Read Scripture</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailyBriefingTab;