import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Tag, Share2 } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import MarkdownRenderer from '../components/MarkdownRenderer';
import SEO from '../components/SEO';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id && p.published);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const sharePost = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <>
      <SEO 
        title={post.title}
        description={post.excerpt}
        keywords={post.tags.join(', ')}
        type="article"
      />
      <div className="min-h-screen bg-gradient-to-br from-primary-dark via-gray-900 to-primary-dark tech-grid pt-24">
        <div className="container mx-auto px-4 py-12">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <button
              onClick={() => window.history.back()}
              className="flex items-center space-x-2 text-gray-400 hover:text-primary-orange transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Blog</span>
            </button>
          </motion.div>

          {/* Article Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-gray-400 mb-6">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime} min read</span>
              </div>
              <button
                onClick={sharePost}
                className="flex items-center space-x-2 hover:text-primary-orange transition-colors duration-300"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center space-x-1 px-3 py-1 bg-primary-orange/10 text-primary-orange text-sm rounded-full border border-primary-orange/20"
                >
                  <Tag className="w-3 h-3" />
                  <span>#{tag}</span>
                </span>
              ))}
            </div>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {post.excerpt}
            </p>
          </motion.header>

          {/* Article Content */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-card p-8 md:p-12">
              <MarkdownRenderer content={post.content} />
            </div>
          </motion.article>

          {/* Author Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 max-w-4xl mx-auto"
          >
            <div className="glass-card p-8">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-orange to-orange-400 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">UB</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    Umeyir Bağcıoğlu
                  </h3>
                  <p className="text-gray-300 mb-4">
                    Software Developer | AI Enthusiast | IoT Explorer
                  </p>
                  <p className="text-gray-400 text-sm">
                    Passionate about creating innovative solutions that bridge the gap between 
                    artificial intelligence, web technologies, and the Internet of Things.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Related Posts */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 max-w-4xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-white mb-8 text-center">
              More Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts
                .filter(p => p.published && p.id !== post.id)
                .slice(0, 2)
                .map((relatedPost) => (
                  <a
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.id}`}
                    className="glass-card p-6 hover:border-primary-orange/30 transition-all duration-300 group"
                  >
                    <h3 className="text-lg font-bold text-white group-hover:text-primary-orange transition-colors duration-300 mb-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{formatDate(relatedPost.date)}</span>
                      <span>{relatedPost.readTime} min read</span>
                    </div>
                  </a>
                ))}
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default BlogPost;
