import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Trophy, Link, Shield, GraduationCap, ArrowRight } from 'lucide-react';
import SidebarNavbar from './SidebarNavbar';
import LandingFooter from './Footer';

const ResourcesPage = () => {
  const navigate = useNavigate();

  const resources = [
    {
      title: 'Machine Learning',
      description: 'Deep dive into ML algorithms and applications',
      icon: <Brain className="w-16 h-16" />,
      color: 'from-[#FFC22D] to-[#FF3C5F]',
      link: '/resources/machine-learning'
    },
    {
      title: 'Competitive Programming',
      description: 'Master DSA and competitive coding',
      icon: <Trophy className="w-16 h-16" />,
      color: 'from-[#FF3C5F] to-[#FFC22D]',
      link: '/resources/competitive-programming'
    },
    {
      title: 'Web3',
      description: 'Learn blockchain, smart contracts, and DeFi',
      icon: <Link className="w-16 h-16" />,
      color: 'from-[#FF7A30] to-[#FF3C5F]',
      link: '/resources/web3'
    },
    {
      title: 'Information Security',
      description: 'Cybersecurity, ethical hacking, and network security',
      icon: <Shield className="w-16 h-16" />,
      color: 'from-[#FFC22D] to-[#FF7A30]',
      link: '/resources/information-security'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SidebarNavbar />
      
      {/* Header */}
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">
                Learning Resources
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore comprehensive roadmaps and learning paths for various tech domains. 
              From web development to competitive programming, we've got you covered.
            </p>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <div
              key={index}
              onClick={() => navigate(resource.link)}
              className="group bg-black/60 backdrop-blur-sm rounded-2xl p-8 hover:bg-black/80 transition-all duration-500 transform hover:scale-105 border border-gray-800/50 hover:border-[#FF3C5F]/30 shadow-2xl cursor-pointer"
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {resource.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#FF3C5F] transition-colors duration-300">
                {resource.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {resource.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-[#FF3C5F] font-semibold">Start Learning →</span>
                <div className={`w-8 h-8 bg-gradient-to-r ${resource.color} rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white text-sm">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-[#FF3C5F]/10 to-[#FFC22D]/10 rounded-2xl p-8 border border-[#FF3C5F]/20 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Master Your Skills?</h2>
          <p className="text-gray-300 mb-6">
            Choose your learning path and begin your journey to becoming a tech expert
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/tech-guide')}
              className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-[#FF2A4F] hover:to-[#FFB21D] transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center mx-auto sm:mx-0"
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              First-Year Guide
            </button>
            <button 
              onClick={() => navigate('/leaderboard')}
              className="border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-xl font-bold text-lg hover:border-[#FF3C5F] hover:text-[#FF3C5F] transition-all duration-300 transform hover:scale-105 flex items-center mx-auto sm:mx-0"
            >
              <Trophy className="w-5 h-5 mr-2" />
              View Leaderboard
            </button>
          </div>
        </div>
      </div>

     <LandingFooter/>
    </div>
  );
};

export default ResourcesPage; 