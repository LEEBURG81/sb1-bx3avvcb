# Life Management App

A comprehensive, mobile-optimized React application for managing your daily life with habit tracking, expense management, journaling, goals, affirmations, scripture storage, reminders, and calendar functionality.

## 🌟 Features

### 📊 **Daily Briefing**
- Overview dashboard with current cash balance
- Pending reminders with priority indicators
- Habit completion progress tracking
- Quick action buttons for common tasks

### 🎯 **Habits Tracker**
- Create and track daily habits with categories
- Visual streak counting and progress indicators
- Task management within habits
- Weekly progress visualization
- Mobile-optimized completion interface

### 💰 **Cashflow Management**
- Income and expense tracking with categories
- Monthly summaries and analytics
- Visual spending breakdowns
- Data export (JSON/CSV)
- Quick expense entry

### 📝 **Journal (Captain's Log)**
- Daily entries with timestamps
- Mood tracking (1-10 scale with emojis)
- Tag system for organization
- Habit reflection integration
- Search and filtering capabilities

### 🎯 **Goals & Vision**
- Short and long-term goal setting (3 months to lifetime)
- Progress tracking with visual indicators
- "Why" motivation documentation
- Habit linking for goal support
- Timeframe categorization

### ✨ **I AM Affirmations**
- Personal affirmation creation and storage
- Category organization (Confidence, Success, Health, etc.)
- Audio recording capability (planned)
- Habit integration support

### 📖 **Scripture**
- Verse storage with references
- Personal notes and reflections
- Category system (Faith, Hope, Love, etc.)
- Favorites marking
- Search functionality

### ⏰ **Reminders**
- Task reminders with priority levels
- Push notification support
- Mobile-optimized scheduling
- Calendar integration (.ics export)
- Completion tracking

### 📅 **Calendar**
- Event creation and management
- All-day and timed events
- Location and description support
- Reminder notifications
- Calendar export functionality

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone or extract the project**
   ```bash
   cd life-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📱 Mobile Optimization

### **Safe Area Support**
- Full support for devices with notches/dynamic islands
- Proper safe area inset handling
- Status bar and navigation bar awareness

### **PWA Features**
- Install to home screen capability
- Offline functionality with service worker
- App shortcuts for quick actions
- Native app-like experience

### **Touch Optimizations**
- Touch-friendly interface elements
- Optimized button sizes and spacing
- Smooth animations and transitions
- Gesture-friendly navigation

## 🔧 Technical Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Storage**: localStorage (client-side)
- **PWA**: Service Worker + Web App Manifest

## 📂 Project Structure

```
src/
├── components/           # React components
│   ├── Navigation.tsx   # Main navigation
│   ├── Settings.tsx     # Settings modal
│   ├── ErrorBoundary.tsx # Error handling
│   ├── DailyBriefingTab.tsx
│   ├── HabitsTab.tsx
│   ├── SpendingTab.tsx
│   ├── JournalTab.tsx
│   ├── GoalsTab.tsx
│   ├── MantrasTab.tsx
│   ├── ScriptureTab.tsx
│   ├── RemindersTab.tsx
│   └── CalendarTab.tsx
├── types/               # TypeScript definitions
│   └── index.ts
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🔔 Push Notifications

### **Setup**
1. Enable notifications in Settings
2. Allow browser permission when prompted
3. Notifications work on HTTPS or localhost

### **Mobile Support**
- Android: Full notification support
- iOS: Safari 16.4+ support
- Enhanced mobile notification handling

## 💾 Data Management

### **Local Storage**
- All data stored locally in browser
- No server required
- Privacy-focused approach
- Automatic data validation and recovery

### **Data Export**
- JSON export with full data structure
- CSV export for spreadsheet compatibility
- Backup and restore functionality

## 🎨 Customization

### **Themes**
- Light and dark mode support
- System preference detection
- Persistent theme selection

### **Categories**
- Customizable habit categories
- Expense categories
- Scripture and affirmation categories
- Color-coded organization

## 🚀 Deployment

### **Static Hosting (Recommended)**

#### **Netlify**
1. Run: `npm run build`
2. Upload `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

#### **Vercel**
1. Install CLI: `npm install -g vercel`
2. Deploy: `npm run build && vercel --prod`

#### **GitHub Pages**
1. Run: `npm run build`
2. Upload `dist/` contents to `gh-pages` branch

### **Requirements**
- Static file hosting only
- HTTPS required for notifications and PWA features
- No backend server needed

## 🔒 Privacy & Security

- **Client-side only**: No data transmission to servers
- **Local storage**: Data stays on your device
- **No tracking**: No analytics or user tracking
- **Open source**: Full code transparency

## 🛠️ Development

### **Available Scripts**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - TypeScript type checking

### **Adding Features**
1. Create component in `src/components/`
2. Add types to `src/types/index.ts`
3. Update navigation in `Navigation.tsx`
4. Add tab handling in `App.tsx`

## 📊 Performance

### **Optimizations**
- Code splitting and lazy loading
- Memoized components and calculations
- Optimized bundle size
- Efficient localStorage usage
- Service worker caching

### **Mobile Performance**
- Touch-optimized interactions
- Reduced motion support
- Optimized animations
- Efficient rendering

## 🐛 Troubleshooting

### **Common Issues**

#### **Notifications not working**
- Ensure HTTPS or localhost
- Check browser permissions
- Enable in Settings tab

#### **Data not saving**
- Check browser storage limits
- Clear corrupted data in Settings
- Ensure localStorage is enabled

#### **App not loading**
- Clear browser cache
- Check console for errors
- Try incognito/private mode

### **Error Recovery**
- Built-in error boundary
- Automatic data validation
- Corrupted data recovery
- Error reporting system

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Submit pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues or questions:
1. Check troubleshooting section
2. Review error messages in browser console
3. Use built-in error reporting
4. Clear data and restart if needed

## 🔮 Roadmap

### **Planned Features**
- Cloud synchronization
- Advanced analytics
- Voice recording for journal
- Photo attachments
- Team/family sharing
- Advanced recurring events
- Habit streak rewards
- Goal milestone celebrations

### **Technical Improvements**
- Enhanced offline support
- Advanced PWA features
- Performance optimizations
- Accessibility improvements
- Internationalization

---

**Built with ❤️ for better life management**