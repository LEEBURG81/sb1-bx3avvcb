import React from 'react';
import { 
  Target, 
  Calendar, 
  BookOpen, 
  DollarSign, 
  CheckSquare, 
  Zap, 
  PenTool,
  Menu,
  X,
  Settings,
  Clock
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSettingsClick: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab, onSettingsClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Memoize tabs array to prevent unnecessary re-renders
  const tabs = React.useMemo(() => [
    { id: 'briefing', label: 'Daily Briefing', icon: Calendar, color: 'text-indigo-500' },
    { id: 'spending', label: 'Cashflow', icon: DollarSign, color: 'text-green-500' },
    { id: 'scripture', label: 'Scripture', icon: BookOpen, color: 'text-blue-500' },
    { id: 'journal', label: 'Journal', icon: PenTool, color: 'text-purple-500' },
    { id: 'goals', label: 'Goals', icon: Target, color: 'text-red-500' },
    { id: 'habits', label: 'Habits', icon: CheckSquare, color: 'text-blue-500' },
    { id: 'mantras', label: 'I AM', icon: Zap, color: 'text-green-500' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, color: 'text-blue-600' },
    { id: 'reminders', label: 'Reminders', icon: Clock, color: 'text-orange-500' },
  ], []);

  // Memoize active tab data
  const activeTabData = React.useMemo(() => 
    tabs.find(tab => tab.id === activeTab), 
    [tabs, activeTab]
  );

  // Memoize tab select handler
  const handleTabSelect = React.useCallback((tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    
    // Scroll to top when switching tabs
    try {
      if ('scrollTo' in window) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (error) {
      // Fallback for older browsers
      if ('scrollTo' in window) {
        window.scrollTo(0, 0);
      }
    }
  }, [setActiveTab]);

  return (
    <nav className="bg-sky-100 dark:bg-gray-800 border-b border-sky-300 dark:border-gray-700 sticky top-0 z-50 transition-colors safe-area-nav">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        {/* Mobile Navigation */}
        <div className="md:hidden py-2">
          <div className="flex items-center justify-between">
            <div className="relative">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-sky-200 dark:border-gray-600 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors text-sm"
              >
                {isMobileMenuOpen ? (
                  <X className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Menu className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                )}
                {activeTabData && (
                  <>
                    <activeTabData.icon className={`w-4 h-4 ${activeTabData.color}`} />
                    <span className="text-xs font-medium text-gray-900 dark:text-gray-100">{activeTabData.label}</span>
                  </>
                )}
              </button>
              
              {isMobileMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-gray-700 border border-sky-200 dark:border-gray-600 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    {tabs.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabSelect(tab.id)}
                          className={`
                            w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors
                            ${activeTab === tab.id ? 'bg-sky-50 dark:bg-gray-600 border-r-2 border-sky-500' : ''}
                          `}
                        >
                          <Icon className={`w-4 h-4 ${tab.color}`} />
                          <span className={`text-xs font-medium ${activeTab === tab.id ? 'text-sky-900 dark:text-gray-100' : 'text-gray-700 dark:text-gray-300'}`}>
                            {tab.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            
            {/* Settings Button */}
            <button
              onClick={onSettingsClick}
              className="p-1.5 rounded-lg bg-white dark:bg-gray-700 border border-sky-200 dark:border-gray-600 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              <Settings className="w-4 h-4 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-between py-2">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center space-x-2 px-3 py-2 rounded-lg font-medium text-sm whitespace-nowrap
                    transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700
                    ${activeTab === tab.id 
                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100' 
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100'
                    }
                  `}
                >
                  <Icon className={`w-4 h-4 ${activeTab === tab.id ? tab.color : ''}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
          
          {/* Desktop Theme Toggle */}
        {/* Desktop Settings Button */}
          <button
            className="p-1.5 rounded-lg bg-white dark:bg-gray-700 border border-sky-200 dark:border-gray-600 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            onClick={onSettingsClick}
          >
          <Settings className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </div>
      
      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-25 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navigation;