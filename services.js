import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Target, TrendingUp, Zap, Sparkles, X } from 'lucide-react';

const Navigation = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
    <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
      <a href="/" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">
          SJ
        </div>
        <span className="text-xl font-bold">Shubham Jha</span>
      </a>
      <div className="hidden md:flex gap-8 items-center">
        <a href="/services" className="text-white font-semibold">Services</a>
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

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-3 text-gray-400">
              <a href="/services" className="block hover:text-white transition">Services</a>
              <a href="/work" className="block hover:text-white transition">Case Studies</a>
              <a href="/resources" className="block hover:text-white transition">Free Tools</a>
              <a href="/blog" className="block hover:text-white transition">Blog</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Weekly marketing insights</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm"
              />
              <button onClick={() => {setSubscribed(true); setEmail('');}} className="bg-purple-600 px-4 py-2 rounded-lg">→</button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © 2025 Shubham Jha. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default function ServicesPage() {
  const [selectedTier, setSelectedTier] = useState(null);

  const services = [
    {
      id: 'quick-wins',
      icon: Target,
      iconBg: 'bg-blue-500/20',
      iconColor: 'text-blue-400',
      name: 'Quick Wins',
      price: '₹15,000 - ₹25,000',
      duration: 'One-time engagement',
      description: 'Perfect for startups and growing companies that need expert guidance to fix immediate marketing challenges.',
      features: [
        'Complete Marketing Audit (paid channels, funnel, attribution)',
        'CAC Optimization Review with actionable recommendations',
        '2-hour deep-dive strategy session',
        'Documented action plan with prioritized next steps',
        'Competitive analysis and benchmark report',
        'Channel mix recommendations',
        'Quick-win opportunities identified',
        '30-day email support for clarifications'
      ],
      ideal: [
        'Early-stage startups validating PMF',
        'Marketing teams needing expert validation',
        'Companies switching strategies',
        'New marketing hires ramping up'
      ],
      deliverables: [
        'Marketing audit report (15-20 pages)',
        'CAC analysis spreadsheet',
        'Strategy presentation deck',
        'Action plan document',
        'Recording of strategy session'
      ]
    },
    {
      id: 'strategic-advisory',
      icon: TrendingUp,
      iconBg: 'bg-purple-500/20',
      iconColor: 'text-purple-400',
      name: 'Strategic Advisory',
      price: '₹50,000 - ₹80,000/month',
      duration: 'Monthly retainer (3-month minimum)',
      description: 'For growth-stage companies ready to build sustainable, scalable marketing systems with ongoing strategic guidance.',
      popular: true,
      features: [
        'Ongoing strategy development and optimization',
        'Performance marketing setup across key channels',
        'ABM program design and implementation',
        'Campaign planning and launch support',
        'Monthly performance review and optimization',
        '2 strategy calls per month (60 mins each)',
        'Unlimited async support via Slack/Email',
        'Monthly reporting with insights and recommendations',
        'Ad creative and messaging review',
        'Landing page and funnel optimization',
        'Team training and knowledge transfer'
      ],
      ideal: [
        'Series A/B companies scaling revenue',
        'Companies with $50K+ monthly marketing budget',
        'Teams needing strategic leadership',
        'Organizations building marketing function'
      ],
      deliverables: [
        'Monthly strategy report',
        'Campaign performance dashboards',
        'Optimization recommendations',
        'Meeting recordings and notes',
        'Custom playbooks and frameworks'
      ]
    },
    {
      id: 'done-with-you',
      icon: Zap,
      iconBg: 'bg-pink-500/20',
      iconColor: 'text-pink-400',
      name: 'Done-With-You',
      price: '₹1.5L - ₹3L/month',
      duration: 'Monthly retainer (6-month minimum)',
      description: 'Comprehensive growth partnership where I become an extension of your team, handling strategy AND execution.',
      features: [
        'Full-scale demand generation management',
        'Campaign strategy, execution, and optimization',
        'Ad account management (LinkedIn, Google, Meta)',
        'Landing page creation and A/B testing',
        'Email marketing and automation setup',
        'Analytics implementation and tracking',
        'Weekly strategy calls (60 mins)',
        'Daily Slack/Email communication',
        'Team training and upskilling',
        'Hire and manage contractors/agencies as needed',
        'Present to leadership/board on marketing performance',
        'Build and document growth playbooks'
      ],
      ideal: [
        'Series B+ companies with aggressive growth targets',
        'Companies with $100K+ monthly ad spend',
        'Organizations needing fractional CMO',
        'Teams lacking in-house marketing expertise'
      ],
      deliverables: [
        'Weekly performance reports',
        'Real-time dashboard access',
        'Campaign builds and optimizations',
        'Creative assets and copy',
        'Monthly business reviews',
        'Quarterly strategy presentations',
        'Complete marketing documentation'
      ]
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery Call',
      description: 'We discuss your business, goals, challenges, and see if we\'re a good fit.'
    },
    {
      step: '02',
      title: 'Audit & Analysis',
      description: 'I dive deep into your current marketing, competitors, and opportunities.'
    },
    {
      step: '03',
      title: 'Strategy Presentation',
      description: 'I present a custom growth plan tailored to your business and goals.'
    },
    {
      step: '04',
      title: 'Execution',
      description: 'We implement the plan, track results, and optimize continuously.'
    }
  ];

  const faqs = [
    {
      q: 'How do I know which service tier is right for me?',
      a: 'Book a free 30-minute call and I\'ll help you assess your needs. Generally: Quick Wins for immediate problems, Strategic Advisory for ongoing guidance, Done-With-You for full execution.'
    },
    {
      q: 'Do you work with agencies or only direct clients?',
      a: 'I work with both. For agencies, I typically provide white-label strategic consulting or help with specific client challenges.'
    },
    {
      q: 'What industries do you specialize in?',
      a: 'Primarily B2B SaaS (especially high-ACV platforms) and D2C e-commerce. I\'ve also worked with real estate, FMCG, and professional services.'
    },
    {
      q: 'Can you guarantee specific results?',
      a: 'I don\'t guarantee specific numbers because marketing depends on many factors. However, I do guarantee you\'ll get proven frameworks, honest feedback, and my full commitment to your success.'
    },
    {
      q: 'Do you take equity or only cash?',
      a: 'I\'m open to discussing equity + cash arrangements for the right early-stage startups, particularly in the Done-With-You tier.'
    },
    {
      q: 'How quickly can we get started?',
      a: 'Typically within 1-2 weeks of our first call, depending on my current client load and the scope of work.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/20 to-orange-600/20 rounded-full blur-3xl" />
      </div>

      <Navigation />

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-sm">Transparent Pricing, No Hidden Fees</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Services Built for
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Real Growth
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Whether you need a strategic reset, ongoing guidance, or full execution—I've got a solution that fits where you are and where you want to go.
          </p>
        </div>
      </section>

      {/* Service Tiers */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`relative bg-gradient-to-br from-white/5 to-white/0 border rounded-3xl p-8 transition-all duration-300 ${
                  service.popular
                    ? 'border-purple-500/50 md:scale-105'
                    : 'border-white/10 hover:border-purple-500/30'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </div>
                )}
                
                <div className={`${service.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={service.iconColor} size={32} />
                </div>
                
                <h3 className="text-3xl font-bold mb-2">{service.name}</h3>
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {service.price}
                </div>
                <div className="text-sm text-gray-400 mb-6">{service.duration}</div>
                
                <p className="text-gray-300 mb-8">{service.description}</p>
                
                <button
                  onClick={() => setSelectedTier(service)}
                  className={`w-full py-3 rounded-xl font-semibold transition mb-8 ${
                    service.popular
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  View Details
                </button>
                
                <div className="space-y-3">
                  <div className="font-semibold mb-2 text-sm text-gray-400">Key Features:</div>
                  {service.features.slice(0, 5).map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="text-green-400 mt-0.5 flex-shrink-0" size={16} />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                  {service.features.length > 5 && (
                    <button
                      onClick={() => setSelectedTier(service)}
                      className="text-purple-400 text-sm hover:text-purple-300 transition"
                    >
                      + {service.features.length - 5} more features
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">How We Work Together</h2>
          <p className="text-xl text-gray-400">A proven process for predictable results</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {process.map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                {item.step}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition">
              <h3 className="text-xl font-bold mb-3">{faq.q}</h3>
              <p className="text-gray-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-16 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Book a free 30-minute call to discuss your goals and find the right fit.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Book Your Free Call
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Modal */}
      {selectedTier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedTier(null)}>
          <div className="bg-gray-900 border border-white/10 rounded-3xl max-w-4xl max-h-[90vh] overflow-y-auto p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-4xl font-bold mb-2">{selectedTier.name}</h2>
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {selectedTier.price}
                </div>
              </div>
              <button onClick={() => setSelectedTier(null)} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <p className="text-gray-300 mb-8 text-lg">{selectedTier.description}</p>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4">All Features</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {selectedTier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={18} />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Ideal For</h3>
                <div className="space-y-2">
                  {selectedTier.ideal.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Deliverables</h3>
                <div className="space-y-2">
                  {selectedTier.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <a
                href="/contact"
                className="w-full block text-center bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition"
              >
                Get Started with {selectedTier.name}
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}