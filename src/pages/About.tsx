import React from 'react';
import { motion } from 'framer-motion';
import { Download, Calendar, MapPin, Award, Code, Briefcase } from 'lucide-react';
import SEO from '../components/SEO';

const About: React.FC = () => {
  const skills = [
    { category: 'Programming Languages', items: ['C++', 'Java', 'C#', 'JavaScript', 'TypeScript', 'Python'] },
    { category: 'Web Technologies', items: ['React', 'ASP.NET Core', 'Node.js', 'HTML5', 'CSS3', 'TailwindCSS'] },
    { category: 'Databases', items: ['SQL Server', 'MongoDB', 'PostgreSQL', 'SQLite'] },
    { category: 'Tools & Platforms', items: ['Git', 'Docker', 'AWS', 'Azure', 'Visual Studio', 'VS Code'] },
    { category: 'AI & ML', items: ['TensorFlow', 'Scikit-learn', 'OpenCV', 'Neural Networks'] },
    { category: 'IoT & Hardware', items: ['Arduino', 'ESP32', 'Raspberry Pi', 'Sensors', 'Embedded Systems'] },
  ];

  const timeline = [
    {
      year: '2025',
      title: 'TÜBİTAK Vericom Internship',
      company: 'TÜBİTAK',
      description: 'Worked on data analysis and machine learning projects for government research initiatives.',
      type: 'work' as const,
    },
  ];

  const achievements = [
    'TÜBİTAK Vericom Internship Completed',
    'Computer Technology Student',
    'Learning Web Development (React, JavaScript)',
    'Exploring AI and Machine Learning Basics',
    'Building Personal Projects for Practice',
  ];

  return (
    <>
      <SEO 
        title="About Me"
        description="Learn more about Umeyir Bağcıoğlu - Software Developer, AI Enthusiast, and IoT Explorer. My journey, skills, and experience."
        keywords="about, software developer, AI, IoT, experience, skills, TÜBİTAK"
      />
      <div className="min-h-screen tech-grid dark:bg-gradient-to-br dark:from-primary-dark dark:via-gray-900 dark:to-primary-dark bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-24">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-white mb-6">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Junior software developer eager to learn and grow in the tech industry. 
              Currently building foundational skills in web development, AI, and IoT.
            </p>
          </motion.div>

          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-20"
          >
            <div className="glass-card p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-white">
                    Hello, I'm Umeyir Bağcıoğlu
                  </h2>
                  <div className="space-y-4 text-gray-300">
                    <p>
                      I'm a junior software developer just starting my journey in the tech industry. 
                      Currently learning the fundamentals of web development, artificial intelligence, 
                      and Internet of Things (IoT) through academic projects and hands-on practice.
                    </p>
                    <p>
                      My recent internship at TÜBİTAK Vericom gave me valuable exposure to data analysis 
                      and machine learning concepts in a professional research environment. I'm building 
                      my skills step by step and excited to grow as a developer.
                    </p>
                    <p>
                      When I'm not studying or coding, I enjoy exploring new technologies, reading tech blogs, 
                      and working on small personal projects to practice what I've learned.
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-400">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>Turkey</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-4 h-4" />
                      <span>Junior Software Developer</span>
                    </div>
                  </div>

                  <button className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-orange to-orange-400 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary-orange/25 transition-all duration-300">
                    <Download className="w-5 h-5" />
                    <span>Download CV</span>
                  </button>
                </div>

                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-80 h-80 rounded-2xl bg-gradient-to-br from-primary-orange/20 to-orange-400/20 flex items-center justify-center">
                      <div className="w-72 h-72 rounded-2xl bg-gradient-to-br from-primary-orange to-orange-400 flex items-center justify-center">
                        <div className="w-64 h-64 rounded-2xl bg-primary-dark flex items-center justify-center">
                          <span className="text-6xl font-bold text-primary-orange">UB</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Skills Section */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skillGroup, index) => (
                <motion.div
                  key={skillGroup.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-6"
                >
                  <div className="flex items-center space-x-2 mb-4">
                    <Code className="w-5 h-5 text-primary-orange" />
                    <h3 className="text-lg font-semibold text-white">
                      {skillGroup.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary-orange/10 text-primary-orange text-sm rounded-full border border-primary-orange/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Timeline Section */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Career <span className="gradient-text">Timeline</span>
            </h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-orange to-orange-400"></div>
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary-orange rounded-full border-4 border-primary-dark z-10"></div>
                    
                    {/* Content */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="glass-card p-6">
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="w-4 h-4 text-primary-orange" />
                          <span className="text-primary-orange font-semibold">{item.year}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-gray-400 text-sm mb-3">{item.company}</p>
                        <p className="text-gray-300 text-sm">{item.description}</p>
                        <div className="mt-3">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            item.type === 'work' 
                              ? 'bg-blue-500/20 text-blue-400' 
                              : 'bg-green-500/20 text-green-400'
                          }`}>
                            {item.type === 'work' ? 'Work' : 'Education'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Achievements Section */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Key <span className="gradient-text">Achievements</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3 glass-card p-4"
                >
                  <Award className="w-5 h-5 text-primary-orange flex-shrink-0" />
                  <span className="text-gray-300">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center glass-card p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Let's Work Together
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              I'm looking for entry-level opportunities and internships to grow my skills. 
              Whether you have a junior position or just want to connect, I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-primary-orange to-orange-400 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary-orange/25 transition-all duration-300"
              >
                Get In Touch
              </a>
              <a
                href="/projects"
                className="px-8 py-4 bg-white/5 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors duration-300 border border-white/10"
              >
                View My Work
              </a>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default About;
