import React from 'react';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Navbar = ({ onMenuClick }) => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'TechSoft User' };
  
  // Create breadcrumb from pathname
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentPage = pathParts.length > 0 
    ? pathParts[0].charAt(0).toUpperCase() + pathParts[0].slice(1) 
    : 'Dashboard';

  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-6 md:px-10 bg-[#020617] backdrop-blur-xl sticky top-0 z-40">
      {/* Mobile Menu Button */}
      <button 
        onClick={onMenuClick}
        className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/10 transition-all mr-4"
      >
        <Menu size={20} />
      </button>

      {/* Search Bar - Moved to the left for better flow */}
      <div className="relative hidden lg:block group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={16} />
        <input 
          type="text" 
          placeholder="Search..." 
          className="w-72 bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-12 text-sm focus:outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all text-white placeholder:text-text-muted/50"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
          <kbd className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded text-text-muted border border-white/10">⌘</kbd>
          <kbd className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded text-text-muted border border-white/10">K</kbd>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Breadcrumb - Moved to middle/right */}
        <div className="hidden md:flex items-center gap-3 text-[11px] font-black uppercase tracking-wider text-text-muted bg-white/5 px-4 py-2 rounded-full border border-white/5">
          <span className="hover:text-white cursor-pointer transition-colors">Home</span>
          <ChevronDown size={10} className="-rotate-90" />
          <span className="text-primary">{currentPage}</span>
        </div>

        <div className="flex items-center gap-4 pl-4 border-l border-white/10">
          {/* Notification Button */}
          <button className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/10 transition-all group">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full shadow-[0_0_8px_rgba(236,72,153,0.8)]" />
          </button>
          
          {/* Profile Dropdown */}
          <div className="flex items-center gap-3 p-1.5 pr-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer group">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
              alt="Profile" 
              className="w-8 h-8 rounded-lg border border-white/10 bg-white/5"
            />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-white leading-none mb-1">{user.name}</p>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-green-400" />
                <p className="text-[9px] text-text-muted font-bold uppercase tracking-tighter">Pro Admin</p>
              </div>
            </div>
            <ChevronDown size={14} className="text-text-muted group-hover:text-white transition-colors ml-1" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
