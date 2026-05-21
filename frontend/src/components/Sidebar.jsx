import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  CreditCard, 
  Repeat, 
  FileSearch, 
  TrendingDown, 
  BarChart3, 
  Percent, 
  Settings, 
  LogOut,
  Gem,
  X
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <FileText size={20} />, label: 'Invoices', path: '/invoices' },
    { icon: <Users size={20} />, label: 'Clients', path: '/clients' },
    { icon: <CreditCard size={20} />, label: 'Payments', path: '/payments' },
    { icon: <Repeat size={20} />, label: 'Recurring', path: '/recurring' },
    { icon: <FileSearch size={20} />, label: 'Estimates', path: '/estimates' },
    { icon: <TrendingDown size={20} />, label: 'Expenses', path: '/expenses' },
    { icon: <BarChart3 size={20} />, label: 'Reports', path: '/reports' },
    { icon: <Percent size={20} />, label: 'Taxes', path: '/taxes' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  return (
    <>
      <aside className="flex flex-col h-full bg-[#050b18]">
        {/* Logo Section */}
        <div className="p-6 mb-1 flex items-center justify-between">
          <div className="flex items-center gap-3.5 group cursor-pointer" onClick={() => handleNavigation('/')}>
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-all duration-300">
              <FileText className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-lg font-black text-white tracking-tight leading-none">InvoSaaS</h1>
              <p className="text-[8px] text-text-muted font-bold uppercase tracking-[0.2em] mt-1">Enterprise</p>
            </div>
          </div>
          {onClose && (
            <button 
              onClick={onClose}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <div className="px-4 flex-1 overflow-y-auto no-scrollbar py-2">
          <nav className="flex flex-col gap-1.5">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.path)}
                  className={`flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-[13px] font-semibold tracking-wide transition-all duration-300 relative group ${
                    isActive 
                      ? 'text-white bg-white/10 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.25)]' 
                      : 'text-text-muted hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <div className={`${isActive ? 'text-primary scale-110' : 'text-text-muted group-hover:text-white'} transition-all duration-300`}>
                    {item.icon}
                  </div>
                  <span>{item.label}</span>
                  {isActive && (
                    <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(99,102,241,1)]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 mt-auto border-t border-white/5 bg-[#050b18]">
          <div className="glass-card p-4 mb-4 border-primary/20 bg-primary/5 relative overflow-hidden group cursor-pointer" onClick={() => handleNavigation('/upgrade')}>
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
            <div className="flex items-center gap-2 mb-2 relative z-10">
              <div className="p-1.5 bg-primary/20 rounded-lg">
                <Gem size={14} className="text-primary" />
              </div>
              <span className="text-[10px] font-semibold text-white uppercase tracking-widest">Premium Plan</span>
            </div>
            <p className="text-[11px] text-text-muted mb-4 relative z-10 leading-relaxed font-bold">Get unlimited invoices and priority 24/7 support.</p>
            <button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-xl text-[11px] font-semibold transition-all relative z-10 shadow-xl shadow-primary/20">
              Upgrade to Pro
            </button>
          </div>
          
          <button 
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center justify-center gap-2.5 px-4 py-3 text-[13px] font-semibold text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-2xl transition-all w-full group shadow-lg shadow-red-500/5 mb-1"
          >
            <LogOut size={18} className="group-hover:-translate-x-1 transition-transform text-red-400" />
            <span className="text-red-400 uppercase tracking-widest text-[11px]">Logout Session</span>
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-bg-card border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl relative">
            <button 
              onClick={() => setShowLogoutModal(false)}
              className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
              <LogOut className="text-red-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Sign Out</h3>
            <p className="text-sm text-text-muted mb-6">Are you sure you want to sign out of InvoicePro? You will need to log back in to access your dashboard.</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-white/10 text-white font-bold hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleLogout}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold transition-colors shadow-lg shadow-red-500/20"
              >
                Yes, Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
