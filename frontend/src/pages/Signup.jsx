import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import api from '../utils/api';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await api.post('/auth/signup', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container min-h-screen w-full flex flex-col lg:flex-row bg-[#020617] text-[#f8fafc] font-sans antialiased overflow-x-hidden relative">
      
      {/* Left Form Section */}
      <div className="auth-form-section signup-form w-full lg:w-1/2 flex items-center justify-center p-6 md:p-10 lg:p-12 relative z-10">
        {/* Subtle Background Glow for Form */}
        <div className="glow-orb-accent absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="glass-card auth-card p-8 md:p-10 w-full max-w-[480px] relative overflow-hidden !rounded-none border-2 border-white/10"
        >
          {/* Decorative Top Accent */}
          <div className="auth-card-top-accent absolute top-0 left-0 w-full h-[4px]" style={{ background: 'linear-gradient(to right, var(--accent), var(--secondary), var(--primary))' }} />

          <div className="text-center mb-10 mt-2">
            <h2 className="text-3xl font-black mb-2 text-white uppercase tracking-tight">Create Account</h2>
            <p className="text-text-secondary text-sm font-bold">Join InvoSaaS and start billing smarter</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border-red-500/20 text-red-400 p-4 rounded-none mb-6 text-sm flex items-center gap-2"
              style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}
            >
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#f87171' }} />
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="input-group flex flex-col gap-2"
            >
              <label className="input-label text-xs font-black text-text-primary uppercase tracking-widest">Full Name</label>
              <div className="input-wrapper relative flex items-center">
                <User className="input-icon absolute left-4 text-text-muted" size={18} />
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="input-field w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 !rounded-none focus:border-primary focus:bg-white/[0.08] transition-all outline-none text-white placeholder:text-text-muted text-sm font-bold"
                  placeholder="John Doe"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="input-group flex flex-col gap-2"
            >
              <label className="input-label text-xs font-black text-text-primary uppercase tracking-widest">Email Address</label>
              <div className="input-wrapper relative flex items-center">
                <Mail className="input-icon absolute left-4 text-text-muted" size={18} />
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="input-field w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 !rounded-none focus:border-primary focus:bg-white/[0.08] transition-all outline-none text-white placeholder:text-text-muted text-sm font-bold"
                  placeholder="name@company.com"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="input-group flex flex-col gap-2"
            >
              <label className="input-label text-xs font-black text-text-primary uppercase tracking-widest">Password</label>
              <div className="input-wrapper relative flex items-center">
                <Lock className="input-icon absolute left-4 text-text-muted" size={18} />
                <input 
                  type="password" 
                  required
                  minLength={8}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="input-field w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 !rounded-none focus:border-primary focus:bg-white/[0.08] transition-all outline-none text-white placeholder:text-text-muted text-sm font-bold"
                  placeholder="••••••••"
                />
              </div>
            </motion.div>

            <motion.button 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              disabled={loading}
              className="btn-premium w-full text-lg mt-4 flex items-center justify-center gap-2 !rounded-none font-black uppercase tracking-widest"
              style={{ padding: '0.875rem' }}
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Create Account'}
              {!loading && <ArrowRight size={20} />}
            </motion.button>
          </form>

          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="text-center mt-8 text-text-secondary text-sm font-bold"
          >
            Already have an account? <Link to="/login" className="text-accent font-black hover:underline transition-colors">Log in</Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Visual Section (Hidden on Mobile) */}
      <div className="auth-visual-section hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12 overflow-hidden border-l border-white/5 bg-[#050b18]">
        {/* Dynamic Background Gradients */}
        <div className="visual-gradient-1 absolute top-0 left-0 w-full h-full pointer-events-none" style={{ background: 'radial-gradient(ellipse at top left, rgba(236, 72, 153, 0.15), rgba(99, 102, 241, 0.03), transparent)' }} />
        <div className="visual-gradient-2 absolute bottom-0 right-0 w-full h-full pointer-events-none" style={{ background: 'radial-gradient(ellipse at bottom right, rgba(168, 85, 247, 0.15), rgba(99, 102, 241, 0.03), transparent)' }} />
        
        {/* Floating Abstract Element */}
        <motion.div 
          animate={{ 
            y: [15, -15, 15],
            rotate: [0, -5, 5, 0]
          }}
          transition={{ 
            duration: 9, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="relative z-10 w-full flex items-center justify-center"
          style={{ maxWidth: '32rem', padding: '2rem' }}
        >
          {/* Glass panels simulating UI/Dashboard cards */}
          <div className="visual-card-bg glass-card absolute inset-0 w-full h-full" style={{ transform: 'rotate(-6deg) scale(0.95)', opacity: 0.5, filter: 'blur(2px)' }} />
          <div className="visual-card-bg glass-card relative w-full" style={{ transform: 'rotate(3deg) scale(1)', background: 'linear-gradient(to top right, rgba(255,255,255,0.05), rgba(255,255,255,0.01))', padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '26rem' }}>
            <div>
              <div className="flex items-center justify-center mb-6" style={{ width: '3rem', height: '3rem', borderRadius: '50%', backgroundColor: 'rgba(236,72,153,0.3)', border: '1px solid rgba(236,72,153,0.5)', boxShadow: '0 0 20px rgba(236,72,153,0.5)' }}>
                 <Sparkles className="text-white" size={24} />
              </div>
              <h3 className="text-4xl font-bold text-white mb-4 leading-[1.2]">Join the<br/><span className="text-gradient">Revolution</span></h3>
              <p className="text-text-secondary text-lg leading-relaxed">Create an account in seconds and unlock powerful tools designed to scale your business.</p>
            </div>
            
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem' }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '1rem', padding: '1rem', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(4px)' }}>
                <div className="flex items-center gap-3 mb-2" style={{ gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <div className="flex items-center justify-center" style={{ width: '2rem', height: '2rem', borderRadius: '50%', backgroundColor: 'rgba(99,102,241,0.2)' }}>
                    <User className="text-primary" size={14} />
                  </div>
                  <div>
                    <div style={{ height: '0.5rem', width: '5rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '9999px', marginBottom: '0.25rem' }} />
                    <div style={{ height: '0.375rem', width: '3rem', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '9999px' }} />
                  </div>
                </div>
                <div style={{ height: '0.375rem', width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '9999px', marginTop: '0.75rem', overflow: 'hidden' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ height: '100%', background: 'var(--gradient-premium)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default Signup;
