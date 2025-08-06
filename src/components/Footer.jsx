import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/proliant_data_logo.png';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-red-600 text-white">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img src={logo} alt="Proliant Data LLC" className="h-10 w-10" />
              <span className="text-xl font-bold">Proliant Data LLC</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              We build data literacy through innovative and insightful data migration methodology, 
              providing end-to-end data lineage and auditable processes for organizations of all sizes.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@proliantdatallc.com" className="text-gray-300 hover:text-white transition-colors">
                  info@proliantdatallc.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+16179552070" className="text-gray-300 hover:text-white transition-colors">
                  +1 617-955-2070
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-300">Data Assessment</li>
              <li className="text-gray-300">Data Integration</li>
              <li className="text-gray-300">Value Mapping</li>
              <li className="text-gray-300">ETL Solutions</li>
            </ul>
          </div>
        </div>

        {/* Global Offices */}
        <div className="border-t border-gray-600 mt-12 pt-8">
          <h3 className="text-lg font-semibold mb-6 text-center">Global Presence</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <h4 className="font-semibold text-primary mb-2">USA Office</h4>
              <p className="text-sm text-gray-300">Boston, Massachusetts</p>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-2">India Office</h4>
              <p className="text-sm text-gray-300">Hyderabad, Telangana</p>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-2">Germany Office</h4>
              <p className="text-sm text-gray-300">Erlangen, Bavaria</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2022 by Proliant Data LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

