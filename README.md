# 💰 FinMan - Financial Literacy Platform for Students

A vibrant, gamified financial literacy platform designed exclusively for NGO-supported students. FinMan teaches saving, budgeting, chore-based earnings, goal-setting, and basic investment concepts through an engaging and user-friendly interface.

## 🌟 Features

### Student Panel (`/student`)
- **Virtual Bank Simulation** - Deposit/withdraw points with interest simulation
- **Chore Management** - Complete tasks to earn points
- **Expense Tracker** - Track spending by category
- **Savings Goals** - Set and monitor financial goals with progress tracking
- **Badge System** - Earn achievements for financial milestones
- **Avatar Shop** - Customize avatars with earned points
- **Leaderboard** - See top performers and your ranking

### NGO Dashboard (`/ngo`)
- **KPI Overview** - Total students, points issued, active streaks
- **Student Management** - View all students with search and sort functionality
- **Progress Tracking** - Monitor individual student progress and goals
- **Leaderboard** - Top 5 students by points
- **Reward Management** - Manage redeemable items and stock
- **Redemption System** - Redeem rewards for students

## 🎨 Design Highlights

- **Kid-Friendly UI** - Vibrant colors, playful animations, and emoji-rich interface
- **Responsive Design** - Mobile-first approach, works on all devices
- **Interactive Elements** - Smooth transitions, hover effects, and micro-animations
- **Accessible** - Keyboard navigable, semantic HTML, ARIA labels
- **Clean & Modern** - Glassmorphism, gradients, and contemporary design patterns

## 🛠️ Tech Stack

- **React** - UI library (via Vite)
- **Tailwind CSS** - Utility-first styling with custom theme
- **React Router** - Client-side routing
- **LocalStorage** - Data persistence (no backend required)
- **Google Fonts** - Inter & Outfit for typography

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Navigate to project directory**
   ```bash
   cd finman
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`
   - Default route redirects to `/student`

## 🗂️ Project Structure

```
finman/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Modal.jsx
│   │   ├── Toast.jsx
│   │   └── ProgressBar.jsx
│   ├── context/             # Global state management
│   │   └── AppContext.jsx
│   ├── data/                # Mock data
│   │   └── mockData.js
│   ├── pages/               # Route pages
│   │   ├── NGODashboard.jsx
│   │   └── StudentPanel.jsx
│   ├── utils/               # Helper functions
│   │   └── helpers.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles & Tailwind
├── index.html               # HTML template
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── package.json             # Dependencies
```

## 📊 Mock Data

All data is stored in `src/data/mockData.js`:

- **4 Sample Students**: Aditi, Ravi, Neha, Arjun
- **6 Chores**: Daily and weekly tasks with point rewards
- **6 Shop Items**: Avatar accessories and physical rewards
- **6 Badges**: Achievement badges for milestones
- **5 Sample Transactions**: Income and expense history
- **5 Rewards**: NGO-managed redeemable items

## 🎮 How to Use

### As a Student

1. **Navigate to `/student`**
2. **Complete Chores** - Click on pending chores to mark them done and earn points
3. **Track Expenses** - Add expenses by category to monitor spending
4. **Set Goals** - Create savings goals with target amounts and dates
5. **Use Virtual Bank** - Deposit points to earn interest (simulation)
6. **Shop** - Purchase avatar items or redeem rewards
7. **Earn Badges** - Unlock achievements by completing milestones

### As an NGO Admin

1. **Navigate to `/ngo`**
2. **View KPIs** - Monitor total students, points issued, and streaks
3. **Search/Sort Students** - Find students by name or sort by various criteria
4. **Check Leaderboard** - See top-performing students
5. **Manage Rewards** - Redeem rewards for students who have earned enough points

## 🎨 Color Palette

The app uses a vibrant, kid-friendly color scheme:

- **Primary (Orange)**: `#f8ab37` - Main brand color
- **Secondary (Blue)**: `#3faece` - Accent color
- **Success (Green)**: `#42c681` - Achievements & progress
- **Warning (Yellow)**: `#ffc426` - Alerts & notifications
- **Purple**: `#9b3fff` - Premium features
- **Danger (Pink-Red)**: `#ff6f81` - Errors

## 🔧 Customization

### Modify Mock Data
Edit `src/data/mockData.js` to change:
- Student information
- Chore tasks and rewards
- Shop items and costs
- Badge criteria
- Reward inventory

### Adjust Colors
Update `tailwind.config.js` to customize the color palette and theme.

### Add Features
The app uses React Context for state management. Add new features by:
1. Updating `AppContext.jsx` with new state/actions
2. Creating new components in `src/components/`
3. Adding routes in `App.jsx`

## 💾 Data Persistence

All data is automatically saved to browser localStorage:
- Student progress and points
- Completed chores
- Purchased items
- Transactions
- Virtual bank balance
- Savings goals

**To reset data**: Clear browser localStorage or use browser DevTools.

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Future Enhancements

- Backend integration with API
- User authentication
- Real-time notifications
- Advanced analytics dashboard
- Multi-language support
- Parent/guardian portal
- Quiz system for financial literacy
- Multiplayer challenges

## 📝 License

This project is created for educational purposes.

## 👥 Credits

- **Design & Development**: Built with React, Tailwind CSS, and ❤️
- **Icons**: Emoji-based icons for kid-friendly appeal
- **Fonts**: Inter & Outfit from Google Fonts

## 🐛 Known Issues

- None currently. Report issues if found!

## 📞 Support

For questions or support, please refer to the project documentation.

---

**Made with 💰 for empowering students through financial literacy!**
