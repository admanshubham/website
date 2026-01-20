import React, { useState } from 'react';
import { ArrowRight, Mail, Linkedin, MapPin, Calendar, Send, CheckCircle } from 'lucide-react';

const Navigation = ({ currentPage }) => (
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
        <a href="/blog" className="text-gray-300 hover:text-white transition">Blog</a>
        <a href="/about" className={currentPage === 'about' ? 'text-white font-semibold' : 'text-gray-300 hover:text-white transition'}>About</a>
        <a href="/contact" className={currentPage === 'contact' ? 'bg-white text-black px-6 py-2.5 rounded-full font-semibold' : 'bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-200 transition flex items-center gap-2'}>
          {currentPage === 'contact' ? 'Contact' : <>Let's Talk <ArrowRight size={16} /></>}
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

// ABOUT PAGE
export function AboutPage() {
  const timeline = [
    {
      year: '2025',
      role: 'Independent Growth Consultant',
      company: 'Self',
      description: 'Helping select B2B SaaS and D2C brands build sustainable growth engines'
    },
    {
      year: '2023-2025',
      role: 'Digital Marketing Manager',
      company: 'CloudGen Systems',
      description: 'Led global demand gen for iPaaS platform, grew pipeline 35-40%, cut sales cycles by 27%'
    },
    {
      year: '2022-2023',
      role: 'Digital Marketing Manager',
      company: "The Woman's Company",
      description: 'Owned omnichannel marketing, reduced CAC by 60%, drove 17% MoM growth'
    },
    {
      year: '2022',
      role: 'Team Lead',
      company: 'Beyond Walls (K2V2)',
      description: 'Led 22-person team for premium real estate brands'
    },
    {
      year: '2020-2021',
      role: 'Senior Process Specialist',
      company: 'Dentsu International',
      description: 'Managed $4M/month in global paid media for Fortune 500 clients'
    },
    {
      year: '2016-2020',
      role: 'Early Career',
      company: 'WhatTheHell? / WNS',
      description: 'Advanced from associate to manager, managed 100+ accounts'
    }
  ];

  const skills = [
    { category: 'Strategy', items: ['Demand Generation', 'ABM', 'Growth Marketing', 'GTM Strategy'] },
    { category: 'Channels', items: ['LinkedIn Ads', 'Google Ads', 'Meta Ads', 'Programmatic'] },
    { category: 'Analytics', items: ['GA4', 'Attribution Modeling', 'Funnel Optimization', 'ROI Analysis'] },
    { category: 'Tools', items: ['HubSpot', 'Salesforce', 'Marketo', 'Power BI'] }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/20 to-orange-600/20 rounded-full blur-3xl" />
      </div>

      <Navigation currentPage="about" />

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Hey, I'm
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Shubham
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              I build growth engines for companies that are done guessing and ready to scale predictably.
            </p>
            <div className="flex gap-4 mb-8">
              <a href="https://linkedin.com/in/admanshubham/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-full hover:bg-white/20 transition">
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a href="mailto:shubham.jha77@gmail.com" className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-full hover:bg-white/20 transition">
                <Mail size={20} />
                Email
              </a>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin size={18} />
              <span>Delhi NCR, India</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
            <div className="space-y-6">
              <div>
                <div className="text-sm text-gray-400 mb-1">Experience</div>
                <div className="text-2xl font-bold">8+ Years</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Specialization</div>
                <div className="text-lg font-semibold">B2B SaaS & D2C Growth</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Best Results</div>
                <div className="text-lg font-semibold">60% CAC Reduction, 40% Pipeline Growth</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Markets Served</div>
                <div className="text-lg font-semibold">US, UK, EU, Middle East, APAC</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-8">My Story</h2>
        <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
          <p>
            I started in marketing back in 2016, managing Google Ads accounts for e-learning companies. Nothing glamorous—just learning the fundamentals of what makes people click, convert, and actually buy.
          </p>
          <p>
            Over the next few years, I worked my way up from managing small accounts to overseeing $4M+ in monthly ad spend for Fortune 500 clients at Dentsu. That's where I learned that at scale, the fundamentals matter even more. Bad tracking? You're burning millions. Poor audience targeting? Same thing.
          </p>
          <p>
            In 2022, I made the jump to high-growth startups. First with The Woman's Company, where I cut CAC by 60% and proved that D2C doesn't have to be a race to the bottom on margins. Then CloudGen, where I built a demand gen engine that grew pipeline by 35-40% while shortening sales cycles by 3 months.
          </p>
          <p className="font-semibold text-white">
            Now I work with select clients who are serious about growth—not just running ads, but building systems that compound over time.
          </p>
          <p>
            I don't do cookie-cutter strategies. Every business is different, and I believe in custom solutions based on your specific goals, market, and constraints. If you're looking for someone to just "run your ads," I'm not your guy. But if you want a growth partner who'll challenge you, push for what works, and help you build something sustainable? Let's talk.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">Career Journey</h2>
        <div className="space-y-8">
          {timeline.map((item, idx) => (
            <div key={idx} className="flex gap-8 items-start">
              <div className="w-24 flex-shrink-0 text-right">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {item.year}
                </div>
              </div>
              <div className="flex-1 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl p-6">
                <div className="text-xl font-bold mb-1">{item.role}</div>
                <div className="text-purple-400 mb-3">{item.company}</div>
                <div className="text-gray-400">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-12">Skills & Expertise</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {skills.map((skillGroup, idx) => (
            <div key={idx} className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 text-purple-400">{skillGroup.category}</h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-16 text-center">
          <h2 className="text-5xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-gray-300 mb-8">
            I'm always open to connecting with interesting people and companies. Say hi!
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition">
            Get in Touch <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}


// CONTACT PAGE
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', budget: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/20 to-orange-600/20 rounded-full blur-3xl" />
      </div>

      <Navigation currentPage="contact" />

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Let's Talk
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Growth
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Whether you need a strategic audit, ongoing guidance, or full execution—let's discuss how we can work together.
          </p>
        </div>
      </section>

      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-8">Send a Message</h2>
            
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle className="mx-auto mb-4 text-green-400" size={64} />
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-gray-400">I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition"
                    placeholder="Your company"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Monthly Marketing Budget</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition"
                  >
                    <option value="">Select range...</option>
                    <option value="under-50k">Under ₹50K</option>
                    <option value="50k-1l">₹50K - ₹1L</option>
                    <option value="1l-5l">₹1L - ₹5L</option>
                    <option value="5l-10l">₹5L - ₹10L</option>
                    <option value="10l-plus">₹10L+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition resize-none"
                    placeholder="Tell me about your goals and challenges..."
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>

                <p className="text-xs text-gray-500 text-center">
                  I typically respond within 24 hours during business days
                </p>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">Other Ways to Connect</h3>
              
              <div className="space-y-6">
                <a href="mailto:shubham.jha77@gmail.com" className="flex items-start gap-4 group">
                  <div className="bg-purple-500/20 p-3 rounded-xl group-hover:bg-purple-500/30 transition">
                    <Mail className="text-purple-400" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Email</div>
                    <div className="text-gray-400 group-hover:text-white transition">shubham.jha77@gmail.com</div>
                  </div>
                </a>

                <a href="https://linkedin.com/in/admanshubham/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                  <div className="bg-blue-500/20 p-3 rounded-xl group-hover:bg-blue-500/30 transition">
                    <Linkedin className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">LinkedIn</div>
                    <div className="text-gray-400 group-hover:text-white transition">Connect with me</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="bg-pink-500/20 p-3 rounded-xl">
                    <Calendar className="text-pink-400" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Book a Call</div>
                    <div className="text-gray-400 mb-2">Schedule a free 30-min consultation</div>
                    <a href="https://calendly.com/shubhamjha" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition text-sm font-semibold">
                      View my calendar →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4">Response Time</h3>
              <p className="text-gray-300 mb-4">
                I personally read and respond to every message. You'll typically hear back within 24 hours during business days (Mon-Fri, 9 AM - 6 PM IST).
              </p>
              <p className="text-gray-400 text-sm">
                For urgent requests, please mention "URGENT" in the subject line or reach out via LinkedIn.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4">Working Hours</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">9 AM - 6 PM IST</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span className="text-gray-500">Closed</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 text-sm text-gray-400">
                <MapPin className="inline mr-2" size={16} />
                Based in Delhi NCR, India (UTC +5:30)
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}