import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Loader2, Zap } from 'lucide-react';
import api from '../utils/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Left Form Section */}
      <div className="auth-form-section">
        
        {/* Subtle Background Glow for Form */}
        <div className="glow-orb-primary" style={{ top: '25%', left: '25%' }} />
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="glass-card auth-card p-8 md:p-10 w-full max-w-[480px] relative overflow-hidden !rounded-none border-2 border-white/10"
        >
          {/* Decorative Top Accent */}
          <div className="auth-card-top-accent absolute top-0 left-0 w-full h-[4px]" style={{ background: 'linear-gradient(to right, var(--accent), var(--secondary), var(--primary))' }} />

          <div className="text-center mb-10 mt-2">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-none bg-white/5 border border-white/10 mb-6 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
              style={{ width: '4rem', height: '4rem', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.05)', boxShadow: '0 0 30px rgba(99,102,241,0.3)' }}
            >
              <Zap className="text-primary" size={32} />
            </motion.div>
            <h2 className="text-3xl font-black mb-2 text-white uppercase tracking-tight">Welcome Back</h2>
            <p className="text-text-secondary text-sm font-bold">Enter your credentials to access your dashboard</p>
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
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="input-group flex flex-col gap-2"
            >
              <label className="input-label text-xs font-black text-text-primary uppercase tracking-widest">Email Address</label>
              <div className="input-wrapper relative flex items-center">
                <Mail className="input-icon absolute left-4 text-text-muted" size={18} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 !rounded-none focus:border-primary focus:bg-white/[0.08] transition-all outline-none text-white placeholder:text-text-muted text-sm font-bold"
                  placeholder="name@company.com"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="input-group flex flex-col gap-2"
            >
              <div className="flex justify-between items-center w-full">
                <label className="input-label text-xs font-black text-text-primary uppercase tracking-widest">Password</label>
                <Link to="#" className="text-xs text-primary font-black hover:underline transition-colors animate-pulse" style={{ textDecoration: 'none' }}>Forgot password?</Link>
              </div>
              <div className="input-wrapper relative flex items-center">
                <Lock className="input-icon absolute left-4 text-text-muted" size={18} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
              {loading ? <Loader2 className="animate-spin" /> : 'Sign in securely'}
              {!loading && <ArrowRight size={20} />}
            </motion.button>
          </form>

          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="text-center mt-8 text-text-secondary text-sm font-bold"
          >
            Don't have an account? <Link to="/signup" className="text-primary font-black hover:underline transition-colors">Create one</Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Visual Section (Hidden on Mobile) */}
      <div className="auth-visual-section">
        {/* Dynamic Background Gradients */}
        <div className="visual-gradient-1" />
        <div className="visual-gradient-2" />
        
        {/* Floating Abstract Element */}
        <motion.div 
          animate={{ 
            y: [-15, 15, -15],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="relative z-10 w-full"
          style={{ maxWidth: '32rem', padding: '2rem' }}
        >
          {/* Glass panels simulating UI/Dashboard cards */}
          <div className="visual-card-bg glass-card" style={{ transform: 'rotate(6deg) scale(0.95)', opacity: 0.5, filter: 'blur(2px)' }} />
          <div className="visual-card-bg glass-card" style={{ transform: 'rotate(-3deg) scale(1)', background: 'linear-gradient(to bottom right, rgba(255,255,255,0.1), transparent)', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '24rem' }}>
            <div>
              <div className="flex items-center justify-center mb-6" style={{ width: '3rem', height: '3rem', borderRadius: '50%', backgroundColor: 'rgba(99,102,241,0.3)', border: '1px solid rgba(99,102,241,0.5)', boxShadow: '0 0 20px rgba(99,102,241,0.5)' }}>
                 <Zap className="text-white" size={24} />
              </div>
              <h3 className="text-4xl font-bold text-white mb-4" style={{ lineHeight: 1.2 }}>Elevate your<br/><span className="text-gradient">Infrastructure</span></h3>
              <p className="text-text-secondary text-lg">Experience the next generation of monitoring and management tools built for performance.</p>
            </div>
            
            <div className="flex items-center gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
              <div className="flex" style={{ marginLeft: '10px' }}>
                {[1, 2, 3].map((i) => (
                  <div key={i} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', border: '2px solid var(--bg-dark)', marginLeft: '-10px', background: `linear-gradient(to bottom right, ${i===1?'#6366f1, #a855f7':i===2?'#ec4899, #6366f1':'#a855f7, #ec4899'})` }} />
                ))}
              </div>
              <p className="text-sm text-text-secondary"><span className="text-white font-bold">10k+</span> users trust us</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
