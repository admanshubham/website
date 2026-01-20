import React, { useState } from 'react';
import { ArrowRight, Calculator, TrendingUp, Target, PieChart, FileText, Download, Zap, Mail } from 'lucide-react';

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
        <a href="/resources" className="text-white font-semibold">Resources</a>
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

export default function ResourcesPage() {
  const [email, setEmail] = useState('');
  const [downloadingTool, setDownloadingTool] = useState(null);

  const handleDownload = (toolName) => {
    if (!email) {
      alert('Please enter your email to download');
      return;
    }
    setDownloadingTool(toolName);
    setTimeout(() => {
      setDownloadingTool(null);
      alert(`${toolName} will be sent to ${email}`);
      setEmail('');
    }, 1500);
  };

  const tools = [
    {
      id: 'cac-calculator',
      name: 'CAC Calculator',
      icon: Calculator,
      iconColor: 'text-purple-400',
      iconBg: 'bg-purple-500/20',
      description: 'Calculate your Customer Acquisition Cost across all channels with industry benchmarks',
      features: ['Multi-channel CAC calculation', 'Industry benchmark comparison', 'LTV:CAC ratio analyzer', 'Month-over-month trends'],
      format: 'Google Sheets',
      comingSoon: false
    },
    {
      id: 'roi-analyzer',
      name: 'Marketing ROI Analyzer',
      icon: TrendingUp,
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/20',
      description: 'Track and optimize your marketing ROI with attribution modeling',
      features: ['Channel-wise ROI tracking', 'Attribution modeling', 'Budget allocation optimizer', 'Performance forecasting'],
      format: 'Google Sheets',
      comingSoon: false
    },
    {
      id: 'budget-allocator',
      name: 'Budget Allocator',
      icon: PieChart,
      iconColor: 'text-pink-400',
      iconBg: 'bg-pink-500/20',
      description: 'Optimize your marketing budget across channels based on funnel stage and performance',
      features: ['Funnel stage allocation', 'Channel mix optimizer', 'Scenario planning', 'Historical performance tracking'],
      format: 'Google Sheets',
      comingSoon: false
    },
    {
      id: 'abm-playbook',
      name: 'ABM Playbook Template',
      icon: Target,
      iconColor: 'text-orange-400',
      iconBg: 'bg-orange-500/20',
      description: 'Complete framework for running ABM campaigns for high-ACV deals',
      features: ['Account selection criteria', 'Multi-touch campaign flows', 'Stakeholder mapping', 'Success metrics dashboard'],
      format: 'PDF + Notion Template',
      comingSoon: false
    },
    {
      id: 'linkedin-roi',
      name: 'LinkedIn Ad ROI Estimator',
      icon: Zap,
      iconColor: 'text-indigo-400',
      iconBg: 'bg-indigo-500/20',
      description: 'Estimate LinkedIn Ads ROI based on your industry and target audience',
      features: ['Industry-specific benchmarks', 'Audience size calculator', 'Budget recommendations', 'Expected CPC/CPL ranges'],
      format: 'Interactive Calculator',
      comingSoon: true
    },
    {
      id: 'funnel-optimizer',
      name: 'Conversion Funnel Optimizer',
      icon: FileText,
      iconColor: 'text-green-400',
      iconBg: 'bg-green-500/20',
      description: 'Identify and fix leaks in your marketing funnel',
      features: ['Stage-by-stage analysis', 'Drop-off identification', 'Optimization recommendations', 'A/B test planner'],
      format: 'Google Sheets',
      comingSoon: true
    }
  ];

  const guides = [
    {
      title: 'The Complete B2B SaaS Demand Gen Playbook',
      description: 'Everything I learned scaling pipeline by 35-40% at CloudGen',
      pages: '42 pages',
      format: 'PDF'
    },
    {
      title: 'CAC Optimization Framework',
      description: 'Step-by-step guide to reducing acquisition costs by 60%',
      pages: '28 pages',
      format: 'PDF'
    },
    {
      title: 'High-ACV ABM Strategy Guide',
      description: 'How to run ABM for $300K+ deals',
      pages: '35 pages',
      format: 'PDF'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/20 to-orange-600/20 rounded-full blur-3xl" />
      </div>

      <Navigation />

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Free Tools &
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Resources
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            The same frameworks and calculators I use to drive real results for clients. No fluff, no BS—just tools that actually work.
          </p>
        </div>
      </section>

      {/* Email Capture */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-12 text-center">
          <div className="max-w-2xl mx-auto">
            <Mail className="mx-auto mb-6 text-purple-400" size={48} />
            <h2 className="text-3xl font-bold mb-4">Get Instant Access</h2>
            <p className="text-gray-300 mb-8">
              Enter your email once to download all free tools and resources. I'll also send you weekly marketing insights (you can unsubscribe anytime).
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-black/60 border border-white/20 rounded-full px-6 py-4 focus:outline-none focus:border-purple-500 transition"
              />
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition whitespace-nowrap">
                Get Access
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">500+ marketers are already using these tools</p>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Free Calculators & Tools</h2>
          <p className="text-xl text-gray-400">Spreadsheets and calculators to optimize your marketing</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                className={`bg-gradient-to-br from-white/5 to-white/0 border rounded-3xl p-8 transition-all ${
                  tool.comingSoon 
                    ? 'border-white/10 opacity-60' 
                    : 'border-white/10 hover:border-purple-500/50 cursor-pointer'
                }`}
              >
                {tool.comingSoon && (
                  <div className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-xs font-semibold mb-4 inline-block">
                    Coming Soon
                  </div>
                )}
                
                <div className={`${tool.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={tool.iconColor} size={32} />
                </div>
                
                <h3 className="text-2xl font-bold mb-3">{tool.name}</h3>
                <p className="text-gray-400 mb-6">{tool.description}</p>
                
                <div className="space-y-2 mb-6">
                  {tool.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-gray-500 mb-4">Format: {tool.format}</div>
                
                {!tool.comingSoon && (
                  <button
                    onClick={() => handleDownload(tool.name)}
                    disabled={!email}
                    className={`w-full py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
                      email
                        ? 'bg-white/10 hover:bg-white/20'
                        : 'bg-white/5 cursor-not-allowed'
                    }`}
                  >
                    {downloadingTool === tool.name ? (
                      'Downloading...'
                    ) : (
                      <>
                        <Download size={18} />
                        Download
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Guides */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Strategy Guides</h2>
          <p className="text-xl text-gray-400">In-depth playbooks and frameworks</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {guides.map((guide, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all cursor-pointer"
            >
              <div className="bg-purple-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <FileText className="text-purple-400" size={32} />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{guide.title}</h3>
              <p className="text-gray-400 mb-6">{guide.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                <span>{guide.pages}</span>
                <span>{guide.format}</span>
              </div>

              <button
                onClick={() => handleDownload(guide.title)}
                disabled={!email}
                className={`w-full py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
                  email
                    ? 'bg-white/10 hover:bg-white/20'
                    : 'bg-white/5 cursor-not-allowed'
                }`}
              >
                <Download size={18} />
                Download Guide
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-16 text-center">
          <h2 className="text-5xl font-bold mb-6">Want Custom Solutions?</h2>
          <p className="text-xl text-gray-300 mb-8">
            These tools are great for DIY. But if you want me to build a custom growth engine for your business, let's talk.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/services" className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition">
              View Services
            </a>
            <a href="/contact" className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/5 transition">
              Book a Call
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}