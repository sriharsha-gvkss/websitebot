import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const Portfolio = () => {
  const navigate = useNavigate();

  // Sample company projects data
  const projects = [
    {
      id: 1,
      title: "Remainder-AI",
      description: "To enable intelligent reminders and smart scheduling.",
      technologies: ["Kotlin", "java", "AI components", "PostgreSQL"],
      image: "https://i.pinimg.com/736x/e9/60/d1/e960d16fb83ab9f3cbc60a5ed11be478.jpg",
      category: "Mobile Development"
    },
    {
      id: 2,
      title: "HR Automation System",
      description: "Developed using Python and React for seamless human resource management and workflow automation.",
      technologies: ["React Native", "Python", "React"],
      image: "https://media.istockphoto.com/id/1359838986/photo/the-manager-is-reading-the-resume-and-is-interviewing-the-new-employee-negotiating-business.jpg?s=612x612&w=0&k=20&c=x6gpp9jg1zb0rJ3Xnvor4dZT8-mAGQ4XAza4y3cN_-w=",
      category: "Web Development"
    },
    {
      id: 3,
      title: "Payroll System",
      description: "Designed with React frontend and Spring-based microservices for efficient and scalable payroll processing.",
      technologies: ["React", "Spring-based microservices", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
      id: 4,
      title: "Construction Site Management Portal",
      description: "Implemented using React to manage and monitor construction activities and personnel on-site.",
      technologies: ["React"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80"
    },
    {
      id: 5,
      title: "GVKSS HR System",
      description: "A comprehensive HR platform built with React, tailored to meet the internal requirements of the GVKSS organization.",
      technologies: ["Springboot", "React"],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2066&q=80"
    },
    {
      id: 6,
      title: "Bike Taxi App",
      description: "Architected with Kafka, Google Cloud Platform (GCP), React, Java, and Spring Microservices to manage vehicle taxation workflows efficiently.",
      technologies: ["React", "Java", "Kafka", "GCP"],
      image: "https://www.iihglobal.com/wp-content/uploads/2021/10/taxi-booking-1.png"
    },
    {
      id: 7,
      title: "AI-Powered IT Staffing Solutions",
      description: "DialogIQ is a conversational AI platform that revolutionizes IT recruitment by dynamically understanding hiring requirements and instantly connecting companies with ideal IT candidates.",
      technologies: ["React", "Springboot", "Python", "AI&ML"],
      image: "https://dialogiq.net/static/media/it_staffing_2.5b64fe6b57dfe39b573d.png"
    },{
      id: 8,
      title: "Onlline Ayurveda Video-Consultation",
      description: "A platform that connects patients with Ayurvedic doctors for online consultations, leveraging video conferencing technology.",
      technologies: ["React", "NextJS","MaterialUI", "Framer Motion"],
      image: "https://images.pexels.com/photos/8376248/pexels-photo-8376248.jpeg"
    },{
      id: 9,
      title: "Proximity-Based Business Search Tool",
      description: "A web application that allows users to search for businesses based on their geographical location, providing a seamless user experience.",
      technologies: ["NextJS", "NodeJS", "Express", "KeyCloak"],
      image: "https://images.pexels.com/photos/33092735/pexels-photo-33092735.jpeg"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Helmet>
        <title>Portfolio - GVKSS</title>
        <meta name="description" content="Explore our portfolio of projects and solutions delivered by GVKSS." />
        <meta property="og:title" content="Portfolio - GVKSS" />
        <meta property="og:description" content="Explore our portfolio of projects and solutions delivered by GVKSS." />
      </Helmet>
      {/* Hero Section */}
      <div className="w-full px-4 md:px-8 mt-8">
        <div className="relative max-w-screen-xl mx-auto flex flex-col items-center justify-center h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px]">
          {/* Animated Gradient Border */}
          <div className="absolute inset-0 rounded-2xl p-1 bg-gradient-to-r from-[#fbc2eb] via-[#a6c1ee] to-[#fbc2eb] animate-gradient-x" style={{backgroundSize:'200% 200%'}}></div>
          {/* Glassmorphism Card with Glow and Pastel Overlay */}
          <div className="absolute inset-0 m-1 rounded-2xl overflow-hidden">
            {/* Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#fbc2eb]/40 via-[#a6c1ee]/30 to-[#fbc2eb]/40 blur-2xl opacity-60 z-0 rounded-2xl animate-pulse"></div>
            {/* Pastel Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/80 via-[#fbc2eb]/40 to-[#a6c1ee]/40 backdrop-blur-xl z-10" />
            {/* Sparkles */}
            <svg className="absolute left-8 top-8 z-20 animate-pulse" width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="10" fill="#fbc2eb" fillOpacity="0.7" /></svg>
            <svg className="absolute right-16 top-20 z-20 animate-pulse" width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="6" fill="#a6c1ee" fillOpacity="0.7" /></svg>
            <svg className="absolute left-1/2 bottom-10 z-20 animate-pulse" width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="8" fill="#fffbe7" fillOpacity="0.7" /></svg>
          </div>
          {/* Card Content */}
          <div className="relative z-30 text-center flex flex-col justify-center items-center px-4 py-10 sm:py-16 w-full h-full font-sans">
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 leading-tight text-gray-800 tracking-wider uppercase">
              Our Portfolio
            </h1>
            <div className="w-12 sm:w-16 h-1 bg-gray-300 rounded-full mb-4 sm:mb-6"></div>
            <p className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl max-w-xs sm:max-w-xl md:max-w-2xl text-center font-medium text-gray-700 mx-auto px-2 sm:px-0">
              From scalable enterprise software and robust enterprise apps to sleek web applications, our portfolio showcases cutting-edge technology crafted with precision. At GVKSS, we transform complex challenges into smart, user-friendly solutions that deliver real impact.
            </p>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="bg-white/80 border border-gray-200 rounded-xl shadow-md hover:shadow-xl hover:border-blue-400 transition-all duration-300 group flex flex-col h-full"
              variants={itemVariants}
              whileHover={{ scale: 1.035 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48 rounded-t-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">
                  {project.description}
                </p>
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-100 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life with cutting-edge technology and innovative solutions.
          </p>
          <motion.button
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/contact')}
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio; 