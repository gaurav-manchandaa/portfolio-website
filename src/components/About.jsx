import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Lightbulb, Target, Users } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const features = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, efficient, and well-documented code following best practices.',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Approaching complex challenges with analytical thinking and creative solutions.',
    },
    {
      icon: Target,
      title: 'Goal Oriented',
      description: 'Focused on delivering results and continuously improving my technical skills.',
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborating effectively with others and contributing to team success.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-dark-800/50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl font-bold text-white mb-4"
          >
            About <span className="text-primary-400">Me</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Photo and stats */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {/* Profile Image Placeholder */}
            <div className="relative mx-auto lg:mx-0 w-80 h-80">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-400 rounded-2xl transform rotate-6"></div>
              <div className="relative bg-dark-700 rounded-2xl p-8 h-full flex items-center justify-center border border-primary-600/20">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl font-bold text-dark-900">GM</span>
                  </div>
                  <p className="text-gray-400 font-code">Profile Photo</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-dark-700/50 p-6 rounded-lg border border-primary-600/10">
                <h3 className="text-2xl font-bold text-primary-400">100+</h3>
                <p className="text-gray-400">DSA Problems Solved</p>
              </div>
              <div className="bg-dark-700/50 p-6 rounded-lg border border-primary-600/10">
                <h3 className="text-2xl font-bold text-accent-400">5+</h3>
                <p className="text-gray-400">Projects Completed</p>
              </div>
            </div>
          </motion.div>

          {/* Right side - Description and features */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-semibold text-white">
                Passionate Developer with a Vision
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Motivated software enthusiast with a strong interest in full-stack development 
                  and modern frameworks. I'm passionate about creating innovative solutions that 
                  make a real difference.
                </p>
                <p>
                  Currently seeking an internship opportunity to apply my coding skills, 
                  collaborate with experienced developers, and learn cutting-edge technologies 
                  in a professional environment.
                </p>
                <p>
                  When I'm not coding, you can find me solving algorithmic challenges, 
                  exploring new technologies, or contributing to open-source projects.
                </p>
              </div>
            </motion.div>

            {/* Features grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-dark-700/30 rounded-lg border border-primary-600/10 hover:border-primary-600/30 transition-all duration-300"
                >
                  <feature.icon className="h-8 w-8 text-primary-400 mb-4" />
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Call to action */}
            <motion.div variants={itemVariants}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300"
              >
                Let's Connect
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
