import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Filter, TrendingUp, Users, DollarSign, Clock } from 'lucide-react';

const Navigation = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
    <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
      <a href="/" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">SJ</div>
        <span className="text-xl font-bold">Shubham Jha</span>
      </a>
      <div className="hidden md:flex gap-8 items-center">
        <a href="/services" className="text-gray-300 hover:text-white transition">Services</a>
        <a href="/work" className="text-white font-semibold">Work</a>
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

const Footer = () => (
  <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-xl mt-32">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center text-sm text-gray-500">© 2025 Shubham Jha. All rights reserved.</div>
    </div>
  </footer>
);

export default function WorkPage() {
  const [filter, setFilter] = useState('all');
  const [selectedCase, setSelectedCase] = useState(null);

  const caseStudies = [
    {
      id: 1,
      category: 'B2B SaaS',
      categoryColor: 'purple',
      company: 'CloudGen Systems',
      title: 'Scaling Global Demand Gen for Enterprise iPaaS Platform',
      duration: 'May 2023 - July 2025',
      challenge: 'CloudGen needed to establish demand generation in new international markets (US, UK, EU, Middle East, Singapore) while maintaining efficiency across a long sales cycle (11+ months) for high-ACV deals ($300K-$700K).',
      solution: 'Built a comprehensive demand gen engine combining paid channels (LinkedIn, Google), ABM motions for enterprise accounts, and event marketing at flagship conferences. Implemented tight sales-marketing alignment and post-demo nurture sequences.',
      results: [
        { metric: 'Pipeline Growth', value: '35-40%', description: 'Increase in marketing-sourced pipeline over 18 months' },
        { metric: 'Sales Cycle', value: '11→8 months', description: 'Average deal cycle reduction through better nurture' },
        { metric: 'Qualified Pipeline', value: '$900K', description: 'Generated from 4-month LinkedIn + Google pilot' },
        { metric: 'Event ROI', value: 'Double-digit', description: 'Sales-accepted opportunities from each major event' }
      ],
      channels: ['LinkedIn Ads', 'Google Ads', 'ABM', 'Event Marketing', 'Email Nurture'],
      budget: '$80K-$100K/month',
      highlights: [
        'Managed ~$80K-$100K monthly budgets across 5 regions',
        'Orchestrated ABM plays with SDRs/AEs for mid-market and enterprise',
        'Executed expo marketing at GITEX, KubeCon, AWS re:Invent',
        'Built custom landing pages and post-demo nurture tracks',
        'Shortened sales cycle by 27% through tighter handoffs'
      ]
    },
    {
      id: 2,
      category: 'D2C E-commerce',
      categoryColor: 'pink',
      company: "The Woman's Company",
      title: 'Omnichannel Growth for Women\'s Wellness Brand',
      duration: 'Jun 2022 - May 2023',
      challenge: 'TWC needed to scale profitably across both digital and offline channels while competing in the crowded women\'s hygiene and wellness space. High CAC and inefficient channel mix were limiting growth.',
      solution: 'Implemented integrated omnichannel strategy blending performance marketing (Meta, Google, e-commerce, Quick Commerce) with brand channels (OOH, retail activations). Established structured testing frameworks and precision audience targeting.',
      results: [
        { metric: 'CAC Reduction', value: '60%', description: 'Total reduction over 10 months (26% in first 3 months, 34% in next 7)' },
        { metric: 'CTR Improvement', value: '+38%', description: 'Lift through creative and performance testing' },
        { metric: 'MoM Sales Growth', value: '+17%', description: 'Sustained website sales growth month-over-month' },
        { metric: 'Budget Managed', value: '₹45-60L/mo', description: 'Across digital and offline channels' }
      ],
      channels: ['Meta Ads', 'Google Ads', 'E-commerce Platforms', 'Quick Commerce', 'OOH', 'Retail'],
      budget: '₹45-60L/month',
      highlights: [
        'Owned integrated online and offline marketing budgets',
        'Directed creative and performance testing frameworks',
        'Drove 60% total CAC reduction through audience architecture',
        'Launched Quick Commerce channel strategy',
        'Managed retail activation campaigns'
      ]
    },
    {
      id: 3,
      category: 'Agency',
      categoryColor: 'indigo',
      company: 'Paragon Digital Services (Dentsu International)',
      title: 'Global Paid Media Operations for Fortune 500 Clients',
      duration: 'Dec 2020 - Dec 2021',
      challenge: 'Managing massive ad spend across 20+ markets for diverse clients (GM Canada, Jimmy Choo UK, Microsoft Xbox) while maintaining efficiency, accountability, and consistent performance improvements.',
      solution: 'Established centralized campaign governance frameworks, implemented robust tracking architecture, and built unified reporting dashboards. Optimized bidding strategies and audience segmentation across accounts.',
      results: [
        { metric: 'Ad Spend Managed', value: '~$4M/month', description: 'Across EMEA and North America' },
        { metric: 'CPC Reduction', value: '14-18%', description: 'Across multiple accounts' },
        { metric: 'Conversion Rate', value: '+10-15%', description: 'Through improved tracking and optimization' },
        { metric: 'Client Investment', value: '+8-12%', description: 'Growth driven by performance confidence' }
      ],
      channels: ['Google Search', 'Google Display', 'Programmatic', 'YouTube'],
      budget: '~$4M/month',
      highlights: [
        'Directed global search and display portfolios',
        'Optimized campaign governance and performance frameworks',
        'Enhanced campaign tagging and UTM governance',
        'Built Excel and Power BI dashboards for 20+ markets',
        'Provided unified performance visibility for quarterly decisions'
      ]
    },
    {
      id: 4,
      category: 'Real Estate',
      categoryColor: 'orange',
      company: 'Beyond Walls (K2V2 Technologies)',
      title: 'Performance Marketing for Premium Real Estate Brands',
      duration: 'Jan 2022 - Jun 2022',
      challenge: 'Premium real estate developers (Mahindra Lifespaces, DLF, Kolte Patil) needed stronger qualified-lead pipelines and local market visibility in competitive metros.',
      solution: 'Orchestrated integrated digital and offline campaigns aligned to local market dynamics. Directed 22-member cross-functional team to establish KPI frameworks and accelerate campaign delivery.',
      results: [
        { metric: 'Team Led', value: '22 members', description: 'Across creative, media, and analytics' },
        { metric: 'Lead Quality', value: 'Improved', description: 'Stronger qualified-lead pipeline' },
        { metric: 'Market Visibility', value: 'Enhanced', description: 'Across target local markets' },
        { metric: 'Delivery Speed', value: 'Accelerated', description: 'Streamlined campaign execution' }
      ],
      channels: ['Google Ads', 'Facebook/Instagram', 'Programmatic Display', 'OOH', 'Print'],
      budget: 'Varied by project',
      highlights: [
        'Managed campaigns for Mahindra Lifespaces, DLF, Kolte Patil',
        'Aligned digital and offline channels for maximum impact',
        'Led 22-person cross-functional team',
        'Established streamlined KPI frameworks',
        'Elevated creative alignment standards'
      ]
    },
    {
      id: 5,
      category: 'E-learning & FMCG',
      categoryColor: 'blue',
      company: 'WhatTheHell? / WNS Global Services',
      title: 'Early Career Growth Marketing Experience',
      duration: 'Sep 2016 - Dec 2020',
      challenge: 'Building foundational expertise across diverse clients and industries while managing large account portfolios and driving measurable performance improvements.',
      solution: 'Advanced from associate to manager by developing end-to-end expertise across Google Ads, Meta Ads, SEO, lifecycle marketing, and creative strategy. Managed 100+ accounts for North American clients.',
      results: [
        { metric: 'Accounts Managed', value: '100+', description: 'Google Ads accounts for NA clients' },
        { metric: 'Media Efficiency', value: '+15%', description: 'Reduction in media inefficiencies' },
        { metric: 'ROI Improvement', value: 'Significant', description: 'Through optimized bidding and segmentation' },
        { metric: 'Repeat Purchases', value: '+20%', description: 'For retail clients through funnel optimization' }
      ],
      channels: ['Google Ads', 'Meta Ads', 'SEO', 'Email Marketing', 'Display'],
      budget: 'Varied by client',
      highlights: [
        'Advanced from associate to manager role',
        'Developed expertise in education, FMCG, retail sectors',
        'Managed 100+ Google Ads accounts',
        'Optimized conversion funnels and retargeting',
        'Implemented growth and retention initiatives'
      ]
    }
  ];

  const filteredCases = filter === 'all' 
    ? caseStudies 
    : caseStudies.filter(c => c.category === filter);

  const categories = ['all', 'B2B SaaS', 'D2C E-commerce', 'Agency', 'Real Estate', 'E-learning & FMCG'];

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
              Case Studies &
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Real Results
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Every number below is real. Every challenge was messy. Every solution was custom. This is what growth looks like when you stop guessing and start building systems.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <TrendingUp className="text-purple-400 mb-2" size={24} />
            <div className="text-3xl font-bold mb-1">$5M+</div>
            <div className="text-sm text-gray-400">Total Ad Spend Managed</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <Users className="text-pink-400 mb-2" size={24} />
            <div className="text-3xl font-bold mb-1">100+</div>
            <div className="text-sm text-gray-400">Campaigns Executed</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <DollarSign className="text-orange-400 mb-2" size={24} />
            <div className="text-3xl font-bold mb-1">60%</div>
            <div className="text-sm text-gray-400">Best CAC Reduction</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <Clock className="text-blue-400 mb-2" size={24} />
            <div className="text-3xl font-bold mb-1">8+ yrs</div>
            <div className="text-sm text-gray-400">Experience</div>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center gap-4 overflow-x-auto pb-4">
          <Filter size={20} className="text-gray-400 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                filter === cat
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {cat === 'all' ? 'All Work' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="space-y-8">
          {filteredCases.map((study) => (
            <div
              key={study.id}
              onClick={() => setSelectedCase(study)}
              className="group bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all cursor-pointer"
            >
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-4 mb-4">
                    <span className={`bg-${study.categoryColor}-500/20 text-${study.categoryColor}-300 px-4 py-2 rounded-full text-sm font-semibold`}>
                      {study.category}
                    </span>
                    <span className="text-gray-500 text-sm">{study.duration}</span>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-2 group-hover:text-purple-400 transition">{study.company}</h3>
                  <p className="text-xl text-gray-300 mb-6">{study.title}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {study.channels.map((channel, idx) => (
                      <span key={idx} className="bg-white/5 px-3 py-1 rounded-full text-xs text-gray-400">
                        {channel}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-purple-400 font-semibold">
                    View Full Case Study
                    <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                </div>

                <div className="space-y-4">
                  {study.results.slice(0, 3).map((result, idx) => (
                    <div key={idx} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                      <div className="text-2xl font-bold mb-1 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                        {result.value}
                      </div>
                      <div className="text-sm font-semibold mb-1">{result.metric}</div>
                      <div className="text-xs text-gray-500">{result.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-16 text-center">
          <h2 className="text-5xl font-bold mb-6">Want Results Like These?</h2>
          <p className="text-xl text-gray-300 mb-8">Let's build your growth engine together.</p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition">
            Book a Free Call <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm overflow-y-auto" onClick={() => setSelectedCase(null)}>
          <div className="bg-gray-900 border border-white/10 rounded-3xl max-w-5xl w-full my-8 p-8" onClick={(e) => e.stopPropagation()}>
            <div className="mb-8">
              <span className={`bg-${selectedCase.categoryColor}-500/20 text-${selectedCase.categoryColor}-300 px-4 py-2 rounded-full text-sm font-semibold`}>
                {selectedCase.category}
              </span>
              <h2 className="text-4xl font-bold mt-4 mb-2">{selectedCase.company}</h2>
              <p className="text-xl text-gray-300 mb-4">{selectedCase.title}</p>
              <div className="text-gray-500">{selectedCase.duration} • {selectedCase.budget}</div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
                <p className="text-gray-300 leading-relaxed">{selectedCase.challenge}</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">The Solution</h3>
                <p className="text-gray-300 leading-relaxed mb-4">{selectedCase.solution}</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {selectedCase.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-gray-300">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">The Results</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedCase.results.map((result, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                      <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                        {result.value}
                      </div>
                      <div className="font-semibold mb-2">{result.metric}</div>
                      <div className="text-sm text-gray-400">{result.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Channels Used</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedCase.channels.map((channel, idx) => (
                    <span key={idx} className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm">
                      {channel}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 flex gap-4">
              <a href="/contact" className="flex-1 text-center bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition">
                Let's Work Together
              </a>
              <button onClick={() => setSelectedCase(null)} className="px-8 py-4 bg-white/10 rounded-full font-semibold hover:bg-white/20 transition">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}