import React, { useState, useEffect } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import Navigation from './components/Navigation';
import Settings from './components/Settings';
import DailyBriefingTab from './components/DailyBriefingTab';
import HabitsTab from './components/HabitsTab';
import SpendingTab from './components/SpendingTab';
import JournalTab from './components/JournalTab';
import GoalsTab from './components/GoalsTab';
import MantrasTab from './components/MantrasTab';
import ScriptureTab from './components/ScriptureTab';
import RemindersTab from './components/RemindersTab';
import CalendarTab from './components/CalendarTab';
import type { 
  Habit, 
  Expense, 
  JournalEntry, 
  Goal, 
  Reminder, 
  Mantra,
  Scripture,
  CalendarEvent
} from './types';

function App() {
  const [activeTab, setActiveTab] = useState('briefing');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // State for all data
  const [habits, setHabits] = useState<Habit[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [mantras, setMantras] = useState<Mantra[]>([]);
  const [scriptures, setScriptures] = useState<Scripture[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);

  // Load data from localStorage on component mount
  useEffect(() => {
    setIsLoading(true);
    setError(null);
    
    const loadData = (key: string, setter: Function) => {
      try {
        const data = localStorage.getItem(key);
        if (data) {
          const parsedData = JSON.parse(data);
          
          // Validate data structure
          if (!Array.isArray(parsedData)) {
            console.warn(`Invalid data structure for ${key}, resetting to empty array`);
            setter([]);
            localStorage.removeItem(key);
            return;
          }
          
          // Special handling for habits to ensure tasks property exists
          if (key === 'lifeTracker_habits') {
            const habitsWithTasks = parsedData.map((habit: any) => ({
              ...habit,
              tasks: Array.isArray(habit.tasks) ? habit.tasks : []
            }));
            setter(habitsWithTasks);
          } else {
            setter(parsedData);
          }
        } else {
          // Initialize with empty array if no data exists
          setter([]);
        }
      } catch (error) {
        console.error(`Error loading ${key}:`, error);
        setError(`Failed to load ${key.replace('lifeTracker_', '')}`);
        // Reset to empty array/state if data is corrupted
        setter([]);
        // Clear corrupted data
        localStorage.removeItem(key);
      }
    };

    loadData('lifeTracker_habits', setHabits);
    loadData('lifeTracker_expenses', setExpenses);
    loadData('lifeTracker_journalEntries', setJournalEntries);
    loadData('lifeTracker_goals', setGoals);
    loadData('lifeTracker_reminders', setReminders);
    loadData('lifeTracker_mantras', setMantras);
    loadData('lifeTracker_scriptures', setScriptures);
    loadData('lifeTracker_calendarEvents', setCalendarEvents);

    // Load theme preference
    const savedTheme = localStorage.getItem('lifeTracker_theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    } else {
      // Check system preference
      setIsDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    
    setIsLoading(false);
  }, []);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('lifeTracker_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Optimized: Save data to localStorage with debouncing and error handling
  useEffect(() => {
    if (isLoading) return; // Don't save during initial load
    
    const saveData = () => {
      try {
        if (!Array.isArray(habits)) {
          return;
        }
        localStorage.setItem('lifeTracker_habits', JSON.stringify(habits));
      } catch (error) {
        console.error('Error saving habits:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [habits, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    
    const saveData = () => {
      try {
        if (!Array.isArray(expenses)) {
          return;
        }
        localStorage.setItem('lifeTracker_expenses', JSON.stringify(expenses));
      } catch (error) {
        console.error('Error saving expenses:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [expenses, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    
    const saveData = () => {
      try {
        if (!Array.isArray(journalEntries)) {
          return;
        }
        localStorage.setItem('lifeTracker_journalEntries', JSON.stringify(journalEntries));
      } catch (error) {
        console.error('Error saving journal entries:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [journalEntries, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    
    const saveData = () => {
      try {
        if (!Array.isArray(goals)) {
          return;
        }
        localStorage.setItem('lifeTracker_goals', JSON.stringify(goals));
      } catch (error) {
        console.error('Error saving goals:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [goals, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    
    const saveData = () => {
      try {
        if (!Array.isArray(reminders)) {
          return;
        }
        localStorage.setItem('lifeTracker_reminders', JSON.stringify(reminders));
      } catch (error) {
        console.error('Error saving reminders:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [reminders, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    
    const saveData = () => {
      try {
        if (!Array.isArray(mantras)) {
          return;
        }
        localStorage.setItem('lifeTracker_mantras', JSON.stringify(mantras));
      } catch (error) {
        console.error('Error saving mantras:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [mantras, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    
    const saveData = () => {
      try {
        if (!Array.isArray(scriptures)) {
          return;
        }
        localStorage.setItem('lifeTracker_scriptures', JSON.stringify(scriptures));
      } catch (error) {
        console.error('Error saving scriptures:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [scriptures, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    
    const saveData = () => {
      try {
        if (!Array.isArray(calendarEvents)) {
          return;
        }
        localStorage.setItem('lifeTracker_calendarEvents', JSON.stringify(calendarEvents));
      } catch (error) {
        console.error('Error saving calendar events:', error);
      }
    };
    const timeoutId = setTimeout(saveData, 300);
    return () => clearTimeout(timeoutId);
  }, [calendarEvents, isLoading]);

  // Handler functions for Daily Briefing
  const handleAddExpense = () => {
    setActiveTab('spending');
  };

  const handleCompleteReminder = (reminderId: string) => {
    setReminders(reminders.map(reminder =>
      reminder.id === reminderId
        ? { ...reminder, completed: !reminder.completed }
        : reminder
    ));
  };

  const handleNavigateToTab = (tab: string) => {
    setActiveTab(tab);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your data...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Reload App
          </button>
        </div>
      </div>
    );
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'briefing':
        return (
          <DailyBriefingTab 
            expenses={expenses}
            reminders={reminders}
            habits={habits}
            onAddExpense={handleAddExpense}
            onCompleteReminder={handleCompleteReminder}
            onNavigateToTab={handleNavigateToTab}
          />
        );
      case 'habits':
        return <HabitsTab habits={habits} setHabits={setHabits} reminders={reminders} setReminders={setReminders} />;
      case 'spending':
        return <SpendingTab expenses={expenses} setExpenses={setExpenses} />;
      case 'journal':
        return <JournalTab entries={journalEntries} setEntries={setJournalEntries} habits={habits} />;
      case 'goals':
        return <GoalsTab goals={goals} setGoals={setGoals} setActiveTab={setActiveTab} habits={habits} setHabits={setHabits} />;
      case 'mantras':
        return <MantrasTab mantras={mantras} setMantras={setMantras} habits={habits} />;
      case 'scripture':
        return <ScriptureTab scriptures={scriptures} setScriptures={setScriptures} />;
      case 'reminders':
        return <RemindersTab reminders={reminders} setReminders={setReminders} />;
      case 'calendar':
        return <CalendarTab events={calendarEvents} setEvents={setCalendarEvents} />;
      default:
        return (
          <DailyBriefingTab 
            expenses={expenses}
            reminders={reminders}
            habits={habits}
            onAddExpense={handleAddExpense}
            onCompleteReminder={handleCompleteReminder}
            onNavigateToTab={handleNavigateToTab}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors" style={{ backgroundColor: '#f9fafb' }}>
        <div className="max-w-6xl mx-auto safe-area-content">
        <Navigation 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          onSettingsClick={() => setShowSettings(true)}
        />
        <Settings
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          expenses={expenses}
        />
        <main className="pb-8 px-2 sm:px-4">
          {renderActiveTab()}
        </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;