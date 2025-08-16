import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, MapPin, Bell, BellOff, Trash2, Edit3 } from 'lucide-react';
import type { CalendarEvent } from '../types';

interface CalendarTabProps {
  events: CalendarEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>;
}

const CalendarTab: React.FC<CalendarTabProps> = ({ events, setEvents }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [calendarPermission, setCalendarPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString().slice(0, 16),
    endDate: new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16),
    location: '',
    allDay: false,
    reminder: true,
    reminderMinutes: 15,
    category: 'Personal'
  });

  const categories = ['Personal', 'Work', 'Health', 'Social', 'Family', 'Travel', 'Education', 'Other'];
  const categoryColors: Record<string, string> = {
    'Personal': 'bg-blue-500',
    'Work': 'bg-gray-500',
    'Health': 'bg-green-500',
    'Social': 'bg-pink-500',
    'Family': 'bg-purple-500',
    'Travel': 'bg-orange-500',
    'Education': 'bg-indigo-500',
    'Other': 'bg-yellow-500'
  };

  const reminderOptions = [
    { value: 0, label: 'At event time' },
    { value: 5, label: '5 minutes before' },
    { value: 15, label: '15 minutes before' },
    { value: 30, label: '30 minutes before' },
    { value: 60, label: '1 hour before' },
    { value: 1440, label: '1 day before' }
  ];

  useEffect(() => {
    checkCalendarPermission();
  }, []);

  const checkCalendarPermission = async () => {
    // Check if we're in a secure context and have notification permissions
    if ('Notification' in window) {
      const permission = Notification.permission;
      setCalendarPermission(permission as 'granted' | 'denied' | 'prompt');
    }
  };

  const requestCalendarPermission = async () => {
    try {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        setCalendarPermission(permission as 'granted' | 'denied' | 'prompt');
        
        if (permission === 'granted') {
          // Show success notification
          new Notification('Calendar Access Granted', {
            body: 'You can now receive event notifications!',
            icon: '/app-icon-192.png'
          });
        }
      }
    } catch (error) {
      console.error('Error requesting calendar permission:', error);
    }
  };

  const addToDeviceCalendar = async (event: CalendarEvent) => {
    try {
      // Create calendar event data
      const startDate = new Date(event.startDate);
      const endDate = new Date(event.endDate);
      
      // Create ICS format for calendar
      const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Life Tracker//Calendar Event//EN
BEGIN:VEVENT
UID:${event.id}@lifetracker.app
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTEND:${endDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
BEGIN:VALARM
ACTION:DISPLAY
DESCRIPTION:${event.title}
TRIGGER:-PT${event.reminderMinutes}M
END:VALARM
END:VEVENT
END:VCALENDAR`;

      // Create and download ICS file
      const blob = new Blob([icsContent], { type: 'text/calendar' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${event.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.ics`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      alert('Calendar event file downloaded! Import it to your device calendar.');
    } catch (error) {
      console.error('Error creating calendar event:', error);
      alert('Failed to create calendar event file');
    }
  };

  const scheduleNotification = (event: CalendarEvent) => {
    if (calendarPermission !== 'granted' || !event.reminder) return;

    const eventTime = new Date(event.startDate).getTime();
    const reminderTime = eventTime - (event.reminderMinutes * 60 * 1000);
    const now = Date.now();

    if (reminderTime > now) {
      const timeUntilReminder = reminderTime - now;
      
      setTimeout(() => {
        new Notification(event.title, {
          body: `${event.description}\n${event.location ? `Location: ${event.location}` : ''}`,
          icon: './app-icon-192.png',
          badge: './app-icon-192.png',
          icon: './app-icon-192.png',
          badge: './app-icon-192.png'
        });
      }, timeUntilReminder);
    }
  };

  const addEvent = () => {
    if (newEvent.title.trim()) {
      if (newEvent.title.length > 200) {
        alert('Event title should be 200 characters or less');
        return;
      }
      
      if (newEvent.description.length > 1000) {
        alert('Event description should be 1,000 characters or less');
        return;
      }
      
      if (newEvent.location.length > 200) {
        alert('Event location should be 200 characters or less');
        return;
      }

      // Validate dates
      const startDate = new Date(newEvent.startDate + (newEvent.startDate.includes('T') ? '' : 'T00:00'));
      const endDate = new Date(newEvent.endDate + (newEvent.endDate.includes('T') ? '' : 'T00:00'));
      
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        alert('Please enter valid start and end dates');
        return;
      }
      
      if (endDate <= startDate) {
        alert('End date must be after start date');
        return;
      }

      const event: CalendarEvent = {
        id: Date.now().toString(),
        title: newEvent.title,
        description: newEvent.description,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        location: newEvent.location,
        allDay: newEvent.allDay,
        reminder: newEvent.reminder,
        reminderMinutes: newEvent.reminderMinutes,
        category: newEvent.category,
        createdAt: new Date().toISOString()
      };

      setEvents([event, ...events]);
      
      // Schedule notification
      scheduleNotification(event);
      
      // Offer to add to device calendar
      if (window.confirm('Event created! Would you like to add it to your device calendar?')) {
        addToDeviceCalendar(event);
      }

      resetForm();
    }
  };

  const updateEvent = () => {
    if (!editingEvent || !newEvent.title.trim()) return;

    // Validate dates
    const startDate = new Date(newEvent.startDate + (newEvent.startDate.includes('T') ? '' : 'T00:00'));
    const endDate = new Date(newEvent.endDate + (newEvent.endDate.includes('T') ? '' : 'T00:00'));
    
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      alert('Please enter valid start and end dates');
      return;
    }
    
    if (endDate <= startDate) {
      alert('End date must be after start date');
      return;
    }

    const updatedEvent: CalendarEvent = {
      ...editingEvent,
      title: newEvent.title,
      description: newEvent.description,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      location: newEvent.location,
      allDay: newEvent.allDay,
      reminder: newEvent.reminder,
      reminderMinutes: newEvent.reminderMinutes,
      category: newEvent.category
    };

    setEvents(events.map(event => 
      event.id === editingEvent.id ? updatedEvent : event
    ));

    // Schedule new notification
    scheduleNotification(updatedEvent);

    resetForm();
  };

  const deleteEvent = (eventId: string) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(event => event.id !== eventId));
    }
  };

  const editEvent = (event: CalendarEvent) => {
    setEditingEvent(event);
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);
    
    setNewEvent({
      title: event.title,
      description: event.description,
      startDate: startDate.toISOString().slice(0, 16),
      endDate: endDate.toISOString().slice(0, 16),
      location: event.location,
      allDay: event.allDay,
      reminder: event.reminder,
      reminderMinutes: event.reminderMinutes,
      category: event.category
    });
    setShowAddForm(true);
  };

  const resetForm = () => {
    setNewEvent({
      title: '',
      description: '',
      startDate: new Date().toISOString().slice(0, 16),
      endDate: new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16),
      location: '',
      allDay: false,
      reminder: true,
      reminderMinutes: 15,
      category: 'Personal'
    });
    setEditingEvent(null);
    setShowAddForm(false);
  };

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  const sortedEvents = [...filteredEvents].sort((a, b) => 
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  const upcomingEvents = sortedEvents.filter(event => 
    new Date(event.startDate) > new Date()
  ).slice(0, 5);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Event</span>
        </button>
      </div>

      {/* Calendar Permission Notice */}
      {calendarPermission !== 'granted' && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Bell className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-yellow-800">Enable Notifications</h3>
              <p className="text-sm text-yellow-700 mt-1">
                Allow notifications to receive event reminders on your device.
              </p>
              <button
                onClick={requestCalendarPermission}
                className="mt-2 bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700 transition-colors"
              >
                Enable Notifications
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Event Form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">
            {editingEvent ? 'Edit Event' : 'Add New Event'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Event title"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={newEvent.category}
              onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <textarea
              placeholder="Event description"
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date & Time</label>
              <input
                type="datetime-local"
                value={newEvent.startDate}
                onChange={(e) => setNewEvent({ ...newEvent, startDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date & Time</label>
              <input
                type="datetime-local"
                value={newEvent.endDate}
                onChange={(e) => setNewEvent({ ...newEvent, endDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="mb-4">
            <input
              type="text"
              placeholder="Location (optional)"
              value={newEvent.location}
              onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={newEvent.allDay}
                onChange={(e) => setNewEvent({ ...newEvent, allDay: e.target.checked })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">All day event</span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={newEvent.reminder}
                onChange={(e) => setNewEvent({ ...newEvent, reminder: e.target.checked })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">Set reminder</span>
            </label>
          </div>

          {newEvent.reminder && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Reminder</label>
              <select
                value={newEvent.reminderMinutes}
                onChange={(e) => setNewEvent({ ...newEvent, reminderMinutes: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {reminderOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          )}

          <div className="flex space-x-3">
            <button
              onClick={editingEvent ? updateEvent : addEvent}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              {editingEvent ? 'Update Event' : 'Add Event'}
            </button>
            <button
              onClick={resetForm}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Upcoming Events Preview */}
      {upcomingEvents.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Upcoming Events</h3>
          <div className="space-y-3">
            {upcomingEvents.map(event => (
              <div key={event.id} className="bg-white rounded p-3 border border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{event.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(event.startDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(event.startDate).toLocaleTimeString()}</span>
                      </div>
                      {event.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{event.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <span className={`text-xs text-white px-2 py-1 rounded-full ${categoryColors[event.category]}`}>
                    {event.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Filter by category:</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
        >
          <option value="all">All Events</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {sortedEvents.map(event => (
          <div key={event.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{event.title}</h3>
                  <span className={`text-xs text-white px-2 py-1 rounded-full ${categoryColors[event.category]}`}>
                    {event.category}
                  </span>
                  {event.reminder && (
                    <Bell className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                
                {event.description && (
                  <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                )}
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  
                  {!event.allDay && (
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>
                        {new Date(event.startDate).toLocaleTimeString()} - {new Date(event.endDate).toLocaleTimeString()}
                      </span>
                    </div>
                  )}
                  
                  {event.location && (
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => editEvent(event)}
                  className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors"
                  title="Edit event"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => addToDeviceCalendar(event)}
                  className="p-2 rounded-lg text-green-500 hover:bg-green-50 transition-colors"
                  title="Add to device calendar"
                >
                  <Calendar className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => deleteEvent(event.id)}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                  title="Delete event"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedEvents.length === 0 && events.length > 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No {selectedCategory === 'all' ? '' : selectedCategory.toLowerCase()} events
          </h3>
          <p className="text-gray-500 mb-4">
            {selectedCategory === 'all' 
              ? 'No events found.' 
              : `No ${selectedCategory.toLowerCase()} events scheduled.`
            }
          </p>
        </div>
      )}

      {events.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No events yet</h3>
          <p className="text-gray-500 mb-4">
            Create your first calendar event to start organizing your schedule.
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add Your First Event
          </button>
        </div>
      )}
    </div>
  );
};

export default CalendarTab;