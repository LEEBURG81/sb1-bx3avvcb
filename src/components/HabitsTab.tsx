import React, { useState } from 'react';
import { memo, useMemo, useCallback, useEffect } from 'react';
import { Plus, Flame, Calendar, CheckSquare, Trash2, Edit3 } from 'lucide-react';
import type { Habit, HabitTask, Reminder } from '../types';

interface HabitsTabProps {
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
  reminders: Reminder[];
  setReminders: React.Dispatch<React.SetStateAction<Reminder[]>>;
}

const HabitsTab: React.FC<HabitsTabProps> = ({ habits, setHabits, reminders, setReminders }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [showReminderForm, setShowReminderForm] = useState(false);
  const [expandedHabit, setExpandedHabit] = useState<string | null>(null);
  const [newHabit, setNewHabit] = useState({ 
    name: '', 
    category: 'Health',
    customTask: ''
  });
  const [newReminder, setNewReminder] = useState({
    title: '',
    description: '',
    dueTime: '09:00',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  const categoryColors: Record<string, string> = {
    'Health': '#10B981',      // Green
    'Fitness': '#EF4444',     // Red
    'Mindset': '#8B5CF6',     // Purple
    'Productivity': '#F59E0B', // Orange
    'Learning': '#3B82F6',    // Blue
    'Social': '#EC4899',      // Pink
    'Finance': '#059669',     // Emerald
    'Creativity': '#7C3AED',  // Violet
    'Wellness': '#06B6D4',    // Cyan
    'Career': '#DC2626',      // Red-600
    'Personal': '#6366F1',    // Indigo
    'Other': '#6B7280'        // Gray
  };

  const today = new Date().toISOString().split('T')[0];

  // Memoized calculations
  const habitStats = useMemo(() => {
    const totalHabits = habits.length;
    const completedToday = habits.filter(habit => habit.completedDates.includes(today)).length;
    const totalStreaks = habits.reduce((sum, habit) => sum + habit.streak, 0);
    const avgStreak = totalHabits > 0 ? Math.round(totalStreaks / totalHabits) : 0;
    
    return { totalHabits, completedToday, avgStreak };
  }, [habits, today]);

  const addHabit = useCallback(() => {
    if (newHabit.name.trim()) {
      if (newHabit.name.length > 100) {
        alert('Habit name should be 100 characters or less');
        return;
      }
      
      if (newHabit.customTask && newHabit.customTask.length > 200) {
        alert('Custom task should be 200 characters or less');
        return;
      }
      
      const habit: Habit = {
        id: Date.now().toString(),
        name: newHabit.name,
        category: newHabit.category,
        streak: 0,
        completedDates: [],
        color: categoryColors[newHabit.category] || '#3B82F6',
        tasks: newHabit.customTask.trim() ? [{
          id: Date.now().toString(),
          text: newHabit.customTask,
          completed: false
        }] : []
      };
      setHabits([...habits, habit]);
      setNewHabit({ 
        name: '', 
        category: 'Health',
        customTask: ''
      });
      setShowAddForm(false);
    }
  }, [newHabit, habits, setHabits, categoryColors]);

  const editHabit = useCallback((habit: Habit) => {
    setEditingHabit(habit);
    setNewHabit({
      name: habit.name,
      category: 'Health',
      customTask: habit.tasks && habit.tasks.length > 0 ? habit.tasks[0].text : ''
    });
    setShowAddForm(true);
  }, []);

  const updateHabit = useCallback(() => {
    if (!editingHabit || !newHabit.name.trim()) return;
    
    if (newHabit.name.length > 100) {
      alert('Habit name should be 100 characters or less');
      return;
    }
    
    const updatedHabit: Habit = {
      ...editingHabit,
      name: newHabit.name,
      category: newHabit.category,
      color: categoryColors[newHabit.category] || editingHabit.color
    };
    
    // Update tasks if custom task is provided
    if (newHabit.customTask.trim()) {
      updatedHabit.tasks = [{
        id: editingHabit.tasks && editingHabit.tasks.length > 0 ? editingHabit.tasks[0].id : Date.now().toString(),
        text: newHabit.customTask,
        completed: editingHabit.tasks && editingHabit.tasks.length > 0 ? editingHabit.tasks[0].completed : false
      }];
    } else {
      updatedHabit.tasks = [];
    }
    
    setHabits(habits.map(habit => 
      habit.id === editingHabit.id ? updatedHabit : habit
    ));
    
    setNewHabit({ name: '', category: '', customTask: '' });
    setEditingHabit(null);
    setShowAddForm(false);
  }, [editingHabit, newHabit, habits, setHabits, categoryColors]);

  const cancelEdit = useCallback(() => {
    setEditingHabit(null);
    setNewHabit({ name: '', category: '', customTask: '' });
    setShowAddForm(false);
  }, []);
  const addReminder = () => {
    if (newReminder.title.trim()) {
      if (newReminder.title.length > 200) {
        alert('Reminder title should be 200 characters or less');
        return;
      }
      
      if (newReminder.description.length > 500) {
        alert('Reminder description should be 500 characters or less');
        return;
      }
      
      // Create reminder for today if time hasn't passed, otherwise tomorrow
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const reminderTime = `${today}T${newReminder.dueTime}:00`;
      const reminderDateTime = new Date(reminderTime);
      
      // If the time has already passed today, schedule for tomorrow
      if (reminderDateTime <= now) {
        reminderDateTime.setDate(reminderDateTime.getDate() + 1);
      }
      
      const reminder: Reminder = {
        id: Date.now().toString(),
        title: newReminder.title,
        description: newReminder.description,
        dueDate: reminderDateTime.toISOString(),
        completed: false,
        priority: newReminder.priority,
        createdAt: new Date().toISOString(),
        notificationEnabled: false
      };
      
      setReminders([reminder, ...reminders]);
      setNewReminder({
        title: '',
        description: '',
        dueTime: '09:00',
        priority: 'medium'
      });
      setShowReminderForm(false);
      
      const isToday = reminderDateTime.toDateString() === now.toDateString();
      alert(`Reminder created for ${isToday ? 'today' : 'tomorrow'}! You can set up notifications in the Reminders tab.`);
    }
  };

  const deleteHabit = useCallback((habitId: string) => {
    if (window.confirm('Are you sure you want to delete this habit? This action cannot be undone.')) {
      setHabits(habits.filter(habit => habit.id !== habitId));
    }
  }, [habits, setHabits]);

  const toggleHabitToday = (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;
    
    // If habit has tasks, check if all tasks are completed
    if (habit.tasks && habit.tasks.length > 0) {
      const allTasksCompleted = habit.tasks.every(task => task.completed);
      if (!allTasksCompleted) {
        alert('Please complete all tasks before marking this habit as done for today.');
        return;
      }
    }
    
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const isCompletedToday = habit.completedDates.includes(today);
        let newCompletedDates;
        let newStreak = habit.streak;

        if (isCompletedToday) {
          // Remove today from completed dates
          newCompletedDates = habit.completedDates.filter(date => date !== today);
          // Recalculate streak
          newStreak = calculateStreak(newCompletedDates);
        } else {
          // Add today to completed dates
          newCompletedDates = [...habit.completedDates, today];
          // Calculate new streak
          newStreak = calculateStreak(newCompletedDates);
        }

        return {
          ...habit,
          completedDates: newCompletedDates,
          streak: newStreak
        };
      }
      return habit;
    }));
  };

  // Optimized streak calculation function
  const calculateStreak = useCallback((completedDates: string[]): number => {
    if (completedDates.length === 0) return 0;
    
    const sortedDates = [...completedDates].sort().reverse();
    const today = new Date().toISOString().split('T')[0];
    
    // Check if today is included in the dates
    let streak = 0;
    let currentDate = today;
    
    for (const date of sortedDates) {
      if (date === currentDate) {
        streak++;
        // Move to previous day
        const prevDay = new Date(currentDate);
        prevDay.setDate(prevDay.getDate() - 1);
        currentDate = prevDay.toISOString().split('T')[0];
      } else {
        break;
      }
    }
    
    return streak;
  }, []);
  const toggleTask = (habitId: string, taskId: string) => {
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        return {
          ...habit,
          tasks: habit.tasks?.map(task =>
            task.id === taskId
              ? { ...task, completed: !task.completed }
              : task
          ) || []
        };
      }
      return habit;
    }));
  };

  const getWeekProgress = (habit: Habit) => {
    const weekDates = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      weekDates.push(date.toISOString().split('T')[0]);
    }

    return weekDates.map(date => habit.completedDates.includes(date));
  };

  // Memoized habit component
  const HabitCard = memo(({ habit }: { habit: Habit }) => {
    const isCompletedToday = habit.completedDates.includes(today);
    const weekProgress = useMemo(() => getWeekProgress(habit), [habit.completedDates]);
    const hasCustomTask = habit.tasks && habit.tasks.length > 0;
    const allTasksCompleted = useMemo(() => 
      hasCustomTask ? habit.tasks!.every(task => task.completed) : true, 
      [hasCustomTask, habit.tasks]
    );
    const isExpanded = expandedHabit === habit.id;

    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">{habit.name}</h3>
            {habit.category && (
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {habit.category}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => editHabit(habit)}
              className="w-8 h-8 rounded-full border-2 border-blue-300 flex items-center justify-center transition-all hover:border-blue-500 hover:bg-blue-50"
              title="Edit habit"
            >
              <Edit3 className="w-4 h-4 text-blue-500" />
            </button>
            <button
              onClick={() => deleteHabit(habit.id)}
              className="w-8 h-8 rounded-full border-2 border-red-300 flex items-center justify-center transition-all hover:border-red-500 hover:bg-red-50"
              title="Delete habit"
            >
              <Trash2 className="w-4 h-4 text-red-500" />
            </button>
            <button
              onClick={() => toggleHabitToday(habit.id)}
              className={`
                w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all
                ${isCompletedToday 
                  ? 'bg-green-500 border-green-500 text-white' 
                  : 'border-gray-300 hover:border-green-500'
                }
              `}
              style={{ borderColor: isCompletedToday ? habit.color : undefined }}
              title="Mark as completed today"
            >
              {isCompletedToday && <span className="text-sm">✓</span>}
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center space-x-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium">{habit.streak} day streak</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-500">{habit.completedDates.length} total</span>
          </div>
        </div>

        <div className="flex space-x-1">
          {weekProgress.map((completed, index) => (
            <div
              key={index}
              className={`
                flex-1 h-2 rounded-full
                ${completed 
                  ? 'opacity-100' 
                  : 'bg-gray-200'
                }
              `}
              style={{ backgroundColor: completed ? habit.color : undefined }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>7 days ago</span>
          <span>Today</span>
        </div>

        {/* Custom Task Section */}
        {hasCustomTask && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-gray-700">Custom Task</h4>
              <button
                onClick={() => setExpandedHabit(isExpanded ? null : habit.id)}
                className="text-xs text-blue-600 hover:text-blue-800"
              >
                {isExpanded ? 'Hide' : 'Show'}
              </button>
            </div>
            
            {isExpanded && (
              <div className="space-y-2">
                {habit.tasks!.map(task => (
                  <div key={task.id} className="flex items-center space-x-2 p-2 bg-gray-50 rounded">
                    <button
                      onClick={() => toggleTask(habit.id, task.id)}
                      className={`
                        w-4 h-4 rounded border-2 flex items-center justify-center text-xs
                        ${task.completed 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300 hover:border-green-500'
                        }
                      `}
                    >
                      {task.completed && '✓'}
                    </button>
                    <span className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                      {task.text}
                    </span>
                  </div>
                ))}
              </div>
            )}
            
            {!allTasksCompleted && (
              <p className="text-xs text-orange-600 mt-2">
                Complete all tasks to mark habit as done for today
              </p>
            )}
          </div>
        )}
      </div>
    );
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Daily Habits</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Habit</span>
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">
            {editingHabit ? 'Edit Habit' : 'Add New Habit'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Habit name"
              value={newHabit.name}
              onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={newHabit.category}
              onChange={(e) => {
                const category = e.target.value;
                const color = categoryColors[category] || '#3B82F6';
                setNewHabit({ ...newHabit, category, color });
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Category</option>
              {Object.keys(categoryColors).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Custom Task (Optional)</label>
            <input
              type="text"
              placeholder="Add a specific task for this habit..."
              value={newHabit.customTask}
              onChange={(e) => setNewHabit({ ...newHabit, customTask: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              Example: "Do 20 push-ups" or "Read for 30 minutes"
            </p>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={editingHabit ? updateHabit : addHabit}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              {editingHabit ? 'Update Habit' : 'Add Habit'}
            </button>
            <button
              onClick={() => setShowReminderForm(true)}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Create Reminder
            </button>
            <button
              onClick={editingHabit ? cancelEdit : () => setShowAddForm(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Add Reminder Form */}
      {showReminderForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Create Habit Reminder</h3>
          <p className="text-sm text-gray-600 mb-4">
            Create a reminder to help you remember to complete your habits. You can set up notifications in the Reminders tab.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Reminder title (e.g., 'Do morning workout')"
              value={newReminder.title}
              onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <select
              value={newReminder.priority}
              onChange={(e) => setNewReminder({ ...newReminder, priority: e.target.value as 'low' | 'medium' | 'high' })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="low">Low Priority 🟢</option>
              <option value="medium">Medium Priority 🟡</option>
              <option value="high">High Priority 🔴</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <textarea
              placeholder="Additional details about this reminder..."
              value={newReminder.description}
              onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="flex space-x-3">
            <button
              onClick={addReminder}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Create Reminder
            </button>
            <button
              onClick={() => setShowReminderForm(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.map(habit => (
          <HabitCard key={habit.id} habit={habit} />
        ))}
      </div>

      {habits.length === 0 && (
        <div className="text-center py-12">
          <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No habits yet</h3>
          <p className="text-gray-500 mb-4">Start building better habits by adding your first one.</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add Your First Habit
          </button>
        </div>
      )}
    </div>
  );
};

export default HabitsTab;