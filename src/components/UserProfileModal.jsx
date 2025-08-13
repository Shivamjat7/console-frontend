import React from 'react';
import { Zap, Target, User, BarChart3 } from 'lucide-react';

const UserProfileModal = ({ user, onClose }) => {
  const platforms = [
    { 
      key: 'codeforces', 
      name: 'Codeforces', 
      color: 'text-[#FF3C5F]', 
      bgColor: 'bg-[#FF3C5F]/20', 
      borderColor: 'border-[#FF3C5F]',
      icon: <Zap className="w-4 h-4" />
    },
    { 
      key: 'leetcode', 
      name: 'LeetCode', 
      color: 'text-[#FF7A30]', 
      bgColor: 'bg-[#FF7A30]/20', 
      borderColor: 'border-[#FF7A30]',
      icon: <Target className="w-4 h-4" />
    },

  ];

  const getPlatformData = (platformKey) => {
    return user.platforms?.[platformKey] || null;
  };

  const getCodeforcesRank = (rating) => {
    if (!rating) return 'Unrated';
    if (rating >= 3000) return 'Legendary Grandmaster';
    if (rating >= 2600) return 'International Grandmaster';
    if (rating >= 2400) return 'Grandmaster';
    if (rating >= 2300) return 'International Master';
    if (rating >= 2100) return 'Master';
    if (rating >= 1900) return 'Candidate Master';
    if (rating >= 1600) return 'Expert';
    if (rating >= 1400) return 'Specialist';
    if (rating >= 1200) return 'Pupil';
    return 'Newbie';
  };

  const getCodeforcesColor = (rating) => {
    if (!rating) return 'text-gray-400';
    if (rating >= 3000) return 'text-red-600';
    if (rating >= 2600) return 'text-red-500';
    if (rating >= 2400) return 'text-red-400';
    if (rating >= 2300) return 'text-orange-400';
    if (rating >= 2100) return 'text-orange-300';
    if (rating >= 1900) return 'text-purple-400';
    if (rating >= 1600) return 'text-blue-400';
    if (rating >= 1400) return 'text-cyan-400';
    if (rating >= 1200) return 'text-green-400';
    return 'text-gray-400';
  };

  const getLeetCodeRank = (ranking) => {
    if (!ranking) return 'Unranked';
    if (ranking <= 100) return 'Top 100';
    if (ranking <= 500) return 'Top 500';
    if (ranking <= 1000) return 'Top 1000';
    if (ranking <= 5000) return 'Top 5000';
    if (ranking <= 10000) return 'Top 10000';
    return 'Ranked';
  };

  const getLeetCodeColor = (ranking) => {
    if (!ranking) return 'text-gray-400';
    if (ranking <= 100) return 'text-red-400';
    if (ranking <= 500) return 'text-orange-400';
    if (ranking <= 1000) return 'text-yellow-400';
    if (ranking <= 5000) return 'text-blue-400';
    if (ranking <= 10000) return 'text-green-400';
    return 'text-gray-400';
  };



  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3">
      <div className="bg-black/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-700/50 w-full max-w-xl max-h-[85vh] overflow-y-auto transform transition-all">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 px-5 py-4 rounded-t-2xl border-b border-gray-700/50 sticky top-0">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  {user.name}
                </h2>
                <p className="text-gray-400 mt-0.5 text-xs">{user.email}</p>
              </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-red-400 text-2xl font-bold transition-colors duration-200 hover:scale-110"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 text-sm">
          {/* Overall Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-gradient-to-r from-[#FF3C5F]/15 to-[#FF7A30]/15 backdrop-blur-sm rounded-lg p-4 border border-[#FF3C5F]/25">
                <div className="text-[#FF3C5F] text-xl font-bold">{(user.totalScore || 0).toLocaleString()}</div>
                <div className="text-gray-300 font-semibold text-xs">Total Score</div>
              </div>
              <div className="bg-gradient-to-r from-[#FF7A30]/15 to-[#FFC22D]/15 backdrop-blur-sm rounded-lg p-4 border border-[#FF7A30]/25">
                <div className="text-[#FF7A30] text-xl font-bold">{user.bestPlatform || 'N/A'}</div>
                <div className="text-gray-300 font-semibold text-xs">Best Platform</div>
              </div>
              <div className="bg-gradient-to-r from-[#FFC22D]/15 to-[#FF3C5F]/15 backdrop-blur-sm rounded-lg p-4 border border-[#FFC22D]/25">
                <div className="text-[#FFC22D] text-xl font-bold">
                  {Object.keys(user.platforms || {}).filter(key => user.platforms[key]).length}
                </div>
                <div className="text-gray-300 font-semibold text-xs">Active Platforms</div>
              </div>
            </div>

          {/* Platform Details */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-gray-700 pb-2 flex items-center">
              <Trophy className="w-5 h-5 mr-2" />
              Platform Details
            </h3>
            
            {platforms.map((platform) => {
              const data = getPlatformData(platform.key);
              const hasData = data && (data.rating || data.ranking || data.totalSolved || data.score || data.problemsSolved);
              
              return (
                <div key={platform.key} className={`${platform.bgColor} backdrop-blur-sm rounded-xl p-4 border ${platform.borderColor} border-opacity-50`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{platform.icon}</span>
                      <h4 className={`text-base font-bold ${platform.color}`}>{platform.name}</h4>
                    </div>
                    <div className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      hasData ? 'bg-green-900/50 text-green-300 border border-green-600' : 'bg-gray-700/50 text-gray-400 border border-gray-600'
                    }`}>
                      {hasData ? 'Active' : 'Inactive'}
                    </div>
                  </div>

                  {hasData ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {platform.key === 'codeforces' && (
                        <>
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className={`text-xl font-bold ${getCodeforcesColor(data.rating)}`}>
                              {data.rating || 'Unrated'}
                            </div>
                            <div className="text-gray-400 text-xs">Rating</div>
                          </div>
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className="text-white text-lg font-bold">
                              {getCodeforcesRank(data.rating)}
                            </div>
                            <div className="text-gray-400 text-xs">Rank</div>
                          </div>
                          {data.handle && (
                            <div className="bg-black/30 rounded-lg p-3">
                              <div className="text-white text-base font-semibold">
                                @{data.handle}
                              </div>
                              <div className="text-gray-400 text-xs">Handle</div>
                            </div>
                          )}
                        </>
                      )}

                      {platform.key === 'leetcode' && (
                        <>
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className="text-white text-xl font-bold">
                              {data.totalSolved || 0}
                            </div>
                            <div className="text-gray-400 text-xs">Total Solved</div>
                          </div>
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className={`text-lg font-bold ${getLeetCodeColor(data.ranking)}`}>
                              {data.ranking ? `#${data.ranking.toLocaleString()}` : 'Unranked'}
                            </div>
                            <div className="text-gray-400 text-xs">Global Rank</div>
                          </div>
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className="text-white text-base font-semibold">
                              {getLeetCodeRank(data.ranking)}
                            </div>
                            <div className="text-gray-400 text-xs">Status</div>
                          </div>
                          {data.easySolved && (
                            <div className="bg-black/30 rounded-lg p-3">
                              <div className="text-green-400 text-lg font-bold">
                                {data.easySolved}
                              </div>
                              <div className="text-gray-400 text-xs">Easy Solved</div>
                            </div>
                          )}
                          {data.mediumSolved && (
                            <div className="bg-black/30 rounded-lg p-3">
                              <div className="text-yellow-400 text-lg font-bold">
                                {data.mediumSolved}
                              </div>
                              <div className="text-gray-400 text-xs">Medium Solved</div>
                            </div>
                          )}
                          {data.hardSolved && (
                            <div className="bg-black/30 rounded-lg p-3">
                              <div className="text-red-400 text-lg font-bold">
                                {data.hardSolved}
                              </div>
                              <div className="text-gray-400 text-xs">Hard Solved</div>
                            </div>
                          )}
                          {data.handle && (
                            <div className="bg-black/30 rounded-lg p-3">
                              <div className="text-white text-base font-semibold">
                                @{data.handle}
                              </div>
                              <div className="text-gray-400 text-xs">Username</div>
                            </div>
                          )}
                        </>
                      )}


                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-gray-500 text-lg mb-2 flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 mr-2" />
                        No data available
                      </div>
                      <div className="text-gray-600 text-sm">Profile not found or not connected</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Additional Info */}
          <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
            <h3 className="text-base font-bold text-white mb-3">📅 Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-gray-400">Last Updated:</span>
                <span className="text-white ml-2 text-xs">
                  {user.lastUpdated ? new Date(user.lastUpdated).toLocaleString() : 'Never'}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Global Update:</span>
                <span className="text-white ml-2 text-xs">
                  {user.lastGlobalUpdate ? new Date(user.lastGlobalUpdate).toLocaleString() : 'Never'}
                </span>
              </div>
              <div>
                <span className="text-gray-400">User ID:</span>
                <span className="text-white ml-2 font-mono text-[10px]">{user._id}</span>
              </div>
              <div>
                <span className="text-gray-400">Status:</span>
                <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  user.status === 'active' ? 'bg-green-900/50 text-green-300 border border-green-600' : 'bg-yellow-900/50 text-yellow-300 border border-yellow-600'
                }`}>
                  {user.status || 'pending'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 px-5 py-3 rounded-b-2xl border-t border-gray-700/50">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg text-sm transition-all duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal; 