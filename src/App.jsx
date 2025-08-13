import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import LeaderboardPage from './components/LeaderboardPage';
import LeaderboardTable from './components/LeaderboardTable';
import LeaderboardAnalytics from './components/LeaderboardAnalytics';
import TechGuide from './components/TechGuide';
import ResourcesPage from './components/ResourcesPage';
import WebDevelopmentRoadmap from './components/webdev/WebDevelopmentRoadmap';
import CompetitiveProgrammingRoadmap from './components/competitive/CompetitiveProgrammingRoadmap';
import MachineLearningRoadmap from './components/ml/MachineLearningRoadmap';
import Web3Roadmap from './components/web3/Web3Roadmap';
import InformationSecurityRoadmap from './components/infosec/InformationSecurityRoadmap';
import AIMLRoadmap from './components/AIMLRoadmap';
import ContactUs from './components/ContactUs';
import Register from './components/Register';
import Login from './components/Login';
import Profile from './components/Profile';
import OTPVerification from './components/OTPVerification';
import AdminLayout from './admin/components/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import UserManagement from './admin/pages/UserManagement';
import ProtectedRoute from './admin/components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/leaderboard-table" element={<LeaderboardTable />} />
          <Route path="/leaderboard-analytics" element={<LeaderboardAnalytics />} />
          <Route path="/tech-guide" element={<TechGuide />} />
          <Route path="/resources" element={<ResourcesPage />} />
          {/* Resource Detail Routes */}
          <Route path="/resources/web-development" element={<WebDevelopmentRoadmap />} />
          <Route path="/resources/competitive-programming" element={<CompetitiveProgrammingRoadmap />} />
          <Route path="/resources/machine-learning" element={<MachineLearningRoadmap />} />
          <Route path="/resources/ai-ml" element={<AIMLRoadmap />} />
          <Route path="/resources/web3" element={<Web3Roadmap />} />
          <Route path="/resources/information-security" element={<InformationSecurityRoadmap />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<OTPVerification />} />
          
          {/* Protected User Routes */}
          <Route path="/profile" element={<Profile />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
