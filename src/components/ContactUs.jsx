import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SidebarNavbar from './SidebarNavbar';
import { Mail, Phone, MapPin, MessageCircle, Github, Linkedin, Twitter, Instagram, Globe } from 'lucide-react';
import ContactCard from './ui/cards/ContactCard';
import { FaWhatsapp } from 'react-icons/fa';
import { SiDiscord } from 'react-icons/si';

const ContactUs = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email',
      value: 'contact@console.com',
      link: 'mailto:contact@console.com',
      gradient: 'from-[#FF3C5F] to-[#FF7A30]'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'WhatsApp',
      value: '+91 98765 43210',
      link: 'https://wa.me/919876543210',
      gradient: 'from-[#FF7A30] to-[#FFC22D]'
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      title: 'Discord',
      value: 'Console Community',
      link: 'https://discord.gg/console',
      gradient: 'from-[#FFC22D] to-[#FF3C5F]'
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Location',
      value: 'MNIT Jaipur, Rajasthan',
      link: null,
      gradient: 'from-[#FF3C5F] to-[#FFC22D]'
    }
  ];

  const socialLinks = [
    { name: 'GitHub', icon: <Github className="w-5 h-5" />, url: 'https://github.com/console', gradient: 'from-gray-800 to-gray-700' },
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, url: 'https://linkedin.com/company/console', gradient: 'from-[#0077b5] to-[#005885]' },
    { name: 'Twitter', icon: <Twitter className="w-5 h-5" />, url: 'https://twitter.com/console', gradient: 'from-[#1da1f2] to-[#0d8bd9]' },
    { name: 'Instagram', icon: <Instagram className="w-5 h-5" />, url: 'https://instagram.com/console', gradient: 'from-[#e4405f] to-[#c13584]' },
    { name: 'WhatsApp', icon: <FaWhatsapp className="w-5 h-5" />, url: 'https://wa.me/yourNumber', gradient: 'from-[#25d366] to-[#128c7e]' },
    { name: 'Mail', icon: <Mail className="w-5 h-5" />, url: 'mailto:you@example.com', gradient: 'from-[#d44638] to-[#a23325]' },
    { name: 'Discord', icon: <SiDiscord className="w-5 h-5" />, url: 'https://discord.gg/yourInviteCode', gradient: 'from-[#5865f2] to-[#404EED]' }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="fixed inset-0 bg-black"></div>
      <SidebarNavbar />

      {/* Header */}
      <div className="pt-16 md:pt-24 pb-10 md:pb-16 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-8xl font-black mb-6 sm:mb-8 leading-tight group">
              <span className="bg-gradient-to-r from-[#FF3C5F] via-[#FF7A30] to-[#FFC22D] bg-clip-text text-transparent group-hover:scale-105 transition-all duration-500">
                Let's Connect
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed group hover:text-white transition-all duration-500 px-2">
              Ready to join the future of tech? We're here to help you grow and succeed.
            </p>
          </div>
        </div>
      </div>

      {/* Coordinators Grid */}
      <section className="py-10 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-[#FF3C5F] to-[#FFC22D] bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <p className="text-gray-400 text-sm sm:text-lg hover:text-white transition-all duration-500">
              The brilliant minds behind Console
            </p>
          </div>

          <div className=" flex justify-center flex-wrap sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <ContactCard />
            <ContactCard />
            <ContactCard />
            <ContactCard />
            <ContactCard />
            <ContactCard />
            <ContactCard />
            <ContactCard />
          </div>
        </div>
      </section>

      {/* CTA & Social Links */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-14 sm:mb-20">
        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF3C5F]/20 to-[#FFC22D]/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-black/80 backdrop-blur-md border border-gray-800/50 rounded-3xl p-6 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 sm:mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-sm sm:text-base md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Join thousands of developers building the future together
            </p>
            <div className="flex flex-col gap-6">
              <h3 className="text-xl sm:text-2xl font-black text-white mb-4 sm:mb-6 flex items-center justify-center">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 mr-3 text-[#FF3C5F]" />
                Follow Us
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-full"
                  >
                    <div className={`relative bg-gradient-to-r ${social.gradient} p-4 sm:p-6 rounded-2xl hover:scale-105 transition-all duration-300`}>
                      <div className="flex items-center space-x-3 justify-center sm:justify-start">
                        <div className="text-white">{social.icon}</div>
                        <span className="text-white font-semibold">{social.name}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
