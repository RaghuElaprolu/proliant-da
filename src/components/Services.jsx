import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Search, Shuffle, Settings, ArrowRight, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const [services, setServices] = useState([]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Fetch services from API
    const fetchServices = async () => {
      try {
        const response = await fetch('/api/services');
        if (response.ok) {
          const data = await response.json();
          setServices(data);
        } else {
          // Fallback data if API fails
          setServices([
            {
              id: 1,
              title: "Data Assessment",
              description: "Assess your organization data based on bottom up approach on data usage pyramid method to identify current transactional data and historical data and applicable master data.",
              order: 1
            },
            {
              id: 2,
              title: "Heterogeneous Data Merge",
              description: "Our methodology and solution merges the data into pre-target structure, allowing data profiling and harmonization easy and helps in designing data rule table for structural and configurable ETL code build.",
              order: 2
            },
            {
              id: 3,
              title: "Data Construct and Value Map",
              description: "Many organizations legacy systems do not support the future data state, and we specialize in automate and integrate data construction and value map interface to enrich the legacy data for the target system.",
              order: 3
            }
          ]);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        // Use fallback data
        setServices([
          {
            id: 1,
            title: "Data Assessment",
            description: "Assess your organization data based on bottom up approach on data usage pyramid method to identify current transactional data and historical data and applicable master data.",
            order: 1
          },
          {
            id: 2,
            title: "Heterogeneous Data Merge",
            description: "Our methodology and solution merges the data into pre-target structure, allowing data profiling and harmonization easy and helps in designing data rule table for structural and configurable ETL code build.",
            order: 2
          },
          {
            id: 3,
            title: "Data Construct and Value Map",
            description: "Many organizations legacy systems do not support the future data state, and we specialize in automate and integrate data construction and value map interface to enrich the legacy data for the target system.",
            order: 3
          }
        ]);
      }
    };

    fetchServices();
  }, []);

  // Auto-advance process steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const serviceIcons = [Search, Shuffle, Settings];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const processSteps = [
    { title: "Assess", desc: "Comprehensive analysis of your current data landscape and requirements", color: "bg-accent" },
    { title: "Merge", desc: "Seamless integration of heterogeneous data sources into unified structures", color: "bg-blue-500" },
    { title: "Transform", desc: "Automated construction and value mapping for optimal data utilization", color: "bg-green-500" }
  ];

  return (
    <section id="services" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Specialization
          </h2>
          <div className="red-accent-bar mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive data solutions tailored to your organization's unique needs, 
            ensuring seamless migration and optimal data utilization.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = serviceIcons[index] || Settings;
            
            return (
              <motion.div
                key={service.id}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg interactive-card group"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                whileHover={{ 
                  y: -15,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                  scale: 1.02
                }}
              >
                <motion.div 
                  className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-xl mb-6 group-hover:bg-accent/20 transition-colors duration-300"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 5
                  }}
                >
                  <IconComponent className="h-8 w-8 text-accent" />
                </motion.div>
                
                <div className="flex items-center mb-4">
                  <motion.span 
                    className="text-3xl font-bold text-accent mr-4 number-counter"
                    whileHover={{ scale: 1.2 }}
                  >
                    {service.order}
                  </motion.span>
                  <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <motion.button
                  onClick={scrollToContact}
                  className="text-accent hover:text-accent/80 font-semibold group-hover:translate-x-1 transition-transform duration-300 flex items-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Process Flow */}
        <motion.div
          className="original-theme-bg rounded-2xl p-8 lg:p-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Our Data Migration Process
            </h3>
            <div className="red-accent-bar mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">
              A systematic approach to ensure successful data transformation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
              >
                <motion.div 
                  className={`w-16 h-16 ${activeStep === index ? step.color : 'bg-gray-300'} rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 transition-all duration-500`}
                  animate={{
                    scale: activeStep === index ? 1.2 : 1,
                    boxShadow: activeStep === index ? "0 10px 30px rgba(0,0,0,0.3)" : "0 5px 15px rgba(0,0,0,0.1)"
                  }}
                >
                  {activeStep > index ? <CheckCircle className="h-8 w-8" /> : 
                   activeStep === index ? <Clock className="h-8 w-8" /> : 
                   index + 1}
                </motion.div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h4>
                <p className="text-gray-600">{step.desc}</p>
                
                {/* Progress indicator */}
                {activeStep === index && (
                  <motion.div
                    className="mt-4 h-1 bg-accent rounded-full mx-auto"
                    initial={{ width: 0 }}
                    animate={{ width: "60%" }}
                    transition={{ duration: 3 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Interactive CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Data?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let our expert team help you unlock the full potential of your organization's data 
            with our proven methodologies and cutting-edge solutions.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={scrollToContact}
              className="btn-accent text-lg px-8 py-4 pulse-animation"
            >
              Start Your Data Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

