import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';

const Projects: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTech, setSelectedTech] = useState('');

  // Get all unique technologies
  const allTechnologies = Array.from(
    new Set(projects.flatMap(project => project.techStack))
  ).sort();

  // Filter projects based on search and technology filter
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTech = !selectedTech || project.techStack.includes(selectedTech);
    return matchesSearch && matchesTech;
  });

  return (
    <>
      <SEO 
        title="Projects"
        description="Explore my portfolio of software development projects including AI applications, IoT solutions, and web applications."
        keywords="projects, portfolio, React, C#, ASP.NET, AI, IoT, Arduino"
      />
      <div className="min-h-screen bg-gradient-to-br from-primary-dark via-gray-900 to-primary-dark tech-grid pt-24">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-white mb-6">
              My <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A collection of projects showcasing my expertise in software development, 
              artificial intelligence, and IoT solutions. Each project represents a unique 
              challenge and innovative solution.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 space-y-6"
          >
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-orange/50 transition-colors duration-300"
              />
            </div>

            {/* Technology Filter */}
            <div className="flex items-center justify-center space-x-4">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedTech}
                onChange={(e) => setSelectedTech(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-orange/50 transition-colors duration-300"
              >
                <option value="">All Technologies</option>
                {allTechnologies.map((tech) => (
                  <option key={tech} value={tech} className="bg-gray-900">
                    {tech}
                  </option>
                ))}
              </select>
            </div>

            {/* Active Filters */}
            {(searchTerm || selectedTech) && (
              <div className="flex items-center justify-center space-x-4">
                {searchTerm && (
                  <span className="px-3 py-1 bg-primary-orange/20 text-primary-orange text-sm rounded-full border border-primary-orange/30">
                    Search: "{searchTerm}"
                  </span>
                )}
                {selectedTech && (
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm rounded-full border border-blue-400/30">
                    Tech: {selectedTech}
                  </span>
                )}
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTech('');
                  }}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Clear all
                </button>
              </div>
            )}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">No projects found</h3>
                <p className="text-gray-400 mb-6">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTech('');
                  }}
                  className="px-6 py-3 bg-primary-orange/20 text-primary-orange rounded-lg hover:bg-primary-orange/30 transition-colors duration-300"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="text-center glass-card p-6">
              <div className="text-3xl font-bold text-primary-orange mb-2">
                {projects.length}
              </div>
              <div className="text-gray-300">Total Projects</div>
            </div>
            <div className="text-center glass-card p-6">
              <div className="text-3xl font-bold text-primary-orange mb-2">
                {allTechnologies.length}
              </div>
              <div className="text-gray-300">Technologies Used</div>
            </div>
            <div className="text-center glass-card p-6">
              <div className="text-3xl font-bold text-primary-orange mb-2">
                {projects.filter(p => p.featured).length}
              </div>
              <div className="text-gray-300">Featured Projects</div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Projects;
