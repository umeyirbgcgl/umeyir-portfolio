import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass-card p-6 group hover:border-primary-orange/30 transition-all duration-300"
    >
      {/* Project Image Placeholder */}
      <div className="w-full h-48 bg-gradient-to-br from-primary-orange/20 to-orange-400/20 rounded-lg mb-4 overflow-hidden">
        {project.imageUrl ? (
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-4xl font-mono text-primary-orange/50">
              {project.title.charAt(0)}
            </div>
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-primary-orange transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-300 text-sm mt-2 line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-primary-orange/10 text-primary-orange text-xs rounded-full border border-primary-orange/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="flex space-x-3">
            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors duration-300 text-sm"
              >
                <Github className="w-4 h-4" />
                <span>Code</span>
              </motion.a>
            )}
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-3 py-2 bg-primary-orange/10 hover:bg-primary-orange/20 text-primary-orange rounded-lg transition-colors duration-300 text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </motion.a>
            )}
          </div>
          
          {project.featured && (
            <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full border border-yellow-400/30">
              Featured
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
