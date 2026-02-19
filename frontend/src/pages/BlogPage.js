import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const posts = [
    {
      title: '10 Ways AI Can Transform Your Business in 2026',
      excerpt: 'Discover how artificial intelligence is revolutionizing business operations and customer experiences.',
      date: 'Feb 15, 2026',
      category: 'AI & Automation',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
      readTime: '5 min read'
    },
    {
      title: 'The Ultimate Guide to CRM Implementation',
      excerpt: 'Learn how to successfully implement a CRM system that drives sales and improves customer relationships.',
      date: 'Feb 10, 2026',
      category: 'CRM Solutions',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
      readTime: '7 min read'
    },
    {
      title: 'Modern Web Development Best Practices',
      excerpt: 'Essential practices for building fast, secure, and scalable web applications in 2026.',
      date: 'Feb 5, 2026',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
      readTime: '6 min read'
    },
    {
      title: 'Mobile App Development Trends to Watch',
      excerpt: 'Stay ahead of the curve with these emerging trends in mobile application development.',
      date: 'Jan 28, 2026',
      category: 'Mobile Apps',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c',
      readTime: '4 min read'
    },
    {
      title: 'UI/UX Design Principles for Better Conversion',
      excerpt: 'Master the art of creating user interfaces that convert visitors into customers.',
      date: 'Jan 20, 2026',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
      readTime: '8 min read'
    },
    {
      title: 'Business Process Automation: A Complete Guide',
      excerpt: 'Everything you need to know about automating your business processes for efficiency.',
      date: 'Jan 15, 2026',
      category: 'Automation',
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3',
      readTime: '10 min read'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B1120] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Our Blog</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6 font-['Outfit']">
            Insights & Updates
          </h1>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            Stay updated with the latest trends, tips, and insights in technology and business automation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group"
              data-testid={`blog-post-${index}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-slate-500 text-sm mb-3 space-x-4">
                  <span className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {post.date}
                  </span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 font-['Outfit'] group-hover:text-cyan-400 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <Link to="#" className="flex items-center text-cyan-400 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                  <span>Read More</span>
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;