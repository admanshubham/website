import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, TrendingUp, Zap, Mail, Linkedin, ArrowUpRight, ChevronRight, BookOpen } from 'lucide-react';

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">
            SJ
          </div>
          <span className="text-xl font-bold">Shubham Jha</span>
        </a>
        <div className="hidden md:flex gap-8 items-center">
          <a href="/services" className="text-gray-300 hover:text-white transition">Services</a>
          <a href="/work" className="text-gray-300 hover:text-white transition">Work</a>
          <a href="/resources" className="text-gray-300 hover:text-white transition">Resources</a>
          <a href="/blog" className="text-gray-300 hover:text-white transition">Blog</a>
          <a href="/about" className="text-gray-300 hover:text-white transition">About</a>
          <a href="/contact" className="bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-200 transition flex items-center gap-2">
            Let's Talk <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
};

// Footer Component
const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-xl mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">
                SJ
              </div>
              <span className="text-lg font-semibold">Shubham Jha</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Growth & Performance Marketing Expert helping B2B SaaS and D2C brands build predictable revenue engines.
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/admanshubham/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                <Linkedin size={24} />
              </a>
              <a href="mailto:shubham.jha77@gmail.com" className="text-gray-400 hover:text-white transition">
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-3 text-gray-400">
              <a href="/services" className="block hover:text-white transition">Services</a>
              <a href="/work" className="block hover:text-white transition">Case Studies</a>
              <a href="/resources" className="block hover:text-white transition">Free Tools</a>
              <a href="/blog" className="block hover:text-white transition">Blog</a>
              <a href="/about" className="block hover:text-white transition">About</a>
              <a href="/contact" className="block hover:text-white transition">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Get weekly marketing insights</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={handleSubscribe}
                className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                →
              </button>
            </div>
            {subscribed && (
              <div className="mt-2 text-sm text-green-400">✓ Subscribed!</div>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>© 2025 Shubham Jha. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white transition">Privacy</a>
            <a href="/terms" className="hover:text-white transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Home Page
export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const caseStudies = [
    {
      tag: 'B2B SaaS',
      tagColor: 'purple',
      title: 'CloudGen iPaaS Platform',
      description: 'Global demand generation for enterprise integration platform',
      metrics: [
        { label: 'Pipeline Growth', value: '+35-40%', color: 'green' },
        { label: 'Sales Cycle', value: '11→8mo', color: 'blue' },
        { label: 'Pipeline Value', value: '$900K', color: 'purple' }
      ],
      tags: ['ABM', 'LinkedIn Ads', 'Google Ads', 'Events']
    },
    {
      tag: 'D2C Brand',
      tagColor: 'pink',
      title: "The Woman's Company",
      description: 'Omnichannel performance marketing for women\'s wellness',
      metrics: [
        { label: 'CAC Reduction', value: '-60%', color: 'green' },
        { label: 'CTR Lift', value: '+38%', color: 'blue' },
        { label: 'MoM Growth', value: '+17%', color: 'purple' }
      ],
      tags: ['Meta', 'E-commerce', 'Quick Commerce', 'OOH']
    },
    {
      tag: 'Agency',
      tagColor: 'indigo',
      title: 'Dentsu International',
      description: 'Global paid media for Fortune 500 clients',
      metrics: [
        { label: 'Ad Spend', value: '$4M/mo', color: 'green' },
        { label: 'CPC Cut', value: '-14-18%', color: 'blue' },
        { label: 'Conv. Rate', value: '+10-15%', color: 'purple' }
      ],
      tags: ['Search', 'Display', 'Attribution', 'Analytics']
    }
  ];

  const blogPosts = [
    {
      category: 'B2B Marketing',
      title: 'How to Cut Your B2B Sales Cycle by 3 Months',
      excerpt: 'The exact framework I used to reduce sales cycles from 11 to 8 months at CloudGen...',
      readTime: '8 min read',
      date: 'Jan 15, 2025'
    },
    {
      category: 'Performance Marketing',
      title: 'The CAC Optimization Playbook',
      excerpt: 'How I reduced customer acquisition costs by 60% using these proven tactics...',
      readTime: '6 min read',
      date: 'Jan 12, 2025'
    },
    {
      category: 'ABM Strategy',
      title: 'ABM for High-ACV SaaS: A Complete Guide',
      excerpt: 'Everything you need to know about running ABM campaigns for $300K+ deals...',
      readTime: '10 min read',
      date: 'Jan 8, 2025'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Gradient Orb Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-full blur-3xl"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: 'all 0.3s ease-out'
          }}
        />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/20 to-orange-600/20 rounded-full blur-3xl" />
      </div>

      <Navigation />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-sm text-gray-300">Available for select projects</span>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-bold mb-8 leading-none">
            <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Growth isn't
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              guesswork
            </span>
          </h1>
          
          <p className="text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
            I turn marketing chaos into predictable revenue engines. 
            <span className="text-white"> 8+ years building growth systems</span> that scale for B2B SaaS and D2C brands.
          </p>

          <div className="flex gap-4 mb-16">
            <a href="/contact" className="group bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition flex items-center gap-2">
              Let's Talk Growth
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/work" className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/5 transition">
              See Results
            </a>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="border-l-2 border-purple-500 pl-4">
              <div className="text-4xl font-bold mb-1">35-40%</div>
              <div className="text-sm text-gray-400">Pipeline Growth</div>
            </div>
            <div className="border-l-2 border-pink-500 pl-4">
              <div className="text-4xl font-bold mb-1">60%</div>
              <div className="text-sm text-gray-400">CAC Reduction</div>
            </div>
            <div className="border-l-2 border-orange-500 pl-4">
              <div className="text-4xl font-bold mb-1">$4M+</div>
              <div className="text-sm text-gray-400">Ad Spend Managed</div>
            </div>
            <div className="border-l-2 border-indigo-500 pl-4">
              <div className="text-4xl font-bold mb-1">8+ yrs</div>
              <div className="text-sm text-gray-400">Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-5xl font-bold mb-4">Featured Work</h2>
            <p className="text-xl text-gray-400">Real campaigns. Real numbers.</p>
          </div>
          <a href="/work" className="text-purple-400 hover:text-purple-300 transition flex items-center gap-2">
            View All <ChevronRight size={20} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study, idx) => (
            <a 
              key={idx}
              href="/work"
              className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`bg-${study.tagColor}-500/20 px-4 py-2 rounded-full text-sm font-semibold text-${study.tagColor}-300`}>
                  {study.tag}
                </div>
                <ArrowUpRight className="text-gray-400 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{study.title}</h3>
              <p className="text-gray-400 mb-8 text-sm">{study.description}</p>

              <div className="space-y-4 mb-8">
                {study.metrics.map((metric, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">{metric.label}</span>
                    <span className={`text-xl font-bold text-${metric.color}-400`}>{metric.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag, i) => (
                  <span key={i} className="bg-white/5 px-3 py-1 rounded-full text-xs">{tag}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-5xl font-bold mb-4">Latest Insights</h2>
            <p className="text-xl text-gray-400">Tactical marketing advice that actually works</p>
          </div>
          <a href="/blog" className="text-purple-400 hover:text-purple-300 transition flex items-center gap-2">
            View All Posts <ChevronRight size={20} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <a
              key={idx}
              href="/blog"
              className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500">{post.date}</span>
              </div>
              
              <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition">{post.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{post.excerpt}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{post.readTime}</span>
                <ArrowRight size={16} className="text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-16 text-center backdrop-blur-sm">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Ready to Build Your
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Growth Engine?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            I work with a select number of clients who are serious about growth. If that's you, let's talk.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2"
            >
              Book a Call
              <ArrowRight size={20} />
            </a>
            <a 
              href="/services" 
              className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/5 transition flex items-center justify-center gap-2"
            >
              View Services
              <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}