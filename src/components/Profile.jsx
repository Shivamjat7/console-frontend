import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Zap } from 'lucide-react';
import SidebarNavbar from './SidebarNavbar';
import { apiFetch, API_ENDPOINTS } from '../utils/api';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [verificationModal, setVerificationModal] = useState({ show: false, platform: '', data: null });
  const [platformHandles, setPlatformHandles] = useState({
    leetcode: '',
    codeforces: ''
  });

  const platforms = [
    {
      name: 'LeetCode',
      key: 'leetcode',
      icon: <Target className="w-5 h-5" />,
      color: 'from-yellow-500 to-orange-500',
      placeholder: 'Enter your LeetCode username',
      profileUrl: 'https://leetcode.com/u/',
      verificationSteps: [
        'Go to https://leetcode.com/profile/',
        'Edit the "Summary" section and paste the verification code',
        'Save your profile',
        'Click the verify button below',
        'Note: After verification, you may change your summary back to normal'
      ]
    },

    {
      name: 'CodeForces',
      key: 'codeforces',
      icon: <Zap className="w-5 h-5" />,
      color: 'from-blue-600 to-indigo-600',
      placeholder: 'Enter your CodeForces username',
      profileUrl: 'https://codeforces.com/profile/',
      verificationSteps: [
        'Go to https://codeforces.com/settings/social',
        'Edit the "First Name" section and paste the verification code',
        'Save your profile',
        'Click the verify button below',
        'Note: After verification, you may change your first name back to normal'
      ]
    }
  ];

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const data = await apiFetch(API_ENDPOINTS.PROFILE, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      setUser(data.data);
      
      // Set platform handles from user data
      if (data.data.platformVerification) {
        setPlatformHandles({
          leetcode: data.data.platformVerification.leetcode?.handle || '',
          codeforces: data.data.platformVerification.codeforces?.handle || ''
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      if (error.message.includes('401')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      } else {
        setMessage({ type: 'error', text: 'Failed to load profile' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlatformSubmit = async (platform) => {
    const handle = platformHandles[platform];
    if (!handle) {
      setMessage({ type: 'error', text: 'Please enter a valid username' });
      return;
    }

    try {
      setMessage({ type: 'info', text: `Fetching ${platform} profile data...` });
      const token = localStorage.getItem('token');
      
      // Submit the handle and fetch platform data
      const data = await apiFetch(API_ENDPOINTS.SUBMIT_PLATFORM, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ platform, handle })
      });

      setVerificationModal({
        show: true,
        platform,
        data: data.data
      });
      setMessage({ type: 'success', text: `${platform} profile data fetched successfully! Verification code generated.` });
    } catch (error) {
      console.error('Error submitting platform:', error);
      setMessage({ type: 'error', text: error.message || 'Failed to submit platform handle' });
    }
  };

  const handlePlatformVerify = async (platform, manualVerification = false) => {
    try {
      const token = localStorage.getItem('token');
      const data = await apiFetch(API_ENDPOINTS.VERIFY_PLATFORM, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ platform, manualVerification })
      });

      setMessage({ type: 'success', text: data.message });
      setVerificationModal({ show: false, platform: '', data: null });
      fetchUserProfile(); // Refresh profile data
    } catch (error) {
      console.error('Error verifying platform:', error);
      if (error.message.includes('manualVerificationAvailable')) {
        // Show option for manual verification
        if (window.confirm('Automatic verification failed. Would you like to verify manually? (Make sure you have added the verification code to your profile)')) {
          handlePlatformVerify(platform, true);
        } else {
          setMessage({ type: 'error', text: error.message });
        }
      } else {
        setMessage({ type: 'error', text: error.message || 'Failed to verify platform' });
      }
    }
  };

  const handlePlatformRefresh = async (platform) => {
    try {
      setMessage({ type: 'info', text: `Refreshing ${platform} data...` });
      const token = localStorage.getItem('token');
      
      const data = await apiFetch(API_ENDPOINTS.REFRESH_PLATFORM, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ platform })
      });

      setMessage({ type: 'success', text: data.message });
      fetchUserProfile(); // Refresh profile data
    } catch (error) {
      console.error('Error refreshing platform:', error);
      setMessage({ type: 'error', text: error.message || 'Failed to refresh platform data' });
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setMessage({ type: 'success', text: 'Code copied to clipboard!' });
  };

  const getPlatformStatus = (platform) => {
    if (!user?.platformVerification) return 'not-submitted';
    
    const verification = user.platformVerification[platform];
    if (!verification?.handle) return 'not-submitted';
    if (verification.isVerified) return 'verified';
    return 'submitted';
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <SidebarNavbar />
      
      <div className="container mx-auto px-4 py-16 pt-16">
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg max-w-4xl mx-auto ${
            message.type === 'success' 
              ? 'bg-green-900 border border-green-700 text-green-300' 
              : 'bg-red-900 border border-red-700 text-red-300'
          }`}>
            {message.text}
          </div>
        )}

        {/* User Info Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-black border border-gray-800 rounded-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">{user?.name}</h1>
                <p className="text-gray-400">{user?.email}</p>
                <p className="text-gray-400">{user?.branch}</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Platform Linking Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-black border border-gray-800 rounded-xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Problem Solving Platforms</h2>
            
            <div className="space-y-4">
              {platforms.map((platform) => {
                const status = getPlatformStatus(platform.key);
                const handle = platformHandles[platform.key] || '';
                
                return (
                  <div key={platform.key} className="flex items-center space-x-4 p-4 bg-gray-900 rounded-lg">
                    {/* Platform Icon and Name */}
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <div className={`text-2xl bg-gradient-to-r ${platform.color} bg-clip-text text-transparent`}>
                        {platform.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-white">{platform.name}</h3>
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={handle}
                            onChange={(e) => setPlatformHandles(prev => ({
                              ...prev,
                              [platform.key]: e.target.value
                            }))}
                            placeholder={platform.placeholder}
                            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={status === 'verified'}
                          />
                          <button
                            onClick={() => window.open(platform.profileUrl + handle, '_blank')}
                            className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded text-sm transition-colors"
                          >
                            →
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">
                      {status === 'not-submitted' && (
                        <button
                          onClick={() => handlePlatformSubmit(platform.key)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"
                        >
                          Submit
                        </button>
                      )}
                      
                      {status === 'submitted' && (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handlePlatformVerify(platform.key)}
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
                          >
                            Verify
                          </button>
                          <button
                            onClick={() => handlePlatformRefresh(platform.key)}
                            className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs transition-colors"
                            title="Refresh data"
                          >
                            🔄
                          </button>
                        </div>
                      )}
                      
                      {status === 'verified' && (
                        <div className="flex items-center space-x-2">
                          <span className="text-green-400 text-sm">✓ Verified</span>
                          <button
                            onClick={() => handlePlatformRefresh(platform.key)}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs transition-colors"
                            title="Refresh data"
                          >
                            🔄
                          </button>
                          <button
                            onClick={() => {/* Handle delete */}}
                            className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs transition-colors"
                          >
                            🗑️
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Verification Modal */}
        {verificationModal.show && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-black border border-gray-800 rounded-xl p-8 max-w-lg w-full mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Verify {verificationModal.platform} Profile</h3>
                <button
                  onClick={() => setVerificationModal({ show: false, platform: '', data: null })}
                  className="text-gray-400 hover:text-white text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Verification Steps */}
                <div>
                  <h4 className="font-semibold mb-3 text-blue-400">Verification Steps:</h4>
                  <div className="space-y-2">
                    {platforms.find(p => p.key === verificationModal.platform)?.verificationSteps.map((step, index) => (
                      <div key={index} className="flex items-start space-x-3 text-sm text-gray-300">
                        <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verification Code */}
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-300">Verification Code:</label>
                    <button
                      onClick={() => copyToClipboard(verificationModal.data?.verificationCode || '')}
                      className="text-blue-400 hover:text-blue-300 text-sm"
                    >
                      Copy Code
                    </button>
                  </div>
                  <div className="bg-gray-800 p-3 rounded border border-gray-600">
                    <code className="text-white font-mono text-lg tracking-wider">
                      {verificationModal.data?.verificationCode || ''}
                    </code>
                  </div>
                </div>

                {/* Platform Data */}
                {verificationModal.data?.platformData && (
                  <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h4 className="font-semibold mb-3 text-green-400">✅ Profile Data Fetched Successfully!</h4>
                    <div className="space-y-3 text-sm">
                      {verificationModal.platform === 'leetcode' && (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-blue-400 font-semibold">Total Solved</div>
                            <div className="text-2xl font-bold text-white">{verificationModal.data.platformData.totalSolved}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-blue-400 font-semibold">Ranking</div>
                            <div className="text-lg font-bold text-white">#{verificationModal.data.platformData.ranking.toLocaleString()}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-green-400 font-semibold">Easy</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.easySolved}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-yellow-400 font-semibold">Medium</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.mediumSolved}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-red-400 font-semibold">Hard</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.hardSolved}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-purple-400 font-semibold">Reputation</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.reputation}</div>
                          </div>
                        </div>
                      )}
                      
                      {verificationModal.platform === 'geeksforgeeks' && (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-green-400 font-semibold">Coding Score</div>
                            <div className="text-2xl font-bold text-white">{verificationModal.data.platformData.score}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-blue-400 font-semibold">Problems Solved</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.problemsSolved}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-yellow-400 font-semibold">Institute Rank</div>
                            <div className="text-lg font-bold text-white">#{verificationModal.data.platformData.rank}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-purple-400 font-semibold">Streak</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.streak} days</div>
                          </div>
                        </div>
                      )}
                      
                      {verificationModal.platform === 'codeforces' && (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-blue-400 font-semibold">Rating</div>
                            <div className="text-2xl font-bold text-white">{verificationModal.data.platformData.rating}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-green-400 font-semibold">Max Rating</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.maxRating}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-yellow-400 font-semibold">Rank</div>
                            <div className="text-lg font-bold text-white capitalize">{verificationModal.data.platformData.rank}</div>
                          </div>
                          <div className="bg-gray-800 p-3 rounded">
                            <div className="text-purple-400 font-semibold">Contribution</div>
                            <div className="text-lg font-bold text-white">{verificationModal.data.platformData.contribution}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Important Note */}
                <div className="bg-yellow-900 border border-yellow-700 p-3 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <span className="text-yellow-400 text-lg">⚠️</span>
                    <div className="text-sm text-yellow-200">
                      <strong>Important:</strong> After verification, you may change your profile back to normal. 
                      The verification code is unique for your account and will expire after verification.
                    </div>
                  </div>
                </div>

                {/* Verify Button */}
                <button
                  onClick={() => handlePlatformVerify(verificationModal.platform)}
                  className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <span>✓</span>
                  <span>Verify {verificationModal.platform} Profile</span>
                </button>

                {/* Manual Verification Button */}
                <button
                  onClick={() => handlePlatformVerify(verificationModal.platform, true)}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <span>🔧</span>
                  <span>Manual Verification</span>
                </button>

                <div className="text-xs text-gray-400 text-center">
                  Use manual verification if automatic verification fails
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile; 