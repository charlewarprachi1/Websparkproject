import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Zap, Layout, ArrowRight, CheckCircle2, ChevronRight, Users, Coins, Globe, CreditCard } from 'lucide-react';

const Landing = () => {
  return (
    <div className="bg-bg-dark text-white min-h-screen overflow-y-auto selection:bg-primary selection:text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-bg-dark/70 border-b border-white/5">
        <nav className="flex justify-between items-center px-6 py-4 md:px-8 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-white font-black text-xl">I</span>
            </div>
            <span className="text-2xl font-black text-gradient tracking-tight">InvoSaaS</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Workflow</a>
            <a href="#pricing" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex gap-4 md:gap-6 items-center">
            <Link to="/login" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">
              Login
            </Link>
            <Link to="/signup" className="btn-premium py-2 px-5 text-sm !rounded-xl">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="landing-hero relative">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center relative z-10"
        >
          <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-semibold mb-8 border border-primary/20 shadow-sm shadow-primary/5 inline-block">
            ✨ Next Generation Billing Platform
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Streamline Your <span className="text-gradient">Financial Flow</span> <br /> with Ultimate Elegance
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-text-secondary mb-12 max-w-3xl leading-relaxed">
            A premium multi-tenant invoicing SaaS built for modern freelancers and SMEs. 
            Automate your billing, track payments instantly, and scale your business with a gorgeous dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center w-full max-w-md sm:max-w-none">
            <Link to="/signup" className="btn-premium text-base px-8 py-4 w-full sm:w-auto !rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight size={18} />
            </Link>
            <a href="#features" className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all font-semibold w-full sm:w-auto text-white flex items-center justify-center">
              Explore Features
            </a>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="landing-stats border-y border-white/5 bg-bg-card/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="text-3xl md:text-4xl font-black text-gradient">10K+</h4>
            <p className="text-xs md:text-sm text-text-muted mt-2 uppercase tracking-widest font-bold">Active Businesses</p>
          </div>
          <div>
            <h4 className="text-3xl md:text-4xl font-black text-gradient">₹50M+</h4>
            <p className="text-xs md:text-sm text-text-muted mt-2 uppercase tracking-widest font-bold">Invoices Generated</p>
          </div>
          <div>
            <h4 className="text-3xl md:text-4xl font-black text-gradient">99.9%</h4>
            <p className="text-xs md:text-sm text-text-muted mt-2 uppercase tracking-widest font-bold">Uptime Guaranteed</p>
          </div>
          <div>
            <h4 className="text-3xl md:text-4xl font-black text-gradient">24/7</h4>
            <p className="text-xs md:text-sm text-text-muted mt-2 uppercase tracking-widest font-bold">Priority Support</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="landing-section scroll-mt-20">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Engineered for Fast Growth</h2>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto">
            Get access to a powerful set of invoicing tools that makes managing client payments extremely simple.
          </p>
        </div>
        <div className="landing-grid">
          {[
            { 
              icon: <Zap className="text-primary" size={24} />, 
              title: "Lightning Fast", 
              desc: "Generate professional GST-compliant invoices in seconds with our optimized template engine." 
            },
            { 
              icon: <Shield className="text-secondary" size={24} />, 
              title: "Secure & Isolated", 
              desc: "Your business data is safely protected with multi-tenant architecture and industrial encryption." 
            },
            { 
              icon: <Layout className="text-accent" size={24} />, 
              title: "Smart Analytics", 
              desc: "Get real-time visual insights into your business revenue, pending payments, and growth trends." 
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex flex-col items-start text-left hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="landing-section border-t border-white/5 bg-bg-card/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">How It Works</h2>
            <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto">
              Three simple steps to automate your business billing completely.
            </p>
          </div>
          <div className="landing-grid relative">
            {[
              {
                step: "01",
                title: "Create Invoice",
                desc: "Fill in client details, items list, and taxes using our streamlined UI form."
              },
              {
                step: "02",
                title: "Send Instantly",
                desc: "Deliver beautiful professional PDF invoices directly to clients via email or secure links."
              },
              {
                step: "03",
                title: "Receive Payments",
                desc: "Track payments in real-time, sending automatic reminder emails for pending balances."
              }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left relative">
                <span className="text-5xl font-black text-primary/10 mb-4 block">{step.step}</span>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="landing-section border-t border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto">
              Choose the plan that fits your current business scale perfectly.
            </p>
          </div>
          <div className="landing-grid max-w-5xl mx-auto">
            {/* Starter Plan */}
            <div className="glass-card p-8 flex flex-col justify-between hover:border-white/20 transition-all">
              <div>
                <span className="text-xs uppercase font-bold text-text-muted tracking-widest block mb-4">Starter</span>
                <h3 className="text-4xl font-black text-white mb-4">₹0 <span className="text-sm font-normal text-text-muted">/ month</span></h3>
                <p className="text-text-secondary text-xs mb-8">Perfect for new freelancers starting out.</p>
                <ul className="space-y-4 border-t border-white/5 pt-6 mb-8 text-sm text-text-secondary">
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-green-400 shrink-0" /> 5 Invoices per month</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-green-400 shrink-0" /> Basic PDF Templates</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-green-400 shrink-0" /> Single User Access</li>
                </ul>
              </div>
              <Link to="/signup" className="w-full text-center py-3 border border-white/10 hover:bg-white/5 text-white font-bold rounded-xl text-sm transition-all">
                Get Started
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="glass-card p-8 flex flex-col justify-between border-primary bg-primary/5 hover:border-primary-dark transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-white text-[10px] uppercase font-black px-4 py-1.5 rounded-bl-xl tracking-wider">Popular</div>
              <div>
                <span className="text-xs uppercase font-bold text-primary tracking-widest block mb-4">Professional</span>
                <h3 className="text-4xl font-black text-white mb-4">₹999 <span className="text-sm font-normal text-text-muted">/ month</span></h3>
                <p className="text-text-secondary text-xs mb-8">For scaling businesses and professional agencies.</p>
                <ul className="space-y-4 border-t border-primary/10 pt-6 mb-8 text-sm text-text-secondary">
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary shrink-0" /> Unlimited Invoices</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary shrink-0" /> Premium Templates & Custom Logo</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary shrink-0" /> Up to 5 Team Members</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-primary shrink-0" /> GST GSTR-1 Excel Exports</li>
                </ul>
              </div>
              <Link to="/signup" className="w-full text-center btn-premium py-3 font-bold rounded-xl text-sm shadow-lg shadow-primary/20">
                Upgrade to Pro
              </Link>
            </div>

            {/* Enterprise Plan */}
            <div className="glass-card p-8 flex flex-col justify-between hover:border-white/20 transition-all">
              <div>
                <span className="text-xs uppercase font-bold text-text-muted tracking-widest block mb-4">Enterprise</span>
                <h3 className="text-4xl font-black text-white mb-4">Custom</h3>
                <p className="text-text-secondary text-xs mb-8">For large corporations with high volume billing.</p>
                <ul className="space-y-4 border-t border-white/5 pt-6 mb-8 text-sm text-text-secondary">
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-green-400 shrink-0" /> Unlimited Everything</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-green-400 shrink-0" /> API Access & Webhooks</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-green-400 shrink-0" /> Dedicated Account Manager</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-green-400 shrink-0" /> Custom SLA Uptime Contract</li>
                </ul>
              </div>
              <Link to="/signup" className="w-full text-center py-3 border border-white/10 hover:bg-white/5 text-white font-bold rounded-xl text-sm transition-all">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="landing-section border-t border-white/5 bg-gradient-to-b from-transparent to-primary/5 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">Ready to Elevate Your Business Invoicing?</h2>
          <p className="text-text-secondary text-base md:text-lg mb-10 max-w-2xl leading-relaxed">
            Join thousands of modern businesses that use InvoSaaS to streamline their billing cycle and secure faster payments.
          </p>
          <Link to="/signup" className="btn-premium text-base px-8 py-4 !rounded-xl shadow-lg shadow-primary/30 flex items-center gap-2">
            Get Started Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer border-t border-white/5 bg-bg-card/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto landing-grid mb-12 animate-fade-in">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-black text-base">I</span>
              </div>
              <span className="font-black text-white">InvoSaaS</span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed max-w-xs">
              Modern invoice management platform helping businesses get paid faster.
            </p>
          </div>
          <div>
            <h5 className="text-xs uppercase font-bold text-white tracking-widest mb-4">Product</h5>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Client Login</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs uppercase font-bold text-white tracking-widest mb-4">Legal</h5>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GDPR & Security</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs uppercase font-bold text-white tracking-widest mb-4">Company</h5>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <p>© 2026 InvoSaaS. Crafted with excellence for high-performance billing.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
