import React from "react";
import { Github, Twitter, Linkedin, Instagram, Rocket, Lightbulb, Trophy, Globe, Brain, Zap, Link, Shield } from 'lucide-react';



function LandingFooter() {
  return (
    <footer className="relative  bg-black border-t-2 border-orange-800">
      {/* Simple Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/logo.png" className='w-20 h-20' alt="console logo" />
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">
                  Console
                </h3>
                <p className="text-xs text-gray-400">Tech Community</p>
              </div>
            </div>
            <p className="text-gray-300 text-base leading-relaxed mb-4 max-w-md">
              The premier tech community of MNIT Jaipur. Empowering students to learn, build, and compete together.
            </p>
            <div className="flex items-center space-x-3 text-xs text-gray-400">
              <span>2,000+ Members</span>
              <div className="w-px h-3 bg-gray-600"></div>
              <span>Active Community</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4 flex items-center">
              <span className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">Quick Links</span>
            </h4>
            <div className="space-y-3">
              <button
                onClick={() => window.location.assign('/leaderboard')}
                className="group flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <div className="w-2 h-2 bg-[#FF3C5F] rounded-full"></div>
                <span className="font-medium">Leaderboard</span>
              </button>
              <button
                onClick={() => window.location.assign('/tech-guide')}
                className="group flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <div className="w-2 h-2 bg-[#FF7A30] rounded-full"></div>
                <span className="font-medium">First-Year Guide</span>
              </button>
              <button
                onClick={() => window.location.assign('/resources')}
                className="group flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <div className="w-2 h-2 bg-[#FFC22D] rounded-full"></div>
                <span className="font-medium">Resources</span>
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4 flex items-center">
              <span className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">Connect</span>
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-800/30 p-4 rounded-xl border border-gray-700/30 hover:border-[#FF3C5F]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex flex-col items-center space-y-2">
                  <Github size={24} className="text-gray-300 group-hover:text-[#FF3C5F] transition-colors duration-300" />
                  <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors duration-300">GitHub</span>
                </div>
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-800/30 p-4 rounded-xl border border-gray-700/30 hover:border-[#FF7A30]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex flex-col items-center space-y-2">
                  <Twitter size={24} className="text-gray-300 group-hover:text-[#FF7A30] transition-colors duration-300" />
                  <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors duration-300">Twitter</span>
                </div>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-800/30 p-4 rounded-xl border border-gray-700/30 hover:border-[#FFC22D]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex flex-col items-center space-y-2">
                  <Linkedin size={24} className="text-gray-300 group-hover:text-[#FFC22D] transition-colors duration-300" />
                  <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors duration-300">LinkedIn</span>
                </div>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-800/30 p-4 rounded-xl border border-gray-700/30 hover:border-[#FF3C5F]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex flex-col items-center space-y-2">
                  <Instagram size={24} className="text-gray-300 group-hover:text-[#FF3C5F] transition-colors duration-300" />
                  <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors duration-300">Instagram</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative border-t border-gray-800/30 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Console — The Tech Community
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Built with ❤️ at MNIT Jaipur
              </p>
            </div>

            {/* Additional Links */}
            <div className="flex items-center space-x-6 text-xs">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
 export default LandingFooter;
