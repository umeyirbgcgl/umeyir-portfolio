import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, index }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Link to={`/blog/${post.id}`}>
      <motion.article
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -5 }}
        className="glass-card p-6 group hover:border-primary-orange/30 transition-all duration-300 cursor-pointer block"
      >
      {/* Post Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-white group-hover:text-primary-orange transition-colors duration-300 line-clamp-2">
          {post.title}
        </h2>

        <p className="text-gray-300 text-sm line-clamp-3">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-primary-orange/10 text-primary-orange text-xs rounded-full border border-primary-orange/20"
            >
              #{tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="px-3 py-1 bg-gray-500/10 text-gray-400 text-xs rounded-full">
              +{post.tags.length - 3} more
            </span>
          )}
        </div>

        {/* Read More */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <motion.button
            whileHover={{ x: 5 }}
            className="flex items-center space-x-2 text-primary-orange hover:text-orange-400 transition-colors duration-300 text-sm font-medium"
          >
            <span>Read more</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
      </motion.article>
    </Link>
  );
};

export default BlogCard;
