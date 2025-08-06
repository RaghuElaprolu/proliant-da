import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowRight, Database, BarChart3, Zap, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import heroImage from '../assets/proliant_hero_image.jpeg';

const Hero = () => {
  const [isTyping, setIsTyping] = useState(true);
  const [currentText, setCurrentText] = useState('');
  const [isPlaying, setIsPlaying] = useState(true);
  
  const fullText = "We build data literacy";
  
  useEffect(() => {
    if (isTyping && currentText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setCurrentText(fullText.slice(0, currentText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else if (currentText.length === fullText.length) {
      setTimeout(() => {
        setIsTyping(false);
        setTimeout(() => {
          setCurrentText('');
          setIsTyping(true);
        }, 2000);
      }, 1000);
    }
  }, [currentText, isTyping]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden original-theme-bg">
      {/* Interactive Background Elements */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-4 h-4 bg-accent/20 rounded-full ${isPlaying ? 'floating-element' : ''}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={isPlaying ? {
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            } : {}}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Animation Control */}
      <motion.button
        onClick={toggleAnimation}
        className="absolute top-20 right-4 z-20 p-2 bg-white/80 rounded-full shadow-lg hover:bg-white transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isPlaying ? <Pause className="h-5 w-5 text-gray-700" /> : <Play className="h-5 w-5 text-gray-700" />}
      </motion.button>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            className="text-center lg:text-left slide-in-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Proliant Data LLC
            </motion.h1>
            
            {/* Red accent bar like original */}
            <div className="red-accent-bar mb-6 mx-auto lg:mx-0"></div>
            
            <motion.div
              className="text-xl sm:text-2xl text-gray-700 mb-8 h-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="typewriter">{currentText}</span>
            </motion.div>
            
            <motion.p
              className="text-lg text-gray-600 mb-10 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Innovative and insightful data migration methodology with end-to-end data lineage 
              and auditable processes. Transform your organization's data into actionable insights.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                onClick={() => scrollToSection('services')}
                className="btn-primary pulse-animation"
              >
                Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={() => scrollToSection('contact')}
                variant="outline"
                className="border-gray-400 text-gray-700 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded transition-all duration-300 hover:scale-105"
              >
                Get in Touch
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive Image */}
          <motion.div
            className="relative slide-in-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative interactive-hover">
              <img
                src={heroImage}
                alt="Data professionals collaborating"
                className="rounded-lg shadow-2xl w-full h-auto interactive-card"
              />
              
              {/* Interactive floating cards */}
              <motion.div
                className="absolute -top-6 -left-6 bg-white rounded-lg p-4 shadow-lg interactive-card bounce-in"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
                }}
              >
                <div className="flex items-center space-x-2">
                  <Database className="h-6 w-6 text-accent" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Founded</div>
                    <div className="text-lg font-bold text-accent number-counter">2021</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                className="absolute -bottom-6 -right-6 bg-white rounded-lg p-4 shadow-lg interactive-card bounce-in"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                whileHover={{ 
                  scale: 1.1,
                  rotate: -5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
                }}
              >
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-6 w-6 text-accent" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Global</div>
                    <div className="text-lg font-bold text-accent">Offices</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Feature highlights */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          {[
            { icon: Database, title: "Data Assessment", desc: "Bottom-up approach using data usage pyramid methodology" },
            { icon: Zap, title: "Data Integration", desc: "Seamless heterogeneous data merge and harmonization" },
            { icon: BarChart3, title: "Value Mapping", desc: "Automated data construction and enrichment solutions" }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="text-center bg-white p-6 rounded-lg shadow-lg interactive-card"
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                scale: 1.05
              }}
              transition={{ duration: 0.3 }}
            >
              <feature.icon className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

