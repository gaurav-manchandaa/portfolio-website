import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { SiJavascript, SiCplusplus, SiJava, SiHtml5, SiCss3, SiTailwindcss, SiReact, SiAngular, SiMysql, SiMongodb, SiGit, SiGithub, SiVisualstudiocode } from 'react-icons/si';
import { Database, GitBranch, Layers, Zap } from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const skillCategories = [
    {
      title: 'Languages',
      icon: Zap,
      skills: [
        { name: 'JavaScript', icon: SiJavascript, level: 90, color: '#F7DF1E' },
        { name: 'C++', icon: SiCplusplus, level: 85, color: '#00599C' },
        { name: 'Java', icon: SiJava, level: 80, color: '#ED8B00' },
      ]
    },
    {
      title: 'Web Technologies',
      icon: Layers,
      skills: [
        { name: 'HTML5', icon: SiHtml5, level: 95, color: '#E34F26' },
        { name: 'CSS3', icon: SiCss3, level: 90, color: '#1572B6' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 90, color: '#38B2AC' },
        { name: 'React.js', icon: SiReact, level: 85, color: '#61DAFB' },
        { name: 'Angular.js', icon: SiAngular, level: 70, color: '#DD0031' },
      ]
    },
    {
      title: 'Databases',
      icon: Database,
      skills: [
        { name: 'MySQL', icon: SiMysql, level: 80, color: '#4479A1' },
        { name: 'MongoDB', icon: SiMongodb, level: 75, color: '#47A248' },
      ]
    },
    {
      title: 'Tools & Version Control',
      icon: GitBranch,
      skills: [
        { name: 'Git', icon: SiGit, level: 85, color: '#F05032' },
        { name: 'GitHub', icon: SiGithub, level: 90, color: '#181717' },
        { name: 'VS Code', icon: SiVisualstudiocode, level: 95, color: '#007ACC' },
      ]
    }
  ];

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

  const progressVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        ease: "easeOut",
        delay: 0.5,
      },
    }),
  };

  return (
    <section id="skills" className="py-20 bg-dark-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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
            Technical <span className="text-primary-400">Skills</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto mb-6"
          />
          <motion.p
            variants={itemVariants}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Here are the technologies and tools I work with to bring ideas to life.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-dark-800/50 p-8 rounded-2xl border border-primary-600/10 hover:border-primary-600/20 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center mb-8">
                <div className="p-3 bg-primary-600/20 rounded-lg mr-4">
                  <category.icon className="h-6 w-6 text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="space-y-3"
                  >
                    {/* Skill Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <skill.icon 
                          className="h-6 w-6" 
                          style={{ color: skill.color }}
                        />
                        <span className="text-white font-medium">{skill.name}</span>
                      </div>
                      <span className="text-primary-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative h-2 bg-dark-700 rounded-full overflow-hidden">
                      <motion.div
                        variants={progressVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        custom={skill.level}
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`
                        }}
                      />
                      {/* Glow effect */}
                      <motion.div
                        variants={progressVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        custom={skill.level}
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-400 to-primary-300 rounded-full opacity-50 blur-sm"
                        style={{
                          background: `linear-gradient(90deg, ${skill.color}40, ${skill.color}60)`
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Concepts */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Core <span className="text-accent-400">Concepts</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Object-Oriented Programming', 'Data Structures & Algorithms', 'Software Engineering', 'Operating Systems', 'Database Design'].map((concept) => (
              <motion.span
                key={concept}
                whileHover={{ scale: 1.05, y: -5 }}
                className="px-6 py-3 bg-dark-700/50 text-gray-300 rounded-full border border-accent-400/20 hover:border-accent-400/40 transition-all duration-300 font-medium"
              >
                {concept}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { number: '100+', label: 'Problems Solved', platform: 'LeetCode & CodeStudio' },
            { number: '30+', label: 'Days of Code', platform: 'HackerRank Challenge' },
            { number: '90+', label: 'Academic Score', platform: 'CS & Mathematics' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 bg-dark-800/30 rounded-2xl border border-primary-600/10 hover:border-primary-600/20 transition-all duration-300"
            >
              <motion.h4
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.8 }}
                className="text-4xl font-bold text-primary-400 mb-2"
              >
                {stat.number}
              </motion.h4>
              <p className="text-white font-semibold mb-1">{stat.label}</p>
              <p className="text-gray-400 text-sm">{stat.platform}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
