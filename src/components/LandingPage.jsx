import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import SidebarNavbar from './SidebarNavbar';
import { Github, Twitter, Linkedin, Instagram, Rocket, Lightbulb, Trophy, Globe, Brain, Zap, Link, Shield } from 'lucide-react';
import LetterGlitch from './ui/letterGlitchBackground';
import BlurText from './ui/text/BlurText';
import SplitText from './ui/text/SplitText';
import GradientText from './ui/text/GradientText';
import FAQSection from './FAQ';
import LandingFooter from './Footer';

const LandingPage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % resources.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + resources.length) % resources.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleAnimationComplete = () => {
    console.log("Animation completed");
  };

  const resources = [
    {
      id: 1,
      title: "Web Development",
      description: "Master HTML, CSS, JavaScript, React, and Node.js",
      category: "web",
      icon: "Globe",
      color: "from-[#FF3C5F] to-[#FF7A30]",
      images: [
        '/web.jpeg',
        '/web.jpg',
        '/web.png',
        '/web.webp'
      ]
    },
    {
      id: 2,
      title: "Machine Learning",
      description: "Learn AI, ML algorithms, and data science",
      category: "ml",
      icon: "Brain",
      color: "from-[#FF7A30] to-[#FFC22D]",
      images: [
        '/ml.jpeg',
        '/ml.jpg',
        '/ml.png',
        '/ml.webp'
      ]
    },
    {
      id: 3,
      title: "Competitive Programming",
      description: "Master DSA and problem-solving skills",
      category: "cp",
      icon: "Zap",
      color: "from-[#FFC22D] to-[#FF3C5F]",
      images: [
        '/cp.jpeg',
        '/cp.jpg',
        '/cp.png',
        '/cp.webp'
      ]
    },
    {
      id: 4,
      title: "Web3 & Blockchain",
      description: "Explore decentralized applications and smart contracts",
      category: "web3",
      icon: "Link",
      color: "from-[#FF3C5F] to-[#FFC22D]",
      images: [
        '/web3.jpeg',
        '/web3.jpg',
        '/web3.png',
        '/web3.webp'
      ]
    },
    {
      id: 5,
      title: "Information Security",
      description: "Learn cybersecurity, ethical hacking, and network security",
      category: "infosec",
      icon: "Shield",
      color: "from-[#FF7A30] to-[#FF3C5F]",
      images: [
        '/info.avif',
        '/infosec.jpg',
        '/infosec.png',
        '/infosec.webp'
      ]
    }
  ];

  const filteredResources = activeCategory === 'all'
    ? resources
    : resources.filter(resource => resource.category === activeCategory);

  // Scroll-triggered animations for cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
    );

    const cards = document.querySelectorAll('.scroll-animation-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <SidebarNavbar />


      {/* Main Content */}
      <div className="pt-20">

        {/* Hero Section */}
        <section className="relative h-[70vh] overflow-hidden">
          {/* LetterGlitch Background */}
          <div className="absolute  w-full h-full">
           
          </div>
          {/* Dark overlay for readability */}
          <div className="absolute " />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative z-10 h-[70vh] flex flex-col items-center justify-center text-center">
              <div className="text-5xl md:text-7xl font-bold mb-6">

                <div className="text-8xl ">

                  <SplitText
                    text="Console"
                    splitType="chars"
                    delay={100}
                    duration={0.6}
                    ease="power3.out"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                    gradient="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent"
                    onLetterAnimationComplete={() => console.log("Done!")}
                  />

                </div>


                <GradientText
                  colors={['#ef4444',"#FF3C5F", "#FFC22D", "#4079ff", "#40ffaa", "#4079ff","#f472b6"]}
                  animationSpeed={25}
                  showBorder={false}
                  className="text-4xl md:text-8xl"
                >
                  Tech Community
                </GradientText>
              </div>
              <div className="text-xl text-white md:text-2xl text-center max-w-3xl mx-auto leading-relaxed">

                <BlurText
                  text=" It’s time to open your PC and show who you are."
                  delay={200}
                  animateBy="words"
                  direction="top"
                  onAnimationComplete={handleAnimationComplete}
                  className="text-2xl   backdrop-blur-sm   mb-8"
                />

              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="relative py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className={`group relative bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 hover:border-[#FF3C5F]/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FF3C5F]/20 overflow-hidden scroll-animation-card`}>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF3C5F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon with glow effect */}
                <div className="relative z-10 mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:animate-pulse">
                  <Rocket className="w-12 h-12 text-[#FF3C5F] group-hover:text-[#FF7A30] transition-colors duration-500" />
                </div>

                <h3 className="relative z-10 text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF3C5F] group-hover:to-[#FF7A30] transition-all duration-500">
                  Innovation Hub
                </h3>

                <p className="relative z-10 text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-500">
                  A community-driven platform fostering innovation and collaboration among tech enthusiasts at MNIT Jaipur.
                </p>

                {/* Floating particles */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-2 h-2 bg-[#FF3C5F] rounded-full animate-bounce"></div>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 hover:border-[#FF7A30]/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FF7A30]/20 overflow-hidden scroll-animation-card">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF7A30]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon with glow effect */}
                <div className="relative z-10 mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:animate-pulse">
                  <Lightbulb className="w-12 h-12 text-[#FF7A30] group-hover:text-[#FFC22D] transition-colors duration-500" />
                </div>

                <h3 className="relative z-10 text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF7A30] group-hover:to-[#FFC22D] transition-all duration-500">
                  Learning Resources
                </h3>

                <p className="relative z-10 text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-500">
                  Comprehensive roadmaps and tutorials for web development, ML, competitive programming, and more.
                </p>

                {/* Floating particles */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-2 h-2 bg-[#FF7A30] rounded-full animate-bounce"></div>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 hover:border-[#FFC22D]/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FFC22D]/20 overflow-hidden scroll-animation-card">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFC22D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon with glow effect */}
                <div className="relative z-10 mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:animate-pulse">
                  <Trophy className="w-12 h-12 text-[#FFC22D] group-hover:text-[#FF3C5F] transition-colors duration-500" />
                </div>

                <h3 className="relative z-10 text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FFC22D] group-hover:to-[#FF3C5F] transition-all duration-500">
                  Competitive Spirit
                </h3>

                <p className="relative z-10 text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-500">
                  Track your progress across multiple platforms and compete with the best programmers.
                </p>

                {/* Floating particles */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-2 h-2 bg-[#FFC22D] rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learning Resources Slider */}
        <section className="relative py-4 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">
                  Learning Resources
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Explore our comprehensive learning paths designed for tech enthusiasts
              </p>
            </div>

            {/* Premium Hero Slider */}
            <div className="relative h-[500px] md:h-[600px] max-w-full mb-16 rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-gray-800/50 shadow-2xl group">
              {/* Background Image for current resource */}
              <img
                src={resources[currentSlide].images[0]}
                data-fallback-idx="0"
                alt={`${resources[currentSlide].title} background`}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-25 transition-opacity duration-1000"
                onError={(e) => {
                  const list = resources[currentSlide].images;
                  const currentIdx = Number(e.currentTarget.getAttribute('data-fallback-idx') || '0');
                  if (currentIdx < list.length - 1) {
                    const nextIdx = currentIdx + 1;
                    e.currentTarget.setAttribute('data-fallback-idx', String(nextIdx));
                    e.currentTarget.src = list[nextIdx];
                  }
                }}
              />

              {/* Multi-layer gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

              {/* Animated background patterns */}
              <div className="absolute inset-0 opacity-15">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,60,95,0.4),transparent_40%)] animate-pulse"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,194,45,0.3),transparent_40%)] animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>

              {/* Floating particles */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-20 w-2 h-2 bg-[#FF3C5F] rounded-full animate-bounce opacity-60"></div>
                <div className="absolute top-40 right-32 w-1 h-1 bg-[#FF7A30] rounded-full animate-bounce opacity-60" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute bottom-32 left-40 w-1.5 h-1.5 bg-[#FFC22D] rounded-full animate-bounce opacity-60" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-20 right-20 w-1 h-1 bg-[#FF3C5F] rounded-full animate-bounce opacity-60" style={{ animationDelay: '1.5s' }}></div>
              </div>

              <div className="absolute inset-0 flex items-center">
                <div className="max-w-2xl px-16">
                  {/* Icon with premium effects */}
                  <div className="mb-8 group">
                    <div className="relative">
                      {(() => {
                        const IconComponent = eval(resources[currentSlide].icon);
                        return <IconComponent className="w-12 h-12 md:w-24 md:h-24 text-white group-hover:scale-125 transition-all duration-700 drop-shadow-2xl" />;
                      })()}
                      {/* Multi-layer icon glow effects */}
                      <div className="absolute inset-0 w-24 h-24 bg-gradient-to-br from-[#FF3C5F]/30 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className="absolute inset-0 w-24 h-24 bg-gradient-to-br from-[#FFC22D]/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>

                  {/* Title with premium styling */}
                  <h3 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight drop-shadow-2xl group-hover:scale-105 transition-transform duration-700">
                    <span className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
                      {resources[currentSlide].title}
                    </span>
                  </h3>

                  {/* Description with premium typography */}
                  <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-xl drop-shadow-xl font-medium">
                    {resources[currentSlide].description}
                  </p>

                  {/* Premium CTA button */}
                  <button
                    onClick={() => navigate('/resources')}
                    className={`relative bg-gradient-to-r ${resources[currentSlide].color} text-white mb-3 px-6 py-2 md:px-12 md:py-6 rounded-3xl font-black text-xl shadow-2xl hover:shadow-[#FF3C5F]/60 transform hover:scale-110 transition-all duration-700 overflow-hidden group border border-white/20`}
                  >
                    {/* Multi-layer button effects */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 transform group-hover:translate-x-full"></div>
                    <span className="relative z-10 flex items-center space-x-2">
                      <span>Explore Now</span>
                      <div className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300">→</div>
                    </span>
                  </button>
                </div>
              </div>



              {/* Premium Dot Indicators */}
              <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-6">
                {resources.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`group relative transition-all duration-700 ${index === currentSlide ? 'scale-150' : 'scale-100'
                      }`}
                  >
                    <div className={`w-3 h-3 md:w-5 md:h-5 rounded-full transition-all duration-700 ${index === currentSlide
                        ? 'bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] shadow-2xl shadow-[#FF3C5F]/60'
                        : 'bg-gray-400/50 hover:bg-gray-300/70 hover:scale-110'
                      }`}></div>
                    {/* Multi-layer active indicator glow */}
                    {index === currentSlide && (
                      <>
                        <div className="absolute inset-0 w-2 h-2 md:w-5 md:h-5 bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] rounded-full blur-md opacity-60 animate-pulse"></div>
                        <div className="absolute inset-0 w-2 h-2 md:w-5 md:h-5 bg-gradient-to-r from-[#FFC22D] to-[#FF3C5F] rounded-full blur-lg opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                      </>
                    )}
                  </button>
                ))}
              </div>

              {/* Enhanced Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-800/50">
                <div
                  className="h-full bg-gradient-to-r from-[#FF3C5F] via-[#FF7A30] to-[#FFC22D] transition-all duration-700 ease-out shadow-lg"
                  style={{ width: `${((currentSlide + 1) / resources.length) * 100}%` }}
                ></div>
              </div>

              {/* Slide counter */}
              <div className="absolute top-8 right-8 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full border border-white/20 text-sm font-medium">
                {currentSlide + 1} / {resources.length}
              </div>
            </div>

            {/* Navigation Buttons Below Slider */}
            <div className="flex mb-4 justify-center items-center space-x-8 mt-8">
              <button
                onClick={prevSlide}
                className="bg-black/70 backdrop-blur-md hover:bg-black/90 text-white p-5 rounded-full transition-all duration-500 hover:scale-125 hover:shadow-2xl border border-white/20 group"
              >
                <div className=" w-8 h-8 flex items-center justify-center group-hover:translate-x-[-3px] transition-transform duration-500 text-xl font-bold">
                  ←
                </div>
                {/* Arrow glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF3C5F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>
              </button>

              <button
                onClick={nextSlide}
                className="bg-black/70 backdrop-blur-md hover:bg-black/90 text-white p-5 rounded-full transition-all duration-500 hover:scale-125 hover:shadow-2xl border border-white/20 group"
              >
                <div className="w-8 h-8 flex items-center justify-center group-hover:translate-x-[3px] transition-transform duration-500 text-xl font-bold">
                  →
                </div>
                {/* Arrow glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFC22D]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>
              </button>
            </div>

            {/* Quick Access Cards */}
            <div className="grid md:grid-cols-5 gap-6 scroll-stagger">
              {resources.map((resource, index) => (
                <div
                  key={resource.id}
                  onClick={() => goToSlide(index)}
                  className="group relative bg-gradient-to-br from-black/70 to-gray-900/70 backdrop-blur-lg rounded-2xl p-6 border border-gray-800/40 hover:border-[#FF3C5F]/60 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FF3C5F]/15 cursor-pointer overflow-hidden scroll-animation-card"
                >
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF3C5F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Icon with enhanced effects */}
                  <div className="relative z-10 mb-4 group-hover:scale-110 md:group-hover:scale-125  transition-all duration-500 group-hover:animate-pulse">
                    {(() => {
                      const IconComponent = eval(resource.icon);
                      return <IconComponent className="w-8 h-8 text-white group-hover:text-[#FF3C5F] transition-colors duration-500" />;
                    })()}
                  </div>

                  {/* Title with gradient effect */}
                  <h4 className="relative z-10 font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF3C5F] group-hover:to-[#FFC22D] transition-all duration-500">
                    {resource.title}
                  </h4>

                  {/* Subtitle */}
                  <p className="relative z-10 text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-500">
                    Click to explore
                  </p>

                  {/* Floating indicator */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110">
                    <div className="w-2 h-2 bg-[#FF3C5F] rounded-full animate-bounce"></div>
                  </div>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-10 left-10 w-20 h-20 border border-[#FF3C5F] rounded-full animate-ping"></div>
              <div className="absolute top-20 right-20 w-16 h-16 border border-[#FF7A30] rounded-full animate-pulse"></div>
              <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-[#FFC22D] rounded-full animate-bounce"></div>
            </div>

            {/* Main Content of */}
            <div className="relative z-10 text-center mb-12">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">
                  Ready to Compete?
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
                Join thousands of developers competing across multiple platforms
              </p>
            </div>

            {/* Animated Code Snippets Container */}
            <div className="relative mb-12">
             

              {/* Central Image with Enhanced Styling */}
              <div className="relative mx-auto max-w-4xl">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-800/50">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF3C5F]/10 via-transparent to-[#FFC22D]/10 z-10"></div>

                  {/* Animated Border */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#FF3C5F] via-[#FF7A30] to-[#FFC22D] opacity-20 animate-pulse"></div>

                  {/* Main Image */}
                  <img
                    src="/back.jpg"
                    alt="Competitive Programming"
                    className="w-full h-[400px] md:h-[500px] object-cover relative z-20"
                  />

                  {/* Overlay Content */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-30"></div>

                  {/* Floating Stats */}
                  <div className="absolute top-6 left-6 z-40">
                    <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-[#FF3C5F]/30">
                      <div className="text-2xl font-bold text-[#FF3C5F]">2,773</div>
                      <div className="text-xs text-gray-300">Active Coders</div>
                    </div>
                  </div>

                  <div className="absolute top-6 right-6 z-40">
                    <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-[#FF7A30]/30">
                      <div className="text-2xl font-bold text-[#FF7A30]">156</div>
                      <div className="text-xs text-gray-300">Daily Problems</div>
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 z-40">
                    <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-[#FFC22D]/30">
                      <div className="text-2xl font-bold text-[#FFC22D]">89</div>
                      <div className="text-xs text-gray-300">Contests Won</div>
                    </div>
                  </div>

                  <div className="absolute bottom-6 right-6 z-40">
                    <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-[#FF3C5F]/30">
                      <div className="text-2xl font-bold text-[#FF3C5F]">24/7</div>
                      <div className="text-xs text-gray-300">Coding Spirit</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            
               {/* Floating Code Snippets */}
              <div className=" md:flex md:justify-around p-5   w-full h-full pointer-events-none">
              <div className='flex-col self justify-around'>  
                {/* Code Snippet 1 - Top Left */}
                <div className="  opacity-80 text-xs md:text-sm font-mono animate-float-slow">
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3  border border-[#FF3C5F]/20">
                    <span className="text-[#FF3C5F]">function</span> <span className="text-white">solveProblem</span><span className="text-blue-500">()</span> {'{'}
                    <br />
                    <span className="text-gray-400 ml-4">// Think outside the box</span> <br/>
                    <span className="text-gray-400 ml-4">// Stay Consistent</span>
                    <br />
                    <span className="text-gray-400 ml-4">return</span> <span className="text-[#FFC22D]">'success'</span>;
                    <br />
                    {'}'}
                  </div>
                </div>

                {/* Code Snippet 2 - Top Right */}
                <div className=" opacity-80 text-xs md:text-sm font-mono animate-float-slow-delayed">
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-[#FF7A30]/20">
                    <span className="text-[#FF7A30]">while</span> (<span className="text-white">true</span>) {'{'}
                    <br />
                    <span className="text-gray-400 ml-4">eat</span>(<span className="text-[#FFC22D]">'🍕'</span>);
                    <br />
                    <span className="text-gray-400 ml-4">code</span>(<span className="text-[#FFC22D]">'💻'</span>);
                    <br />
                    <span className="text-gray-400 ml-4">sleep</span>(<span className="text-white">0</span>);
                    <br />
                    <span className="text-gray-400 ml-4">// repeat until legendary 🚀</span>
                    <br />
                    {'}'}
                  </div>
                </div></div>

                <div className='flex-col justify-around'>{/* Code Snippet 3 - Bottom Left */}
                <div className=" opacity-80 text-xs md:text-sm font-mono animate-float-slow-reverse">
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-[#FFC22D]/20">
                    <span className="text-[#FFC22D]">class</span> <span className="text-white">Developer</span> {'{'}
                    <br />
                    <span className="text-gray-400 ml-4">constructor</span>() {'{'}
                    <br />
                    <span className="text-gray-400 ml-8">this.skills =</span> <span className="text-[#FF3C5F]">[]</span>;
                    <br />
                    <span className="text-gray-400 ml-8">this.passion =</span> <span className="text-[#FFC22D]">'infinite'</span>;
                    <br />
                    <span className="text-gray-400 ml-4">{'}'}</span>
                    <br />
                    <span>{'}'}</span>
                  </div>
                </div>

                {/* Code Snippet 4 - Bottom Right */}
                <div className=" opacity-80 text-xs md:text-sm font-mono animate-float-slow-delayed-reverse">
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-[#FF3C5F]/20">
                    <span className="text-[#FF3C5F]">const</span> <span className="text-white">goals</span> = [
                    <br />
                    <span className="text-gray-400 ml-4 text-[#FFC22D]">'Master DSA'</span>,
                    <br />
                    <span className="text-gray-400 ml-4 text-[#FFC22D]">'Build Projects'</span>,
                    <br />
                    <span className="text-gray-400 ml-4 text-[#FFC22D]">'Win Competitions'</span>
                    <br />
                    ];
                  </div>
                </div></div>
              </div>
            </div>

           
          
        </section>

        {/* Leaderboard Preview */}
        <section className="relative py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/50 shadow-xl">
              <div className="text-center mb-6">
                <div className="text-5xl mb-3 flex justify-center">
                  <Trophy className="w-16 h-16 text-[#FFC22D]" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                  <span className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">
                    Competitive Programming
                  </span>
                  <br />
                  <span className="text-white">Leaderboard</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-xl mx-auto">
                  Track your progress across Codeforces, LeetCode, and GeeksforGeeks
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-6 scroll-stagger">
                <div className="group relative bg-gradient-to-br from-gray-900/60 to-black/60 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/40 hover:border-[#FF3C5F]/60 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FF3C5F]/20 overflow-hidden scroll-animation-card">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF3C5F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex items-center justify-center mb-4">
                    <div className="group-hover:scale-110 group-hover:animate-pulse transition-all duration-500">
                      <Trophy className="w-8 h-8 text-[#FF3C5F] group-hover:text-[#FF7A30] transition-colors duration-500" />
                    </div>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="text-2xl font-bold text-[#FF3C5F] mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF3C5F] group-hover:to-[#FF7A30] transition-all duration-500">1,247</div>
                    <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-500">Active Users</div>
                  </div>

                  {/* Floating particles */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-1.5 h-1.5 bg-[#FF3C5F] rounded-full animate-bounce"></div>
                  </div>
                </div>

                <div className="group relative bg-gradient-to-br from-gray-900/60 to-black/60 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/40 hover:border-[#FF7A30]/60 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FF7A30]/20 overflow-hidden scroll-animation-card">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF7A30]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex items-center justify-center mb-4">
                    <div className="group-hover:scale-110 group-hover:animate-pulse transition-all duration-500">
                      <Zap className="w-8 h-8 text-[#FF7A30] group-hover:text-[#FFC22D] transition-colors duration-500" />
                    </div>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="text-2xl font-bold text-[#FF7A30] mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FF7A30] group-hover:to-[#FFC22D] transition-all duration-500">892</div>
                    <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-500">Active Users</div>
                  </div>

                  {/* Floating particles */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-1.5 h-1.5 bg-[#FF7A30] rounded-full animate-bounce"></div>
                  </div>
                </div>

                <div className="group relative bg-gradient-to-br from-gray-900/60 to-black/60 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/40 hover:border-[#FFC22D]/60 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#FFC22D]/20 overflow-hidden scroll-animation-card">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFC22D]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex items-center justify-center mb-4">
                    <div className="group-hover:scale-110 group-hover:animate-pulse transition-all duration-500">
                      <Brain className="w-8 h-8 text-[#FFC22D] group-hover:text-[#FF3C5F] transition-colors duration-500" />
                    </div>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="text-2xl font-bold text-[#FFC22D] mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FFC22D] group-hover:to-[#FF3C5F] transition-all duration-500">634</div>
                    <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-500">Active Users</div>
                  </div>

                  {/* Floating particles */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-1.5 h-1.5 bg-[#FFC22D] rounded-full animate-bounce"></div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => navigate('/leaderboard')}
                  className="bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] text-white px-8 py-3 rounded-xl font-semibold text-lg shadow-lg hover:shadow-[#FF3C5F]/25 transform hover:scale-105 transition-all duration-300 flex items-center mx-auto"
                >
                  <Trophy className="w-5 h-5 mr-2" />
                  View Full Leaderboard
                </button>
              </div>
            </div>
          </div>
        </section>
          <FAQSection/>
        {/* Footer */}
        <LandingFooter/>

      </div>
    </div>
  );
};


export default LandingPage; 
