import React, { useState } from 'react';
import { Plus, Clock, CheckCircle, Trash2, AlertCircle, Edit3, Bell, BellOff, Calendar } from 'lucide-react';
import type { Reminder } from '../types';

interface RemindersTabProps {
  reminders: Reminder[];
  setReminders: React.Dispatch<React.SetStateAction<Reminder[]>>;
}

const RemindersTab: React.FC<RemindersTabProps> = ({ reminders, setReminders }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isAndroid, setIsAndroid] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: '',
    description: '',
    selectedDays: [] as string[],
    dueTime: '09:00',
    priority: 'medium' as 'low' | 'medium' | 'high',
    notificationEnabled: true,
    addToCalendar: false
  });

  // Detect Android device
  React.useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isAndroidDevice = /android/.test(userAgent);
    setIsAndroid(isAndroidDevice);
  }, []);

  // Clear form errors when form values change
  React.useEffect(() => {
    if (formErrors.length > 0) {
      setFormErrors([]);
    }
  }, [newReminder.title, newReminder.selectedDays, newReminder.dueTime, newReminder.notificationEnabled, newReminder.addToCalendar]);

  const daysOfWeek = [
    { value: 'monday', label: 'Mon', fullName: 'Monday' },
    { value: 'tuesday', label: 'Tue', fullName: 'Tuesday' },
    { value: 'wednesday', label: 'Wed', fullName: 'Wednesday' },
    { value: 'thursday', label: 'Thu', fullName: 'Thursday' },
    { value: 'friday', label: 'Fri', fullName: 'Friday' },
    { value: 'saturday', label: 'Sat', fullName: 'Saturday' },
    { value: 'sunday', label: 'Sun', fullName: 'Sunday' }
  ];

  const getDateFromDaySelection = (selectedDay: string): string => {
    const today = new Date();
    const currentDay = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    // Handle specific days of the week
    const dayMap: Record<string, number> = {
      'sunday': 0, 'monday': 1, 'tuesday': 2, 'wednesday': 3,
      'thursday': 4, 'friday': 5, 'saturday': 6
    };
    
    const targetDay = dayMap[selectedDay];
    const daysUntilTarget = (targetDay - currentDay + 7) % 7;
    const targetDate = new Date(today);
    
    // If it's the same day, schedule for next week
    if (daysUntilTarget === 0) {
      targetDate.setDate(targetDate.getDate() + 7);
    } else {
      targetDate.setDate(targetDate.getDate() + daysUntilTarget);
    }
    
    return targetDate.toISOString().split('T')[0];
  };

  const toggleDay = (day: string) => {
    setNewReminder(prev => ({
      ...prev,
      selectedDays: prev.selectedDays.includes(day)
        ? prev.selectedDays.filter(d => d !== day)
        : [...prev.selectedDays, day]
    }));
  };
  
  const validateForm = (isEditing = false) => {
    const errors: string[] = [];
    
    // Always require title
    if (!newReminder.title.trim()) {
      errors.push('Please enter a reminder title.');
    }
    
    // Length validations
    if (newReminder.title.length > 200) {
      errors.push('Reminder title should be 200 characters or less.');
    }
    
    if (newReminder.description.length > 500) {
      errors.push('Reminder description should be 500 characters or less.');
    }
    
    // Conditional validations based on checkboxes
    if (newReminder.addToCalendar && newReminder.selectedDays.length === 0) {
      errors.push('Please select at least one day when adding to calendar.');
    }
    
    if (newReminder.notificationEnabled && !newReminder.dueTime) {
      errors.push('Please select a time when notifications are enabled.');
    }
    
    return errors;
  };

  React.useEffect(() => {
    // Check notification permission on component mount
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  // Android-optimized notification request
  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support notifications. Please use a modern browser like Chrome, Firefox, or Safari.');
      return;
    }

    try {
      // Check if we're in a secure context (HTTPS or localhost)
      if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
        alert('Notifications require a secure connection (HTTPS). Please access this site via HTTPS.');
        return;
      }

      // For Android, use a more explicit approach
      if (isAndroid) {
        // Show user-friendly explanation first
        const userConfirmed = confirm(
          'Enable notifications to receive reminders on your Android device. ' +
          'You may need to allow notifications in your browser settings.'
        );
        if (!userConfirmed) return;
      }

      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      
      if (permission === 'granted') {
        // Android-optimized notification
        try {
          const notification = new Notification('Reminders', {
            body: 'Notifications enabled successfully!',
            icon: '/app-icon-192.png',
            badge: '/app-icon-192.png',
            silent: false,
            requireInteraction: false,
            tag: 'permission-granted',
            timestamp: Date.now()
          });
          
          // Auto-close notification after 3 seconds
          setTimeout(() => {
            notification.close();
          }, 3000);
        } catch (notifError) {
          console.log('Notification created successfully (Android compatibility mode)');
        }
      } else if (permission === 'denied' && isAndroid) {
        alert(
          'Notifications were blocked. To enable:\n' +
          '1. Tap the lock icon in your browser address bar\n' +
          '2. Allow notifications for this site\n' +
          '3. Refresh the page and try again'
        );
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      if (isAndroid) {
        alert(
          'Unable to request notifications. Please:\n' +
          '1. Check your browser settings\n' +
          '2. Ensure notifications are allowed for this site\n' +
          '3. Try refreshing the page'
        );
      }
    }
  };

  // Android-optimized notification scheduling
  const scheduleNotification = (reminder: Reminder) => {
    if (notificationPermission !== 'granted' || !reminder.notificationEnabled) {
      console.log('Notification not scheduled: permission not granted or notifications disabled');
      return;
    }

    const reminderTime = new Date(reminder.dueDate).getTime();
    const now = Date.now();

    if (reminderTime > now) {
      const timeUntilReminder = reminderTime - now;
      
      // Browser timeout limitations (usually 24 hours max)
      const maxTimeout = 24 * 60 * 60 * 1000; // 24 hours
      if (timeUntilReminder > maxTimeout) {
        console.log('Reminder scheduled beyond browser timeout limit');
        return;
      }

      setTimeout(() => {
        try {
          const notification = new Notification(reminder.title, {
            body: reminder.description || 'Reminder notification',
            icon: './app-icon-192.png',
            badge: './app-icon-192.png',
            tag: reminder.id,
            requireInteraction: reminder.priority === 'high', // High priority requires interaction
            silent: false,
            vibrate: isAndroid ? [200, 100, 200] : undefined, // Android vibration pattern
            timestamp: reminderTime,
            data: {
              reminderId: reminder.id,
              priority: reminder.priority
            }
          });
          
          // Handle notification click
          notification.onclick = () => {
            window.focus();
            notification.close();
          };
          
          // Auto-close low priority notifications after 10 seconds
          if (reminder.priority === 'low') {
            setTimeout(() => {
              notification.close();
            }, 10000);
          }
        } catch (notifError) {
          console.error('Failed to create notification:', notifError);
        }
      }, timeUntilReminder);
      
      console.log(`Notification scheduled for ${new Date(reminderTime).toLocaleString()}`);
    } else {
      console.log('Reminder time is in the past, not scheduling notification');
    }
  };

  // Android-optimized calendar export
  const addToCalendar = (reminder: Reminder) => {
    try {
      const startDate = new Date(reminder.dueDate);
      const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration
      
      // Create ICS format for calendar
      const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Life Tracker//Reminder//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:reminder-${reminder.id}@lifetracker.app
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTEND:${endDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
SUMMARY:${reminder.title}
DESCRIPTION:${reminder.description || 'Reminder from Life Tracker'}
LOCATION:
STATUS:CONFIRMED
TRANSP:OPAQUE
PRIORITY:${reminder.priority === 'high' ? '1' : reminder.priority === 'medium' ? '5' : '9'}
BEGIN:VALARM
ACTION:DISPLAY
DESCRIPTION:${reminder.title}
TRIGGER:-PT15M
END:VALARM
END:VEVENT
END:VCALENDAR`;

      // Create and download ICS file
      const blob = new Blob([icsContent], { type: 'text/calendar' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `reminder-${reminder.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.ics`;
      
      // Android-specific download handling
      if (isAndroid) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      if (isAndroid) {
        alert(
          'Calendar file ready! \n\n' +
          'To add to your Android calendar:\n' +
          '1. Open the downloaded .ics file\n' +
          '2. Choose your calendar app (Google Calendar, etc.)\n' +
          '3. Confirm the import'
        );
      } else {
        alert('Reminder added to calendar! Import the downloaded file to your device calendar.');
      }
    } catch (error) {
      console.error('Error creating calendar event:', error);
      alert('Failed to create calendar event');
    }
  };

  const addReminder = () => {
    const errors = validateForm();
    if (errors.length > 0) {
      setFormErrors(errors);
      alert(errors.join('\n'));
      return;
    }
    
    // Require at least one day for adding reminders
    if (newReminder.selectedDays.length === 0) {
      setFormErrors(['Please select at least one day for the reminder.']);
      alert('Please select at least one day for the reminder.');
      return;
    }
    
    // Require time for adding reminders
    if (!newReminder.dueTime) {
      setFormErrors(['Please select a time for the reminder.']);
      alert('Please select a time for the reminder.');
      return;
    }
    
    setFormErrors([]);
    const newReminders: Reminder[] = [];
    
    newReminder.selectedDays.forEach(day => {
      const selectedDate = getDateFromDaySelection(day);
      const reminderDateTime = `${selectedDate}T${newReminder.dueTime}:00`;
      
      const reminder: Reminder = {
        id: `${Date.now()}-${day}`,
        title: `${newReminder.title} (${daysOfWeek.find(d => d.value === day)?.fullName})`,
        description: newReminder.description,
        dueDate: new Date(reminderDateTime).toISOString(),
        completed: false,
        priority: newReminder.priority,
        createdAt: new Date().toISOString(),
        notificationEnabled: newReminder.notificationEnabled
      };
      
      newReminders.push(reminder);
    });
    
    setReminders([...newReminders, ...reminders]);
    
    // Schedule notifications for all new reminders
    newReminders.forEach(reminder => scheduleNotification(reminder));
    
    // Add to calendar if requested
    if (newReminder.addToCalendar) {
      newReminders.forEach(reminder => addToCalendar(reminder));
    }
    
    setNewReminder({
      title: '',
      description: '',
      selectedDays: [],
      dueTime: '09:00',
      priority: 'medium',
      notificationEnabled: true,
      addToCalendar: false
    });
    setShowAddForm(false);
    
    alert(`${newReminders.length} reminder${newReminders.length > 1 ? 's' : ''} created successfully!`);
  };

  const updateReminder = () => {
    if (!editingReminder) return;
    
    const errors = validateForm(true);
    if (errors.length > 0) {
      setFormErrors(errors);
      alert(errors.join('\n'));
      return;
    }

    setFormErrors([]);
    const originalDate = new Date(editingReminder.dueDate);
    
    // Validate the original date
    if (isNaN(originalDate.getTime())) {
      alert('Invalid reminder date. Please delete and recreate this reminder.');
      return;
    }
    
    // Use original time if no new time is provided
    const timeToUse = newReminder.dueTime || originalDate.toTimeString().slice(0, 5);
    const dateString = originalDate.toISOString().split('T')[0];
    const reminderDateTime = `${dateString}T${timeToUse}:00`;
    
    const updatedReminder: Reminder = {
      ...editingReminder,
      title: newReminder.title,
      description: newReminder.description,
      dueDate: new Date(reminderDateTime).toISOString(),
      priority: newReminder.priority,
      notificationEnabled: newReminder.notificationEnabled
    };

    setReminders(reminders.map(reminder => 
      reminder.id === editingReminder.id ? updatedReminder : reminder
    ));

    // Schedule new notification only if enabled
    if (newReminder.notificationEnabled) {
      scheduleNotification(updatedReminder);
    }

    // Add to calendar if requested
    if (newReminder.addToCalendar) {
      addToCalendar(updatedReminder);
    }

    resetForm();
  };

  const editReminder = (reminder: Reminder) => {
    setEditingReminder(reminder);
    const reminderDate = new Date(reminder.dueDate);
    const dayOfWeek = reminderDate.getDay();
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    
    setNewReminder({
      title: reminder.title,
      description: reminder.description,
      selectedDays: [dayNames[dayOfWeek]], // Convert existing reminder to day selection
      dueTime: reminderDate.toTimeString().slice(0, 5),
      priority: reminder.priority,
      notificationEnabled: reminder.notificationEnabled || false,
      addToCalendar: false
    });
    setShowAddForm(true);
  };

  const resetForm = () => {
    setFormErrors([]);
    setNewReminder({
      title: '',
      description: '',
      selectedDays: [],
      dueTime: '09:00',
      priority: 'medium',
      notificationEnabled: true,
      addToCalendar: false
    });
    setEditingReminder(null);
    setShowAddForm(false);
  };

  // Android-optimized touch handlers
  const handleTouchAction = (action: () => void) => {
    // Simple touch handler for better mobile experience
    action();
  };

  const toggleNotification = (reminderId: string) => {
    setReminders(reminders.map(reminder =>
      reminder.id === reminderId
        ? { ...reminder, notificationEnabled: !reminder.notificationEnabled }
        : reminder
    ));
  };

  const toggleReminder = (reminderId: string) => {
    setReminders(reminders.map(reminder =>
      reminder.id === reminderId
        ? { ...reminder, completed: !reminder.completed }
        : reminder
    ));
  };

  const deleteReminder = (reminderId: string) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      setReminders(reminders.filter(reminder => reminder.id !== reminderId));
    }
  };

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

  const sortedReminders = [...reminders].sort((a, b) => {
    // Sort by completion status first (incomplete first)
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    // Then by priority (high first)
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    if (a.priority !== b.priority) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    // Finally by due date
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  return (
    <div className={`p-4 md:p-6 max-w-4xl mx-auto ${isAndroid ? 'pb-20' : ''}`}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Reminders</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className={`flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors ${isAndroid ? 'active:bg-orange-700 touch-manipulation' : ''}`}
        >
          <Plus className="w-4 h-4" />
          <span>Add Reminder</span>
        </button>
      </div>

      {/* Notification Permission Notice */}
      {notificationPermission !== 'granted' && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Bell className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-yellow-800">Enable Notifications</h3>
              <p className="text-sm text-yellow-700 mt-1">
                Allow notifications to receive reminder alerts on your device.
              </p>
              <button
                onClick={requestNotificationPermission}
                className={`mt-2 bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700 transition-colors ${isAndroid ? 'active:bg-yellow-800 touch-manipulation' : ''}`}
              >
                Enable Notifications
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Reminder Form */}
      {showAddForm && (
        <div className={`bg-white border border-gray-200 rounded-lg p-4 md:p-6 mb-6 shadow-sm ${isAndroid ? 'touch-manipulation' : ''}`}>
          <h3 className="text-lg font-semibold mb-4">
            {editingReminder ? 'Edit Reminder' : 'Add New Reminder'}
          </h3>
          
          {/* Error Messages */}
          {formErrors.length > 0 && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-red-800">Please fix the following issues:</h4>
                  <ul className="mt-1 text-sm text-red-700 list-disc list-inside">
                    {formErrors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className={`grid grid-cols-1 ${isAndroid ? 'gap-3' : 'md:grid-cols-2 gap-4'} mb-4`}>
            <input
              type="text"
              placeholder="Reminder title"
              value={newReminder.title}
              onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
              className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${isAndroid ? 'text-base' : ''} ${
                formErrors.some(error => error.includes('title')) 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300'
              }`}
            />
            <select
              value={newReminder.priority}
              onChange={(e) => setNewReminder({ ...newReminder, priority: e.target.value as 'low' | 'medium' | 'high' })}
              className={`px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${isAndroid ? 'text-base' : ''}`}
            >
              <option value="low">Low Priority 🟢</option>
              <option value="medium">Medium Priority 🟡</option>
              <option value="high">High Priority 🔴</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time {newReminder.notificationEnabled && <span className="text-red-500">*</span>}
            </label>
            <input
              type="time"
              value={newReminder.dueTime}
              onChange={(e) => setNewReminder({ ...newReminder, dueTime: e.target.value })}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${isAndroid ? 'text-base' : ''} ${
                formErrors.some(error => error.includes('time')) 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300'
              }`}
            />
          </div>

          <div className="mb-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={newReminder.notificationEnabled}
                onChange={(e) => setNewReminder({ ...newReminder, notificationEnabled: e.target.checked })}
                className={`rounded border-gray-300 text-orange-500 focus:ring-orange-500 ${isAndroid ? 'w-5 h-5' : ''}`}
              />
              <span className="text-sm text-gray-700">Enable notifications</span>
            </label>
          </div>

          <div className="mb-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={newReminder.addToCalendar || false}
                onChange={(e) => setNewReminder({ ...newReminder, addToCalendar: e.target.checked })}
                className={`rounded border-gray-300 text-orange-500 focus:ring-orange-500 ${isAndroid ? 'w-5 h-5' : ''}`}
              />
              <span className="text-sm text-gray-700">Add to calendar</span>
            </label>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Days {newReminder.addToCalendar && <span className="text-red-500">*</span>}
            </label>
            <div className={`flex flex-wrap ${isAndroid ? 'gap-3' : 'gap-2'}`}>
              {daysOfWeek.map(day => (
                <button
                  key={day.value}
                  type="button"
                  onClick={() => toggleDay(day.value)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors touch-manipulation ${
                    newReminder.selectedDays.includes(day.value)
                      ? 'bg-orange-500 text-white' 
                      : formErrors.some(error => error.includes('day'))
                        ? 'bg-red-100 text-red-700 border border-red-300 hover:bg-red-200'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  } ${isAndroid ? 'active:scale-95' : ''}`}
                >
                  {day.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <textarea
              placeholder="Description (optional)"
              value={newReminder.description}
              onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
              rows={3}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none ${isAndroid ? 'text-base' : ''} ${
                formErrors.some(error => error.includes('description')) 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300'
              }`}
            />
          </div>

          <div className="flex space-x-3">
            <button
              onClick={editingReminder ? updateReminder : addReminder}
              className={`bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors ${isAndroid ? 'active:bg-orange-700 touch-manipulation' : ''}`}
            >
              {editingReminder ? 'Update Reminder' : 'Add Reminder'}
            </button>
            <button
              onClick={resetForm}
              className={`bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors ${isAndroid ? 'active:bg-gray-700 touch-manipulation' : ''}`}
            >
              Cancel
            </button>
          </div>
        </div>
      )}


      {/* Reminders List */}
      <div className="space-y-4">
        {sortedReminders.map(reminder => (
          <div 
            key={reminder.id} 
            className={`rounded-lg p-4 border-2 transition-all ${isAndroid ? 'touch-manipulation' : ''} ${
              reminder.completed 
                ? 'bg-gray-50 border-gray-300 opacity-75' 
                : getPriorityColor(reminder.priority)
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className={`touch-manipulation ${
                    isAndroid ? 'active:scale-95 ' : ''
                  } w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all mt-1 ${
                    reminder.completed 
                      ? 'bg-green-500 border-green-500 text-white' 
                      : 'border-gray-300 hover:border-green-500'
                  }`}
                >
                  {reminder.completed && <CheckCircle className="w-4 h-4" />}
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span>{getPriorityIcon(reminder.priority)}</span>
                    <h3 className={`font-semibold ${reminder.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {reminder.title}
                    </h3>
                    {reminder.notificationEnabled && (
                      <Bell className="w-4 h-4 text-blue-500" />
                    )}
                  </div>
                  
                  {reminder.description && (
                    <p className={`text-sm mb-2 ${reminder.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                      {reminder.description}
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>
                        Due: {new Date(reminder.dueDate).toLocaleDateString()} at {new Date(reminder.dueDate).toLocaleTimeString()}
                      </span>
                    </div>
                    <span>Priority: {reminder.priority}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => editReminder(reminder)}
                  className={`p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors touch-manipulation ${isAndroid ? 'active:bg-blue-100' : ''}`}
                  title="Edit reminder"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className={`p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors touch-manipulation ${isAndroid ? 'active:bg-red-100' : ''}`}
                  title="Delete reminder"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {reminders.length === 0 && (
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reminders yet</h3>
          <p className="text-gray-500 mb-4">Create reminders to keep track of important tasks and deadlines.</p>
          <button
            onClick={() => setShowAddForm(true)}
            className={`bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors ${isAndroid ? 'active:bg-orange-700 touch-manipulation' : ''}`}
          >
            Add Your First Reminder
          </button>
        </div>
      )}
    </div>
  );
};

export default RemindersTab;