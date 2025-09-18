import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Linkedin, ArrowRight, Code, Cpu, Wifi } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import BlogCard from '../components/BlogCard';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  const latestPosts = blogPosts.filter(post => post.published).slice(0, 3);

  const skills = [
    { name: 'AI & Machine Learning', icon: Cpu, color: 'text-blue-400' },
    { name: 'Web Development', icon: Code, color: 'text-green-400' },
    { name: 'IoT & Hardware', icon: Wifi, color: 'text-purple-400' },
  ];

  return (
    <>
      <SEO />
      <div className="min-h-screen tech-grid dark:bg-gradient-to-br dark:from-primary-dark dark:via-gray-900 dark:to-primary-dark bg-gradient-to-br from-gray-50 via-white to-gray-100">
        {/* Hero Section */}
        <section className="pt-32 pb-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              {/* Hero Content */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="lg:w-1/2 space-y-8"
              >
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-primary-orange font-mono text-lg"
                  >
                    Hello, I'm
                  </motion.div>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-5xl lg:text-7xl font-bold text-white leading-tight"
                  >
                    Umeyir
                    <span className="block gradient-text">Bağcıoğlu</span>
                  </motion.h1>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-xl text-gray-300 max-w-lg"
                  >
                    Junior Software Developer | Learning AI & IoT
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-gray-400 max-w-lg leading-relaxed"
                  >
                    Eager to learn and grow in software development. Currently exploring 
                    web technologies, AI fundamentals, and IoT basics through hands-on projects.
                  </motion.p>
                </div>

                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex space-x-6"
                >
                  <motion.a
                    href="https://github.com/umeyirbgcgl"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors duration-300 group"
                  >
                    <Github className="w-6 h-6 text-gray-300 group-hover:text-primary-orange transition-colors" />
                  </motion.a>
                  <motion.a
                    href="https://linkedin.com/in/umeyirbagcioglu"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors duration-300 group"
                  >
                    <Linkedin className="w-6 h-6 text-gray-300 group-hover:text-primary-orange transition-colors" />
                  </motion.a>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <Link
                    to="/projects"
                    className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary-orange to-orange-400 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary-orange/25 transition-all duration-300 glow-button"
                  >
                    <span>View My Projects</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              </motion.div>

              {/* Hero Image */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center"
              >
                <div className="relative">
                  <div className="w-80 h-80 rounded-full bg-gradient-to-br from-primary-orange/20 to-orange-400/20 flex items-center justify-center">
                    <div className="w-72 h-72 rounded-full bg-gradient-to-br from-primary-orange to-orange-400 flex items-center justify-center">
                      <div className="w-64 h-64 rounded-full bg-primary-dark flex items-center justify-center">
                        <span className="text-6xl font-bold text-primary-orange">UB</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Skills */}
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                      className={`absolute ${
                        index === 0 ? '-top-4 -left-4' : 
                        index === 1 ? '-bottom-4 -right-4' : 
                        'top-1/2 -right-8'
                      } glass-card p-3 flex items-center space-x-2`}
                    >
                      <skill.icon className={`w-5 h-5 ${skill.color}`} />
                      <span className="text-white text-sm font-medium whitespace-nowrap">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Latest Blog Posts */}
        <section className="py-20 dark:bg-black/20 bg-gray-100/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-white mb-4">
                Latest <span className="gradient-text">Blog Posts</span>
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Insights, tutorials, and thoughts on software development, AI, and technology trends.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link
                to="/blog"
                className="inline-flex items-center space-x-2 text-primary-orange hover:text-orange-400 transition-colors duration-300 font-medium"
              >
                <span>View All Posts</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
