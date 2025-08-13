import React, { useState, useEffect } from 'react';
import { Medal, Star, Flame, BarChart3, Rocket, Users } from 'lucide-react';
import UserProfileModal from './UserProfileModal';
import { useNavigate } from 'react-router-dom';

const UnifiedLeaderboard = ({ platform = 'all' }) => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const platforms = [
    { key: 'codeforces', name: 'Codeforces', color: 'text-[#FF3C5F]', bgColor: 'bg-[#FF3C5F]/20', borderColor: 'border-[#FF3C5F]' },
    { key: 'leetcode', name: 'LeetCode', color: 'text-[#FF7A30]', bgColor: 'bg-[#FF7A30]/20', borderColor: 'border-[#FF7A30]' }
  ];

  useEffect(() => {
    fetchData();
  }, [platform]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const url = platform === 'all' 
        ? 'http://localhost:5000/api/leaderboard?platform=all&sortBy=totalScore&limit=100'
        : `http://localhost:5000/api/leaderboard?platform=${platform}&sortBy=${platform}&limit=100`;
      
      console.log('Fetching from:', url);
      
      const response = await fetch(url);
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Received data:', data);
        setUsers(Array.isArray(data) ? data : []);
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('API Error:', errorData);
        setError(`Failed to fetch leaderboard data: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Network Error:', error);
      setError('Network error: Unable to connect to the server. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewProfile = (user) => {
    setSelectedUser(user);
    setShowProfileModal(true);
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <Medal className="w-5 h-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-orange-400" />;
    if (rank <= 10) return <Star className="w-5 h-5 text-yellow-400" />;
    if (rank <= 50) return <Flame className="w-5 h-5 text-orange-500" />;
    return <BarChart3 className="w-5 h-5 text-gray-400" />;
  };

  const getScoreColor = (score) => {
    if (score >= 5000) return 'text-[#FFC22D]';
    if (score >= 3000) return 'text-[#FF7A30]';
    if (score >= 1000) return 'text-[#FF3C5F]';
    if (score >= 500) return 'text-green-400';
    return 'text-gray-300';
  };

  const getPlatformBadge = (platformKey, platformData) => {
    const platformInfo = platforms.find(p => p.key === platformKey);
    if (!platformInfo) return null;

    const getRatingDisplay = () => {
      if (!platformData || Object.keys(platformData).length === 0) {
        return "No data";
      }
      if (platformData.rating) return `Rating: ${platformData.rating}`;
      if (platformData.ranking) return `Rank: ${platformData.ranking.toLocaleString()}`;
      if (platformData.totalSolved) return `Solved: ${platformData.totalSolved}`;
      if (platformData.score) return `Score: ${platformData.score}`;
      if (platformData.problemsSolved) return `Solved: ${platformData.problemsSolved}`;
      return 'N/A';
    };

    const hasData = platformData && Object.keys(platformData).length > 0 && 
                   (platformData.ranking || platformData.totalSolved || platformData.score || platformData.problemsSolved || platformData.rating);
    
    const badgeClass = hasData 
      ? `${platformInfo.bgColor} ${platformInfo.borderColor} border`
      : 'bg-gray-700/50 border-gray-600 border';

    return (
      <div key={platformKey} className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium mr-3 mb-2 ${badgeClass} backdrop-blur-sm`}>
        <span className={`mr-2 ${platformInfo.color} font-bold`}>{platformInfo.name}:</span>
        <span className="text-white font-semibold">{getRatingDisplay()}</span>
      </div>
    );
  };

  const getPlatformScore = (user, platformKey) => {
    const platformData = user.platforms?.[platformKey];
    if (!platformData || Object.keys(platformData).length === 0) return 0;
    
    if (platformKey === 'codeforces' && platformData.rating) {
      return Math.floor(platformData.rating / 10);
    }
    if (platformKey === 'leetcode' && platformData.totalSolved) {
      return platformData.totalSolved * 10;
    }

    return 0;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#FF3C5F] mx-auto mb-4"></div>
          <p className="text-gray-300 text-lg font-semibold">Loading leaderboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="text-red-400 text-2xl mb-4">❌ {error}</div>
        <button 
          onClick={fetchData}
          className="px-8 py-4 bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] text-white rounded-xl hover:from-[#FF3C5F]/80 hover:to-[#FFC22D]/80 transition-all transform hover:scale-105 font-semibold"
        >
          🔄 Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-[#FF3C5F]/20 to-[#FF7A30]/20 backdrop-blur-sm rounded-xl p-6 border border-[#FF3C5F]/30">
          <div className="text-[#FF3C5F] text-2xl font-bold">{users.length}</div>
          <div className="text-gray-300 font-semibold">Total Participants</div>
        </div>
        <div className="bg-gradient-to-r from-[#FF7A30]/20 to-[#FFC22D]/20 backdrop-blur-sm rounded-xl p-6 border border-[#FF7A30]/30">
          <div className="text-[#FF7A30] text-2xl font-bold">
            {users.filter(u => u.platforms?.codeforces && Object.keys(u.platforms.codeforces).length > 0).length}
          </div>
          <div className="text-gray-300 font-semibold">Codeforces Users</div>
        </div>
        <div className="bg-gradient-to-r from-[#FFC22D]/20 to-[#FF3C5F]/20 backdrop-blur-sm rounded-xl p-6 border border-[#FFC22D]/30">
          <div className="text-[#FFC22D] text-2xl font-bold">
            {users.filter(u => u.platforms?.leetcode && Object.keys(u.platforms.leetcode).length > 0).length}
          </div>
          <div className="text-gray-300 font-semibold">LeetCode Users</div>
        </div>

      </div>

      {/* Leaderboard Cards */}
      <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 shadow-2xl">
        {users.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 text-2xl mb-6 flex items-center justify-center">
              <BarChart3 className="w-8 h-8 mr-2" />
              No users found
            </div>
            <p className="text-gray-500 mb-6">No verified users with platform data found.</p>
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-3 bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] text-white rounded-xl hover:from-[#FF3C5F]/80 hover:to-[#FFC22D]/80 transition-all transform hover:scale-105 font-semibold flex items-center mx-auto"
            >
              <Rocket className="w-4 h-4 mr-2" />
              Create Account
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {users.map((user, index) => (
              <div
                key={user._id || index}
                className="relative group rounded-2xl border border-gray-700/60 bg-gradient-to-b from-gray-900/70 to-gray-900/40 p-4 shadow-xl hover:shadow-[#FF3C5F]/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* Rank badge */}
                <div className="absolute -top-3 -left-3 bg-black/80 border border-gray-700 rounded-xl px-3 py-1 text-sm font-bold flex items-center shadow-md">
                  <span className="mr-2">{getRankIcon(index + 1)}</span>
                  <span className="text-white">#{index + 1}</span>
                </div>

                {/* User header */}
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] flex items-center justify-center text-white font-bold mr-3">
                    {(user.name || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-semibold truncate text-sm">{user.name || 'Unknown User'}</div>
                    <div className="text-gray-400 text-xs truncate">{user.email || 'No email'}</div>
                  </div>
                </div>

                {/* Platform badges */}
                <div className="mb-3">
                  {platform === 'all'
                    ? platforms.map(p => getPlatformBadge(p.key, user.platforms?.[p.key]))
                    : getPlatformBadge(platform, user.platforms?.[platform])}
                </div>

                {/* Score + action */}
                <div className="flex items-end justify-between mt-2">
                  <div className="text-xs text-gray-400">{platform === 'all' ? 'Total Score' : (platform === 'codeforces' ? 'CF Score' : 'LC Score')}</div>
                  <div className={`text-xl font-extrabold ${getScoreColor(platform === 'all' ? (user.totalScore || 0) : getPlatformScore(user, platform))}`}>
                    {platform === 'all' 
                      ? (user.totalScore || 0).toLocaleString()
                      : getPlatformScore(user, platform).toLocaleString()}
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    onClick={() => handleViewProfile(user)}
                    className="w-full text-xs px-3 py-2 rounded-lg bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] text-white font-semibold hover:from-[#FF3C5F]/85 hover:to-[#FFC22D]/85 transition-all duration-200 shadow-md"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Profile Modal */}
      {showProfileModal && selectedUser && (
        <UserProfileModal
          user={selectedUser}
          onClose={() => {
            setShowProfileModal(false);
            setSelectedUser(null);
          }}
        />
      )}
    </div>
  );
};

export default UnifiedLeaderboard;
