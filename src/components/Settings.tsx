import React, { useState, useEffect } from 'react';
import { X, Sun, Moon, Bell, BellOff, Download, FileText, AlertCircle, Smartphone, Wifi } from 'lucide-react';
import type { Expense } from '../types';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
  expenses: Expense[];
}

const Settings: React.FC<SettingsProps> = ({ 
  isOpen, 
  onClose, 
  isDarkMode, 
  setIsDarkMode,
  expenses 
}) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [isServiceWorkerSupported, setIsServiceWorkerSupported] = useState(false);
  const [isPWAInstalled, setIsPWAInstalled] = useState(false);
  const [isSecureContext, setIsSecureContext] = useState(false);

  useEffect(() => {
    // Check current notification permission
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }

    // Load notification preference from localStorage
    const savedNotificationPref = localStorage.getItem('lifeTracker_notifications');
    if (savedNotificationPref) {
      setNotificationsEnabled(savedNotificationPref === 'enabled');
    }

    // Check PWA and service worker support
    setIsServiceWorkerSupported('serviceWorker' in navigator);
    setIsSecureContext(window.isSecureContext);
    
    // Check if PWA is installed
    const checkPWAInstalled = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      const isInWebAppiOS = (window.navigator as any).standalone === true;
      setIsPWAInstalled(isStandalone || isInWebAppiOS);
    };
    
    checkPWAInstalled();
    window.matchMedia('(display-mode: standalone)').addEventListener('change', checkPWAInstalled);
  }, []);

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support notifications. Please use a modern browser like Chrome, Firefox, or Safari.');
      return;
    }

    try {

      // Check if we're on mobile and provide specific instructions
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      
      if (isMobile) {
        const installMessage = !isPWAInstalled ? 
          '\n\nFor best mobile notifications:\n• Add this app to your home screen\n• Open from home screen (not browser)\n' : '';
        
        const userConfirmed = confirm(
          'Enable notifications to receive reminders on your phone.\n\n' +
          'On mobile devices:\n' +
          '• Allow notifications when prompted\n' +
          '• Check browser settings if blocked\n' +
          '• Keep the app open in background for best results' +
          installMessage +
          '\n\nFor iPhone users:\n' +
          '• iOS 16.4+ required for web notifications\n' +
          '• Works best when added to home screen'
        );
        if (!userConfirmed) return;
      }

      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      
      if (permission === 'granted') {
        setNotificationsEnabled(true);
        localStorage.setItem('lifeTracker_notifications', 'enabled');

        // Show test notification
        try {
          const notification = new Notification('Life Tracker', {
            body: 'Notifications enabled successfully!',
            icon: './app-icon-192.png',
            badge: './app-icon-192.png',
            tag: 'settings-test',
            requireInteraction: false,
            silent: false,
            vibrate: isMobile ? [200, 100, 200] : undefined,
            actions: [],
            timestamp: Date.now()
          });
          
          // Auto-close after 3 seconds
          setTimeout(() => {
            notification.close();
          }, 3000);
        } catch (notifError) {
          console.log('Notification created (mobile compatibility mode)');
        }
      } else {
        setNotificationsEnabled(false);
        localStorage.setItem('lifeTracker_notifications', 'disabled');
        
        if (permission === 'denied' && isMobile) {
          alert(
            'Notifications were blocked. To enable on mobile:\n\n' +
            'Chrome/Edge:\n' +
            '1. Tap the lock/info icon in address bar\n' +
            '2. Allow notifications for this site\n\n' +
            'Safari (iOS 16.4+):\n' +
            '1. Add to home screen first\n' +
            '2. Open from home screen\n' +
            '3. Refresh the page and try again'
          );
        }
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      alert(
        'Unable to request notifications. Please:\n' +
        '1. Check your browser settings\n' +
        '2. For DuckDuckGo/Samsung Internet: Check phone Settings → Apps → [Browser] → Notifications\n' +
        '3. Ensure notifications are allowed for this site\n' +
        '4. Try refreshing the page'
      );
    }
  };

  const installPWA = () => {
    alert('To install this app:\n\n• Chrome/Edge: Look for "Install" or "Add to Home Screen" in browser menu\n• Safari: Tap Share → Add to Home Screen\n• Firefox: Tap Menu → Install\n\nInstalling improves notification reliability!');
  };


  const toggleNotifications = () => {
    if (notificationPermission !== 'granted') {
      requestNotificationPermission();
    } else {
      const newState = !notificationsEnabled;
      setNotificationsEnabled(newState);
      localStorage.setItem('lifeTracker_notifications', newState ? 'enabled' : 'disabled');
    }
  };

  const exportCashflowData = () => {
    try {
      if (expenses.length === 0) {
        alert('No expense data to export');
        return;
      }

      // Calculate summary statistics
      const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
      const currentMonth = new Date().toISOString().slice(0, 7);
      const monthlyExpenses = expenses.filter(expense => expense.date.startsWith(currentMonth));
      const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
      
      const categoryTotals = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
        return acc;
      }, {} as Record<string, number>);

      // Create export data
      const exportData = {
        exportDate: new Date().toISOString(),
        appVersion: '1.2.0',
        summary: {
          totalExpenses: totalExpenses,
          totalTransactions: expenses.length,
          monthlyTotal: monthlyTotal,
          monthlyTransactions: monthlyExpenses.length,
          categoryBreakdown: categoryTotals
        },
        expenses: expenses.map(expense => ({
          id: expense.id,
          date: expense.date,
          amount: expense.amount,
          category: expense.category,
          description: expense.description
        }))
      };

      // Create and download file
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `cashflow-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
      
      alert(`Successfully exported ${expenses.length} transactions!`);
    } catch (error) {
      console.error('Error exporting cashflow data:', error);
      alert('Failed to export cashflow data');
    }
  };

  const exportCashflowCSV = () => {
    try {
      if (expenses.length === 0) {
        alert('No expense data to export');
        return;
      }

      // Create CSV content
      const headers = ['Date', 'Amount', 'Category', 'Description'];
      const csvContent = [
        headers.join(','),
        ...expenses.map(expense => [
          expense.date,
          expense.amount.toString(),
          `"${expense.category}"`,
          `"${expense.description || ''}"`
        ].join(','))
      ].join('\n');

      // Create and download file
      const dataBlob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `cashflow-export-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
      
      alert(`Successfully exported ${expenses.length} transactions as CSV!`);
    } catch (error) {
      console.error('Error exporting CSV:', error);
      alert('Failed to export CSV file');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 safe-area-modal">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Settings Content */}
        <div className="p-6 space-y-6">
          {/* Theme Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">Appearance</h3>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-blue-500" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-500" />
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Switch between light and dark themes
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`
                  relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                  ${isDarkMode ? 'bg-blue-600' : 'bg-gray-300'}
                `}
              >
                <span
                  className={`
                    inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}
                  `}
                />
              </button>
            </div>
          </div>

          {/* Notification Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  {notificationsEnabled ? (
                    <Bell className="w-5 h-5 text-green-500" />
                  ) : (
                    <BellOff className="w-5 h-5 text-gray-500" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      Push Notifications
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Receive reminders and updates
                    </p>
                  </div>
                </div>
                <button
                  onClick={toggleNotifications}
                  className={`
                    relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                    ${notificationsEnabled ? 'bg-green-600' : 'bg-gray-300'}
                  `}
                >
                  <span
                    className={`
                      inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                      ${notificationsEnabled ? 'translate-x-6' : 'translate-x-1'}
                    `}
                  />
                </button>
              </div>

              {notificationPermission === 'denied' && (
                <div className="flex items-start space-x-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-red-800 dark:text-red-200">
                      Notifications Blocked
                    </p>
                    <p className="text-sm text-red-600 dark:text-red-300">
                      Please enable notifications in your browser settings to receive reminders.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Enhanced Mobile Notification Info */}
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-start space-x-3">
              <Smartphone className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">
                  Mobile Notification Setup
                </h4>
                
                <div className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${isSecureContext ? 'bg-green-500' : 'bg-red-500'}`} />
                    <span>Secure Connection (HTTPS): {isSecureContext ? 'Yes' : 'No'}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${isServiceWorkerSupported ? 'bg-green-500' : 'bg-red-500'}`} />
                    <span>Browser Support: {isServiceWorkerSupported ? 'Yes' : 'No'}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${isPWAInstalled ? 'bg-green-500' : 'bg-yellow-500'}`} />
                    <span>Installed as App: {isPWAInstalled ? 'Yes' : 'Recommended'}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${notificationPermission === 'granted' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                    <span>Notification Permission: {notificationPermission}</span>
                  </div>
                </div>

                {!isPWAInstalled && (
                  <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-700">
                    <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                      <strong>For best mobile notifications:</strong>
                    </p>
                    <button
                      onClick={installPWA}
                      className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                    >
                      <Smartphone className="w-4 h-4" />
                      <span>Install App to Home Screen</span>
                    </button>
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-700">
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    <strong>Mobile Tips:</strong><br/>
                    • iPhone: Requires iOS 16.4+ for web notifications<br/>
                    • Android: Works in Chrome, Edge, Firefox<br/>
                    • Best experience: Install app to home screen<br/>
                    • Keep app open in background for reliable notifications
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Export Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">Data Export</h3>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <FileText className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      Cashflow Data
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Export your expense and income data
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={exportCashflowData}
                    className="flex items-center space-x-2 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export JSON</span>
                  </button>
                  <button
                    onClick={exportCashflowCSV}
                    className="flex items-center space-x-2 bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {expenses.length} transactions available for export
                </p>
                <p className="text-sm text-red-600 dark:text-red-300">
                  Data exports are saved locally to your device
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="w-full bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Close Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;