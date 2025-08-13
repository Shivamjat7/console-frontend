# 🏆 Multi-Platform Coding Leaderboard

A comprehensive leaderboard system that automatically fetches and ranks users from multiple competitive programming platforms including Codeforces, LeetCode, AtCoder, CodeChef, and HackerRank.

## ✨ Features

### 🎯 Core Features
- **Multi-Platform Integration**: Support for 5+ coding platforms
- **Unified Scoring System**: Intelligent algorithm to calculate combined scores
- **Automatic Data Fetching**: Real-time updates from platform APIs
- **Smart Leaderboard**: Sortable by total score or platform-specific metrics
- **User Management**: Easy add/edit/delete user profiles
- **Platform Statistics**: Comprehensive analytics and insights

### 🚀 Supported Platforms
- **Codeforces** - Rating, rank, max rating, contests participated
- **LeetCode** - Global ranking, problems solved (easy/medium/hard), acceptance rate
- **AtCoder** - Rating, rank, highest rating, contest history
- **GeeksforGeeks** - Score, rank, problems solved, solving streak, languages used

### 📊 Scoring Algorithm
The system uses a weighted scoring algorithm that considers:
- Platform-specific ratings and rankings
- Problem-solving achievements
- Contest participation
- Difficulty-based bonuses (extra points for hard problems)

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for modern, responsive UI
- **Modern JavaScript** (ES6+) with hooks

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **Axios** for external API calls
- **RESTful API** architecture

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone <your-repo-url>
cd tech-leaderboard

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `backend` directory:

```env
MONGO_URI=mongodb://localhost:27017/coding-leaderboard
# or use MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/coding-leaderboard
```

### 3. Start the Application

```bash
# Start backend server (from backend directory)
npm start
# Server runs on http://localhost:5000

# Start frontend (from root directory)
npm run dev
# Frontend runs on http://localhost:5173
```

## 🎮 Usage Guide

### Adding Users
1. Click "Add Multi-Platform User" button
2. Enter user's name and email
3. Provide handles for any platforms they use
4. System automatically fetches and calculates scores

### Viewing Leaderboard
- **Unified View**: See all users ranked by total score
- **Platform Filter**: Focus on specific platforms
- **Sorting Options**: Sort by total score or platform-specific metrics
- **Real-time Stats**: View platform distribution and averages

### Refreshing Data
- Click "Refresh All" to update all user data
- Individual updates happen automatically when adding/editing users

## 🔧 API Endpoints

### Unified Leaderboard API
```
GET    /api/leaderboard              # Get leaderboard with filters
GET    /api/leaderboard/stats         # Get platform statistics
GET    /api/leaderboard/user/:id      # Get single user details
POST   /api/leaderboard/user          # Add new user
PUT    /api/leaderboard/user/:id      # Update user
DELETE /api/leaderboard/user/:id      # Delete user
POST   /api/leaderboard/refresh       # Refresh all user data
```

### Legacy Platform-Specific APIs
```
GET  /api/cf                         # Codeforces leaderboard
POST /api/cf                         # Add Codeforces user
GET  /api/lc                         # LeetCode leaderboard
POST /api/lc                         # Add LeetCode user
```

## 🏗️ Architecture

### Database Schema
```javascript
User {
  name: String,
  email: String,
  platforms: {
    codeforces: { handle, rating, rank, maxRating, ... },
    leetcode: { handle, ranking, totalSolved, easySolved, ... },
    atcoder: { handle, rating, rank, highestRating, ... },
    codechef: { handle, rating, stars, globalRank, ... },
    hackerrank: { handle, level, badges, problemsSolved, ... }
  },
  totalScore: Number,
  lastGlobalUpdate: Date
}
```

### Component Structure
```
src/
├── components/
│   ├── UnifiedLeaderboard.jsx      # Main leaderboard component
│   ├── AddMultiUserForm.jsx        # Multi-platform user form
│   ├── LeaderboardTable.jsx        # Legacy single-platform table
│   ├── AddUserForm.jsx             # Legacy single-platform form
│   └── Header.jsx                  # App header
├── App.jsx                         # Main application
└── main.jsx                        # Entry point
```

### Backend Structure
```
backend/
├── controller/
│   ├── leaderboardController.js    # Unified leaderboard logic
│   ├── cfController.js             # Codeforces-specific logic
│   └── lcController.js             # LeetCode-specific logic
├── models/
│   ├── User.js                     # Unified user model
│   ├── cfUser.js                   # Legacy Codeforces model
│   └── lcUser.js                   # Legacy LeetCode model
├── routes/
│   ├── leaderboardRoutes.js        # Unified API routes
│   ├── cfRoutes.js                 # Codeforces routes
│   └── lcRoutes.js                 # LeetCode routes
├── services/
│   └── platformService.js          # External API integration
└── server.js                       # Express server setup
```

## 🔮 Future Enhancements

### Planned Features
- [ ] **Contest Tracking**: Track upcoming contests across platforms
- [ ] **Historical Data**: Store and visualize rating progression
- [ ] **Team Management**: Support for teams and organizations
- [ ] **Advanced Analytics**: Detailed performance insights
- [ ] **Mobile App**: React Native mobile application
- [ ] **Real-time Updates**: WebSocket-based live updates
- [ ] **Export Features**: PDF/Excel reports generation
- [ ] **Social Features**: User profiles and achievements

### Platform Integrations
- [ ] **TopCoder** integration
- [ ] **SPOJ** integration
- [ ] **UVa Online Judge** integration
- [ ] **Kattis** integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Ensure MongoDB is running locally or check your Atlas connection string
- Verify the MONGO_URI in your .env file

**API Rate Limits**
- Some platforms have rate limits; the system handles this gracefully
- Consider implementing caching for production use

**Missing Platform Data**
- Some platforms require authentication (CodeChef, HackerRank)
- Current implementation provides structure for future integration

### Support
For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include error logs and environment details

---

**Made with ❤️ for the competitive programming community**
