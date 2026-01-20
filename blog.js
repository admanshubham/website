// pages/blog/index.js - Blog Listing Page
import React, { useState } from 'react';
import { ArrowRight, Search, Calendar, Clock } from 'lucide-react';

const Navigation = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
    <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
      <a href="/" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">SJ</div>
        <span className="text-xl font-bold">Shubham Jha</span>
      </a>
      <div className="hidden md:flex gap-8 items-center">
        <a href="/services" className="text-gray-300 hover:text-white transition">Services</a>
        <a href="/work" className="text-gray-300 hover:text-white transition">Work</a>
        <a href="/resources" className="text-gray-300 hover:text-white transition">Resources</a>
        <a href="/blog" className="text-white font-semibold">Blog</a>
        <a href="/about" className="text-gray-300 hover:text-white transition">About</a>
        <a href="/contact" className="bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-200 transition flex items-center gap-2">
          Let's Talk <ArrowRight size={16} />
        </a>
      </div>
    </div>
  </nav>
);

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const blogPosts = [
    {
      slug: 'how-to-cut-b2b-sales-cycle',
      title: 'How to Cut Your B2B Sales Cycle by 3 Months',
      excerpt: 'The exact framework I used to reduce sales cycles from 11 to 8 months at CloudGen. No fluff, just the tactics that actually moved the needle.',
      category: 'B2B Marketing',
      date: 'Jan 15, 2025',
      readTime: '8 min read',
      featured: true
    },
    {
      slug: 'cac-optimization-playbook',
      title: 'The CAC Optimization Playbook',
      excerpt: 'How I reduced customer acquisition costs by 60% using precision audience targeting and funnel optimization. Here\'s the complete breakdown.',
      category: 'Performance Marketing',
      date: 'Jan 12, 2025',
      readTime: '6 min read',
      featured: true
    },
    {
      slug: 'abm-for-high-acv-saas',
      title: 'ABM for High-ACV SaaS: A Complete Guide',
      excerpt: 'Everything you need to know about running ABM campaigns for $300K+ deals. From account selection to multi-touch attribution.',
      category: 'ABM Strategy',
      date: 'Jan 8, 2025',
      readTime: '10 min read',
      featured: true
    },
    {
      slug: 'linkedin-ads-mistakes',
      title: '5 LinkedIn Ads Mistakes Burning Your Budget',
      excerpt: 'After spending millions on LinkedIn ads, these are the mistakes I see B2B marketers make over and over again.',
      category: 'Paid Media',
      date: 'Jan 5, 2025',
      readTime: '7 min read',
      featured: false
    },
    {
      slug: 'attribution-modeling-guide',
      title: 'Multi-Touch Attribution: The Practical Guide',
      excerpt: 'Attribution is messy. Here\'s how to set up a model that actually helps you make better budget decisions.',
      category: 'Analytics',
      date: 'Jan 1, 2025',
      readTime: '9 min read',
      featured: false
    },
    {
      slug: 'demand-gen-vs-lead-gen',
      title: 'Demand Gen vs Lead Gen: What Actually Works',
      excerpt: 'The difference between demand generation and lead generation, and why most B2B companies are doing it wrong.',
      category: 'B2B Marketing',
      date: 'Dec 28, 2024',
      readTime: '5 min read',
      featured: false
    }
  ];

  const categories = ['all', 'B2B Marketing', 'Performance Marketing', 'ABM Strategy', 'Paid Media', 'Analytics'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/20 to-orange-600/20 rounded-full blur-3xl" />
      </div>

      <Navigation />

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Marketing Insights
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              That Work
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Real tactics, frameworks, and lessons from 8+ years of driving growth for B2B SaaS and D2C brands. No theory, just what actually works.
          </p>

          {/* Search */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-4 focus:outline-none focus:border-purple-500 transition"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
        <div className="flex gap-4 overflow-x-auto pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {cat === 'all' ? 'All Articles' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'all' && !searchQuery && (
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold mb-8">Featured Articles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20"></div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition">{post.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{post.readTime}</span>
                    <ArrowRight size={16} className="text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
          {searchQuery ? `Search Results (${filteredPosts.length})` : 'All Articles'}
        </h2>
        <div className="space-y-8">
          {filteredPosts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-start justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition">{post.title}</h3>
                  <p className="text-gray-400">{post.excerpt}</p>
                </div>
                <ArrowRight size={24} className="text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0 mt-2" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-16 text-center">
          <h2 className="text-5xl font-bold mb-6">Never Miss an Update</h2>
          <p className="text-xl text-gray-300 mb-8">
            Get weekly marketing insights delivered to your inbox. Unsubscribe anytime.
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-black/60 border border-white/20 rounded-full px-6 py-4 focus:outline-none focus:border-purple-500"
            />
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-xl mt-32">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center text-sm text-gray-500">© 2025 Shubham Jha. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}


// pages/blog/[slug].js - Individual Blog Post Page
// This would be the template for individual blog posts
// In Next.js, you'd fetch the actual post content based on the slug parameter