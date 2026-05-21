import React from 'react';
import { Check, Zap, Crown, Shield } from 'lucide-react';

const UpgradePlan = () => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      <div className="text-center mb-8 pt-8">
        <h2 className="text-4xl font-bold font-heading text-white mb-4">Upgrade Your InvoicePro Experience</h2>
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          Choose the perfect plan to scale your billing, automate your workflows, and grow your business faster.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full px-4">
        {/* Basic Plan */}
        <div className="glass-card p-8 flex flex-col relative overflow-hidden group hover:border-white/20 transition-all">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
            <p className="text-sm text-text-muted h-10">Perfect for freelancers and solo professionals just starting out.</p>
          </div>
          <div className="mb-8">
            <span className="text-4xl font-black text-white">Free</span>
            <span className="text-text-muted text-sm"> / forever</span>
          </div>
          <button className="w-full py-3 rounded-xl border border-white/10 text-white font-bold hover:bg-white/5 transition-all mb-8">
            Current Plan
          </button>
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3"><Check size={16} className="text-green-400 shrink-0"/> <span className="text-sm text-text-secondary">Up to 5 Invoices/month</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-green-400 shrink-0"/> <span className="text-sm text-text-secondary">Basic PDF Generation</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-green-400 shrink-0"/> <span className="text-sm text-text-secondary">1 Client Limit</span></div>
          </div>
        </div>

        {/* Pro Plan */}
        <div className="glass-card p-8 flex flex-col relative overflow-hidden border-primary/50 shadow-[0_0_30px_rgba(99,102,241,0.15)] transform md:-translate-y-4">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-premium"></div>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 blur-3xl rounded-full"></div>
          
          <div className="mb-6 relative z-10">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-primary mb-2 flex items-center gap-2"><Zap size={20}/> Professional</h3>
              <span className="bg-primary/20 text-primary text-[10px] font-black uppercase px-3 py-1 rounded-full border border-primary/30">Most Popular</span>
            </div>
            <p className="text-sm text-text-muted h-10">For growing businesses needing automation and unlimited clients.</p>
          </div>
          <div className="mb-8 relative z-10">
            <span className="text-4xl font-black text-white">₹999</span>
            <span className="text-text-muted text-sm"> / month</span>
          </div>
          <button className="w-full btn-premium py-3 rounded-xl font-bold mb-8 relative z-10 shadow-lg shadow-primary/30 hover:shadow-primary/50">
            Upgrade to Pro
          </button>
          <div className="space-y-4 flex-1 relative z-10">
            <div className="flex items-center gap-3"><Check size={16} className="text-primary shrink-0"/> <span className="text-sm text-white font-medium">Unlimited Invoices</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-primary shrink-0"/> <span className="text-sm text-white font-medium">Unlimited Clients</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-primary shrink-0"/> <span className="text-sm text-text-secondary">Recurring Billing Automation</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-primary shrink-0"/> <span className="text-sm text-text-secondary">Custom Branding & Logos</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-primary shrink-0"/> <span className="text-sm text-text-secondary">GST Calculation</span></div>
          </div>
        </div>

        {/* Enterprise Plan */}
        <div className="glass-card p-8 flex flex-col relative overflow-hidden group hover:border-white/20 transition-all">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Crown size={20} className="text-yellow-400"/> Enterprise</h3>
            <p className="text-sm text-text-muted h-10">Advanced analytics and multi-user access for large agencies.</p>
          </div>
          <div className="mb-8">
            <span className="text-4xl font-black text-white">₹2,499</span>
            <span className="text-text-muted text-sm"> / month</span>
          </div>
          <button className="w-full py-3 rounded-xl border border-white/10 text-white font-bold hover:bg-white/10 transition-all mb-8">
            Select Enterprise
          </button>
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3"><Check size={16} className="text-yellow-400 shrink-0"/> <span className="text-sm text-white font-medium">Everything in Pro</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-yellow-400 shrink-0"/> <span className="text-sm text-text-secondary">Up to 10 Team Members</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-yellow-400 shrink-0"/> <span className="text-sm text-text-secondary">Advanced Custom Reports</span></div>
            <div className="flex items-center gap-3"><Check size={16} className="text-yellow-400 shrink-0"/> <span className="text-sm text-text-secondary">Priority 24/7 Support</span></div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-sm text-text-muted flex items-center justify-center gap-2">
        <Shield size={16} /> Secure payments powered by Razorpay & Stripe
      </div>
    </div>
  );
};

export default UpgradePlan;
