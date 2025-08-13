import React, { useState, useEffect } from 'react';
import UnifiedLeaderboard from './UnifiedLeaderboard';
import SidebarNavbar from './SidebarNavbar';
import { useNavigate } from 'react-router-dom';
import { Trophy, Zap, Target, Users, Star, Award, TrendingUp, Activity, Crown, Medal, Heart, Sparkles, ArrowRight, Globe, Code, GitBranch } from 'lucide-react';
import SplitText from './ui/text/SplitText';
import LandingFooter from './Footer';

// Simplified Glitch Effect Component
const GlitchText = ({ text, className = "" }) => {
  return (
    <span className={`${className} relative group`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute inset-0 text-[#FF3C5F] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {text}
      </span>
    </span>
  );
};

// Simplified Particle Effect Component
const ParticleEffect = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
};

const LeaderboardPage = () => {
  const [activeView, setActiveView] = useState('unified');
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const platforms = [
    { 
      key: 'unified', 
      name: 'Unified Leaderboard', 
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-[#FF3C5F] to-[#FFC22D]',
      description: 'Overall rankings across all platforms',
      gradient: 'from-[#FF3C5F] via-[#FF7A30] to-[#FFC22D]'
    },
    { 
      key: 'codeforces', 
      name: 'Codeforces', 
      icon: <img src="/public/codeforces_logo.png" className='w-12 h-12   bg-black rounded-md' alt="codeforces logo" />,
      color: 'from-[#FF7A30] to-[#FF3C5F]',
      description: 'Competitive programming contests',
      gradient: 'from-[#FF7A30] via-[#FF3C5F] to-[#FFC22D]'
    },
    { 
      key: 'leetcode', 
      name: 'LeetCode', 
      icon: <img src="/public/LeetCode_Logo.png" className='w-12 h-12 bg-black rounded-md' alt="leetcode logo" />,
      color: 'from-[#FFC22D] to-[#FF7A30]',
      description: 'Interview preparation & DSA',
      gradient: 'from-[#FFC22D] via-[#FF7A30] to-[#FF3C5F]'
    }
  ];

  const stats = [
    { label: 'Total Users', value: '1,247', icon: <Users className="w-7 h-7" />, color: 'text-blue-400', bgColor: 'bg-blue-500/10', borderColor: 'border-blue-500/20' },
    { label: 'Active Today', value: '892', icon: <Activity className="w-7 h-7" />, color: 'text-green-400', bgColor: 'bg-green-500/10', borderColor: 'border-green-500/20' },
    { label: 'Top Performers', value: '156', icon: <Crown className="w-7 h-7" />, color: 'text-yellow-400', bgColor: 'bg-yellow-500/10', borderColor: 'border-yellow-500/20' },
    { label: 'Avg Rating', value: '1,847', icon: <Star className="w-7 h-7" />, color: 'text-purple-400', bgColor: 'bg-purple-500/10', borderColor: 'border-purple-500/20' }
  ];

  const features = [
    { icon: <Globe className="w-5 h-5" />, text: 'Multi-platform tracking' },
    { icon: <Code className="w-5 h-5" />, text: 'Real-time updates' },
    { icon: <GitBranch className="w-5 h-5" />, text: 'Performance analytics' },
    { icon: <Sparkles className="w-5 h-5" />, text: 'Achievement system' }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Simple Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,60,95,0.1),transparent_50%)]"></div>

      <SidebarNavbar />
      
      {/* Welcome Hero Section */}
      <div className={`pt-20 pb-16 relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            
            {/* Title with SplitText */}
            <div className="relative mb-8">
              <h1 className="text-5xl md:text-7xl font-black leading-tight relative">
                <SplitText
                  as="span"
                  text="Competitive"
                  splitType="chars"
                  delay={60}
                  duration={0.55}
                  ease="power3.out"
                  from={{ opacity: 0, y: 28 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.12}
                  rootMargin="-80px"
                  textAlign="center"
                  gradient="bg-gradient-to-r from-[#FF3C5F] via-[#FF7A30] to-[#FFC22D] bg-clip-text text-transparent"
                />
                <br />
                <SplitText
                  as="span"
                  text="Programming"
                  splitType="chars"
                  delay={200}
                  duration={0.55}
                  ease="power3.out"
                  from={{ opacity: 0, y: 28 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.12}
                  rootMargin="-80px"
                  textAlign="center"
                  gradient="bg-gradient-to-r from-[#FF3C5F] via-[#FF7A30] to-[#FFC22D] bg-clip-text text-transparent"
                />
                <br />
                <SplitText
                  as="span"
                  text="Leaderboard"
                  splitType="chars"
                  delay={300}
                  duration={0.55}
                  ease="power3.out"
                  from={{ opacity: 0, y: 28 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.12}
                  rootMargin="-80px"
                  textAlign="center"
                  className="text-white"
                />
              </h1>
            </div>
            
            {/* Subtitle */}
            <div className="relative">
              <p className="text-2xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed">
                Track your progress across{' '}
                <span className="text-[#FF3C5F] font-bold hover:text-[#FF7A30] transition-all duration-300 cursor-pointer">
                  Codeforces
                </span>,{' '}
                <span className="text-[#FF7A30] font-bold hover:text-[#FFC22D] transition-all duration-300 cursor-pointer">
                  LeetCode
                </span>, and{' '}
                <span className="text-[#FFC22D] font-bold hover:text-[#FF3C5F] transition-all duration-300 cursor-pointer">
                  GeeksforGeeks
                </span>
              </p>
            </div>

            {/* Features Row */}
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center space-x-2 text-gray-400 group hover:text-white transition-all duration-300 transform hover:scale-105"
                >
                  <div className="group-hover:scale-110 group-hover:text-[#FF3C5F] transition-all duration-300">
                    {feature.icon}
                  </div>
                  <span className="text-sm font-medium group-hover:font-bold transition-all duration-300">{feature.text}</span>
                </div>
              ))}
            </div>
            
            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-5xl mx-auto">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className={`group bg-black/60 backdrop-blur-md rounded-2xl p-6 border ${stat.borderColor} hover:border-[#FF3C5F]/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FF3C5F]/20 relative overflow-hidden`}
                >
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-center mb-4">
                      <div className={`${stat.color} group-hover:scale-110 transition-all duration-300`}>
                        {stat.icon}
                      </div>
                    </div>
                    <div className="text-3xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF3C5F] group-hover:to-[#FFC22D] transition-all duration-500">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-all duration-300 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 mb-12 relative">
              <button
                onClick={() => navigate('/register')}
                className="group relative px-10 py-5 bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] hover:from-[#FF2A4F] hover:to-[#FFB21D] text-white font-black text-xl rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FF3C5F]/30 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFC22D] to-[#FF3C5F] opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative flex items-center">
                  <Zap className="w-6 h-6 mr-3 group-hover:animate-pulse" />
                  Create Account
                  <ArrowRight className="w-5 h-5 ml-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500" />
                </div>
              </button>
              <div className="flex items-center space-x-3 text-gray-400 group hover:text-white transition-all duration-300">
                <div className="relative">
                  <Medal className="w-6 h-6 group-hover:scale-110 group-hover:text-yellow-400 transition-all duration-300" />
                  <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>
                <span className="text-lg font-semibold group-hover:font-bold transition-all duration-300">Top performers recognized</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Navigation */}
      <div className="  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-black/60 backdrop-blur-md rounded-3xl p-4 border border-gray-800/50 shadow-2xl">
          <div className=" w-full text-center flex flex-wrap justify-center gap-3 ">
            {platforms.map((platform, index) => (
              <button
                key={platform.key}
                onClick={() => setActiveView(platform.key)}
                className={`group relative w-full md:max-w-sm px-10 md:px-4  py-6 rounded-2xl font-black text-lg transition-all duration-500 transform hover:scale-105 overflow-hidden ${
                  activeView === platform.key
                    ? `bg-gradient-to-r ${platform.color} text-white shadow-2xl scale-105`
                    : 'bg-gray-900/60 text-gray-300 hover:bg-gray-800/80 border border-gray-700 hover:border-gray-600'
                }`}
              >
                {/* Hover background effect */}
                {activeView !== platform.key && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${platform.gradient} opacity-0 group-hover:opacity-20 transition-all duration-500`}></div>
                )}
                
                <div className="relative flex items-center space-x-4">
                  <div className={`${activeView === platform.key ? 'text-white' : 'text-gray-400'} group-hover:text-white group-hover:scale-110 transition-all duration-300`}>
                    {platform.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-black text-xl">{platform.name}</div>
                    <div className="text-sm opacity-75 group-hover:opacity-100 transition-all duration-300 font-medium">
                      {platform.description}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="group bg-black/60 backdrop-blur-md rounded-3xl border border-gray-800/50 shadow-2xl overflow-hidden hover:border-[#FF3C5F]/30 transition-all duration-500">
          {/* Content Header */}
          <div className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 p-2 md:px-10 md: py-8 border-b border-gray-700/50">
            <div className=" flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className=" w-12 h-12 md:w-16 md:h-16 bg-black rounded-2xl flex items-center justify-center transition-all duration-500 shadow-lg">
                  {activeView === 'unified' && <Trophy className="w-8 h-8 text-white" />}
                  {activeView === 'codeforces' && <img src="/public/codeforces_logo.png" className='w-12 h-12   bg-black rounded-md' alt="codeforces logo" />}
                  {activeView === 'leetcode' && <img src="/public/LeetCode_Logo.png" className='w-12 h-12' alt="leetcode logo" />}
                </div>
                
                <div>
                  <h2 className=" md:text-3xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF3C5F] group-hover:to-[#FFC22D] transition-all duration-500">
                    {activeView === 'unified' && 'Unified Rankings'}
                    {activeView === 'codeforces' && 'Codeforces Leaderboard'}
                    {activeView === 'leetcode' && 'LeetCode Leaderboard'}
                  </h2>
                  <p className="text-gray-400 text-sm md:text-lg group-hover:text-gray-300 transition-all duration-300 font-medium">
                    {activeView === 'unified' && 'Overall performance across all platforms'}
                    {activeView === 'codeforces' && 'Competitive programming contest rankings'}
                    {activeView === 'leetcode' && 'Interview preparation & DSA progress'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <div className="relative">
                  <TrendingUp className="w-6 h-6 group-hover:text-[#FF3C5F] group-hover:scale-110 transition-all duration-300" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
                <span className="text-sm md:text-lg font-semibold group-hover:text-white transition-all duration-300">Live Updates</span>
              </div>
            </div>
          </div>

          {/* Leaderboard Content */}
          <div className="p-6">
            <UnifiedLeaderboard platform={activeView === 'unified' ? 'all' : activeView} />
          </div>
        </div>
      </div>

      <LandingFooter/>
    </div>
  );
};

export default LeaderboardPage; 