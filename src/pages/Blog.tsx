import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Tag } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import BlogCard from '../components/BlogCard';
import SEO from '../components/SEO';

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  // Get all unique tags
  const allTags = Array.from(
    new Set(blogPosts.flatMap(post => post.tags))
  ).sort();

  // Filter published posts based on search and tag filter
  const filteredPosts = blogPosts
    .filter(post => post.published)
    .filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTag = !selectedTag || post.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <SEO 
        title="Blog"
        description="Read my latest blog posts about software development, AI, IoT, and technology insights."
        keywords="blog, software development, AI, IoT, programming tutorials, tech insights"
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
              Tech <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Insights, tutorials, and thoughts on software development, artificial intelligence, 
              IoT, and the latest technology trends. Join me on this journey of continuous learning.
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
                placeholder="Search blog posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-orange/50 transition-colors duration-300"
              />
            </div>

            {/* Tag Filter */}
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setSelectedTag('')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  !selectedTag
                    ? 'bg-primary-orange text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                All Posts
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 flex items-center space-x-1 ${
                    selectedTag === tag
                      ? 'bg-primary-orange text-white'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <Tag className="w-3 h-3" />
                  <span>{tag}</span>
                </button>
              ))}
            </div>

            {/* Active Filters */}
            {searchTerm && (
              <div className="flex items-center justify-center space-x-4">
                <span className="px-3 py-1 bg-primary-orange/20 text-primary-orange text-sm rounded-full border border-primary-orange/30">
                  Search: "{searchTerm}"
                </span>
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Clear search
                </button>
              </div>
            )}
          </motion.div>

          {/* Blog Posts Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <BlogCard key={post.id} post={post} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">No blog posts found</h3>
                <p className="text-gray-400 mb-6">
                  Try adjusting your search terms or selecting a different tag.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTag('');
                  }}
                  className="px-6 py-3 bg-primary-orange/20 text-primary-orange rounded-lg hover:bg-primary-orange/30 transition-colors duration-300"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>

          {/* Blog Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="text-center glass-card p-6">
              <div className="text-3xl font-bold text-primary-orange mb-2">
                {blogPosts.filter(p => p.published).length}
              </div>
              <div className="text-gray-300">Published Posts</div>
            </div>
            <div className="text-center glass-card p-6">
              <div className="text-3xl font-bold text-primary-orange mb-2">
                {allTags.length}
              </div>
              <div className="text-gray-300">Categories</div>
            </div>
            <div className="text-center glass-card p-6">
              <div className="text-3xl font-bold text-primary-orange mb-2">
                {Math.round(
                  blogPosts
                    .filter(p => p.published)
                    .reduce((acc, post) => acc + post.readTime, 0) /
                  blogPosts.filter(p => p.published).length
                )}
              </div>
              <div className="text-gray-300">Avg. Read Time (min)</div>
            </div>
          </motion.div>

          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 text-center glass-card p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Stay Updated
            </h3>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              Get notified when I publish new blog posts about technology, development, and innovation.
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-orange/50 transition-colors duration-300"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-primary-orange to-orange-400 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary-orange/25 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Blog;
