import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const DashboardLayout = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#020617] text-[#f8fafc] font-sans antialiased overflow-x-hidden">
      {/* Sidebar - Fixed Width for Desktop */}
      <div className="w-72 shrink-0 border-r border-white/5 bg-[#050b18] hidden lg:block sticky top-0 h-screen overflow-hidden">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300" 
            onClick={() => setIsMobileOpen(false)} 
          />
          
          {/* Sidebar Drawer Container */}
          <div className="relative w-72 h-full flex flex-col animate-slide-in shadow-2xl z-50">
            <Sidebar onClose={() => setIsMobileOpen(false)} />
          </div>
        </div>
      )}
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-x-hidden">
        {/* Subtle global background effects */}
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_-20%,_rgba(99,102,241,0.08)_0%,_transparent_40%)] pointer-events-none" />
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_70%_120%,_rgba(168,85,247,0.05)_0%,_transparent_40%)] pointer-events-none" />
        
        <Navbar onMenuClick={() => setIsMobileOpen(true)} />
        
        <main className="flex-1 p-6 md:p-8 lg:p-10 relative z-10 overflow-x-hidden">
          <div className="max-w-[1500px] mx-auto w-full animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
