import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Users, Target, Award, Globe, ChevronDown, ChevronUp } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const [expandedCard, setExpandedCard] = useState(null);

  const stats = [
    { 
      icon: Users, 
      label: 'Expert Team', 
      value: 'Data Architects & ETL Specialists',
      details: 'Our incredible team of data architects, ETL programmers, ETL designers, and data intelligence report writers work tirelessly to deliver exceptional results.'
    },
    { 
      icon: Target, 
      label: 'Mission', 
      value: 'Technology Agnostic Solutions',
      details: 'We strive to become the technological standard, providing big picture data insights and solutions for companies of all sizes.'
    },
    { 
      icon: Award, 
      label: 'Quality', 
      value: 'End-to-End Data Lineage',
      details: 'Our innovative methodology ensures complete data lineage tracking with auditable processes throughout the migration journey.'
    },
    { 
      icon: Globe, 
      label: 'Reach', 
      value: 'Global Presence',
      details: 'With offices in USA, India, and Germany, we provide worldwide support for your data transformation needs.'
    },
  ];

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section id="about" className="py-20 original-theme-bg" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Changing the Game
          </h2>
          <div className="red-accent-bar mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Content */}
          <motion.div
            className="slide-in-left"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              About Proliant Data LLC
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With our innovative and insightful data migration methodology, we strive to enhance 
              our clients' data migration experience with end-to-end data lineage and auditable processes. 
              Founded in 2021, our incredible team of data architects, ETL programmers, ETL designers, 
              and data intelligence report writers have worked tirelessly to bring Proliant Data LLC 
              to the forefront of the industry.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              We will continue to work relentlessly to become the technological standard and technology 
              agnostic, providing big picture data insights and data solutions for companies of all sizes.
            </p>
            
            <div className="space-y-4">
              {[
                "End-to-end data lineage tracking",
                "Auditable migration processes", 
                "Technology agnostic solutions",
                "Scalable for all company sizes"
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="w-2 h-2 bg-accent rounded-full pulse-animation"></div>
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Interactive Stats */}
          <motion.div
            className="grid grid-cols-2 gap-6 slide-in-right"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg interactive-card text-center cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                onClick={() => toggleCard(index)}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
              >
                <stat.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h4 className="text-sm font-semibold text-gray-600 mb-2">{stat.label}</h4>
                <p className="text-sm text-gray-800 font-medium mb-2">{stat.value}</p>
                
                <motion.div
                  className="flex justify-center"
                  whileHover={{ scale: 1.2 }}
                >
                  {expandedCard === index ? 
                    <ChevronUp className="h-4 w-4 text-accent" /> : 
                    <ChevronDown className="h-4 w-4 text-accent" />
                  }
                </motion.div>
                
                <motion.div
                  initial={false}
                  animate={{ 
                    height: expandedCard === index ? 'auto' : 0,
                    opacity: expandedCard === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                    {stat.details}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* FAIR Data Section */}
        <motion.div
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg interactive-card"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ 
            boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
            y: -5
          }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              WE make your organization's data FAIR
            </h3>
            <div className="red-accent-bar mx-auto mb-4"></div>
            <motion.p 
              className="text-lg text-accent font-semibold"
              whileHover={{ scale: 1.05 }}
            >
              (findable, accessible, interoperable, reusable)
            </motion.p>
          </div>
          
          <p className="text-lg text-gray-700 leading-relaxed text-center max-w-4xl mx-auto">
            At Proliant Data LLC, we believe that our data solutions and methodology will soon 
            become one of the biggest segments in the industry. We've only just started, but we 
            already know that every data solution we deliver requires hard-earned skills, dedication, 
            and a daring attitude. Continue reading and learn all there is to know about the smart 
            methodology behind our successful startup.
          </p>
        </motion.div>

        {/* Interactive Quote Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <motion.blockquote 
            className="text-2xl lg:text-3xl font-bold text-gray-800 italic mb-4 interactive-hover"
            whileHover={{ 
              scale: 1.02,
              color: "#dc3545"
            }}
          >
            "Well done is better than well said"
          </motion.blockquote>
          <motion.cite 
            className="text-lg text-gray-600"
            whileHover={{ scale: 1.05 }}
          >
            — Benjamin Franklin
          </motion.cite>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

