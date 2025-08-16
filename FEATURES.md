# Feature Documentation

## Core Features

### 📊 Daily Briefing
**Purpose**: Central dashboard for daily overview and quick actions

**Features**:
- Current cash balance with income/expense breakdown
- Pending reminders list with priority indicators
- Habit completion progress for today
- Quick action buttons for common tasks

**Usage**:
- Default landing page
- Quick expense entry
- Reminder completion
- Navigation to other sections

### 🎯 Habits Tracker
**Purpose**: Build and maintain daily habits with progress tracking

**Features**:
- Habit creation with categories and colors
- Daily completion tracking
- Streak counting with visual indicators
- Task management within habits
- Weekly progress visualization
- Habit-linked reminders

**Data Tracked**:
- Completion dates
- Current streak
- Total completions
- Associated tasks
- Category organization

### 💰 Cashflow Management
**Purpose**: Track income and expenses for financial awareness

**Features**:
- Quick expense entry widget
- Income tracking
- Category-based organization
- Monthly summaries and analytics
- Recent transaction history
- Data export (JSON/CSV)

**Categories**:
- Food, Transportation, Entertainment
- Shopping, Bills, Healthcare, Other

### 📝 Journal (Captain's Log)
**Purpose**: Personal reflection and daily documentation

**Features**:
- Daily entries with timestamps
- Mood tracking (1-10 scale with emojis)
- Tag system for organization
- Habit reflection integration
- Rich text support
- Entry search and filtering

**Mood Scale**:
1-2: Terrible/Bad, 3-4: Poor/Okay, 5-6: Good/Great
7-8: Amazing/Fantastic, 9-10: Euphoric/Stellar

### 🎯 Goals & Vision
**Purpose**: Set and track meaningful long-term objectives

**Features**:
- Goal creation with timeframes
- Progress tracking (0-100%)
- "Why" motivation documentation
- Habit linking for goal support
- Timeframe filtering (3 months, 1 year, 5 years, life)
- Goal completion tracking

**Timeframes**:
- 3 Month: Short-term objectives
- 1 Year: Annual goals
- 5 Year: Long-term vision
- Life: Lifetime achievements

### ✨ I AM Affirmations
**Purpose**: Personal development through positive affirmations

**Features**:
- Affirmation creation and storage
- Category organization
- Audio recording capability
- Habit integration
- Affirmation starters and templates

**Categories**:
- Confidence, Success, Health, Relationships
- Gratitude, Peace, Abundance

### 📖 Scripture
**Purpose**: Spiritual growth through scripture study and reflection

**Features**:
- Verse storage with references
- Personal notes and reflections
- Category organization
- Favorites system
- Search and filtering

**Categories**:
- Faith, Hope, Love, Peace, Strength
- Wisdom, Comfort, Guidance, Gratitude
- Forgiveness, Joy, Protection

### ⏰ Reminders
**Purpose**: Task management with notification support

**Features**:
- Reminder creation with scheduling
- Priority levels (High, Medium, Low)
- Push notification support
- Calendar integration (.ics export)
- Mobile-optimized interface
- Completion tracking

**Priority System**:
- 🔴 High: Urgent tasks
- 🟡 Medium: Important tasks
- 🟢 Low: Optional tasks

### 📅 Calendar
**Purpose**: Event management and scheduling

**Features**:
- Event creation and editing
- All-day and timed events
- Location and description support
- Reminder notifications
- Calendar export (.ics files)
- Category organization
- Recurring event support

## Technical Features

### 🔧 Settings
- Dark/Light theme toggle
- Notification permission management
- Data export functionality
- Theme persistence

### 📱 Mobile Optimization
- Responsive design for all screen sizes
- Touch-friendly interface
- Mobile-specific navigation
- Optimized notification handling
- Compact layouts on small screens

### 💾 Data Management
- localStorage persistence
- Automatic data saving
- Data validation and error handling
- Export capabilities
- Data structure versioning

### 🔔 Notifications
- Browser push notifications
- Mobile-optimized delivery
- Permission management
- Notification scheduling
- Cross-platform compatibility

## Usage Patterns

### Daily Workflow
1. Check Daily Briefing for overview
2. Complete pending reminders
3. Mark habits as complete
4. Add expenses as they occur
5. Write journal entry (evening)

### Weekly Review
1. Review habit progress and streaks
2. Check goal progress
3. Review spending patterns
4. Plan upcoming week in calendar
5. Update affirmations and scripture

### Monthly Planning
1. Set new goals or update existing
2. Review financial summary
3. Analyze habit completion rates
4. Plan major events in calendar
5. Export data for backup

## Data Privacy

- All data stored locally in browser
- No external servers or APIs
- Data never leaves your device
- Export functionality for backup
- Complete user control over data