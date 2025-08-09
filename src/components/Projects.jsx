import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, ExternalLink, Database, Globe, Terminal, Cloud } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const projects = [
    {
      title: 'LMS Clone',
      description: 'A comprehensive Learning Management System with user authentication, course management, and progress tracking.',
      image: '/api/placeholder/400/250',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'User authentication and roles',
        'Course creation and management',
        'Progress tracking system',
        'Responsive design'
      ],
      github: 'https://github.com/gauravmanchanda/lms-clone',
      demo: 'https://lms-demo.example.com',
      icon: Database,
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing projects and skills with modern design and smooth animations.',
      image: '/api/placeholder/400/250',
      technologies: ['HTML', 'CSS', 'JavaScript', 'SCSS'],
      features: [
        'Responsive design',
        'Smooth scrolling',
        'Interactive animations',
        'Contact form integration'
      ],
      github: 'https://github.com/gauravmanchanda/portfolio',
      demo: 'https://gaurav-portfolio.example.com',
      icon: Globe,
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'CLI Student Manager',
      description: 'Command-line interface for managing student records with CRUD operations and data persistence.',
      image: '/api/placeholder/400/250',
      technologies: ['Python', 'JSON', 'OOP'],
      features: [
        'Add, edit, delete students',
        'Search functionality',
        'Data validation',
        'File-based storage'
      ],
      github: 'https://github.com/gauravmanchanda/student-manager',
      demo: '#',
      icon: Terminal,
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Weather App',
      description: 'Real-time weather application with location-based forecasts and interactive UI.',
      image: '/api/placeholder/400/250',
      technologies: ['JavaScript', 'Weather API', 'HTML', 'CSS'],
      features: [
        '5-day weather forecast',
        'Location-based detection',
        'Interactive weather maps',
        'Responsive mobile design'
      ],
      github: 'https://github.com/gauravmanchanda/weather-app',
      demo: 'https://weather-app.example.com',
      icon: Cloud,
      gradient: 'from-cyan-500 to-blue-600'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      rotateX: -15
    },
    visible: {
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="projects" className="py-20 bg-dark-800/50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={cardVariants}
            className="text-4xl font-bold text-white mb-4"
          >
            Featured <span className="text-primary-400">Projects</span>
          </motion.h2>
          <motion.div
            variants={cardVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto mb-6"
          />
          <motion.p
            variants={cardVariants}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Here are some of the projects I've worked on, showcasing my skills in full-stack development, 
            problem-solving, and creating user-friendly applications.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group bg-dark-900/50 rounded-2xl overflow-hidden border border-primary-600/10 hover:border-primary-600/30 transition-all duration-500"
            >
              {/* Project Image/Icon */}
              <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-repeat opacity-20" 
                       style={{
                         backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                         backgroundSize: '30px 30px'
                       }}>
                  </div>
                </div>
                
                {/* Project Icon */}
                <div className="relative z-10">
                  <project.icon className="h-16 w-16 text-white opacity-90 group-hover:scale-110 transition-transform duration-300" />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                {/* Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-primary-600/20 text-primary-300 rounded-full border border-primary-600/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-white">Key Features:</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    {project.features.slice(0, 2).map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-accent-400 rounded-full mr-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-dark-700 hover:bg-dark-600 text-white text-sm font-medium rounded-lg transition-colors duration-300"
                  >
                    <Github size={16} />
                    Code
                  </motion.a>
                  
                  {project.demo !== '#' && (
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors duration-300"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <motion.a
            href="https://github.com/gauravmanchanda"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg hover:shadow-primary-500/25"
          >
            <Github size={20} />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
