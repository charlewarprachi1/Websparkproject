import React, { useState } from 'react';
import { 
  User, Building2, Bell, Shield, 
  Palette, Upload, CheckCircle2, ChevronRight
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile Settings', icon: <User size={18} /> },
    { id: 'company', label: 'Company Branding', icon: <Building2 size={18} /> },
    { id: 'theme', label: 'Theme & Appearance', icon: <Palette size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'security', label: 'Security & Password', icon: <Shield size={18} /> },
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between items-start gap-2 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <h2 className="text-2xl font-bold font-heading text-white">Account Settings</h2>
        <p className="text-text-muted text-sm mt-1">Manage your account, branding, and security preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings Navigation Sidebar */}
        <div className="lg:col-span-3 flex flex-col gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all w-full ${
                activeTab === tab.id 
                  ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]' 
                  : 'text-text-secondary hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && <ChevronRight size={14} className="ml-auto" />}
            </button>
          ))}
        </div>

        {/* Settings Content Area */}
        <div className="lg:col-span-9">
          <div className="glass-card p-8">
            
            {activeTab === 'profile' && (
              <div className="animate-fade-in space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-4 mb-6">Personal Information</h3>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Profile" className="w-24 h-24 rounded-2xl border border-white/10 bg-white/5" />
                    <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg border border-primary-dark hover:scale-110 transition-transform">
                      <Upload size={14} />
                    </button>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Profile Picture</h4>
                    <p className="text-xs text-text-muted mt-1 max-w-xs">Upload a professional headshot or avatar. Max size 2MB (JPG, PNG).</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">First Name</label>
                    <input type="text" defaultValue="TechSoft" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Last Name</label>
                    <input type="text" defaultValue="User" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Email Address</label>
                    <input type="email" defaultValue="admin@techsoft.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <button className="btn-premium px-6 py-2.5">Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'company' && (
              <div className="animate-fade-in space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-4 mb-6">Company Branding</h3>
                <p className="text-sm text-text-muted mb-8">This information will appear on your invoices and estimates sent to clients.</p>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-32 h-20 rounded-xl border-2 border-dashed border-white/20 bg-white/5 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors">
                    <Upload size={20} className="text-text-muted mb-1" />
                    <span className="text-[10px] text-text-muted font-bold uppercase">Upload Logo</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Company Logo</h4>
                    <p className="text-xs text-text-muted mt-1 max-w-xs">Your logo will be scaled to fit perfectly on generated PDFs.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Company Legal Name</label>
                    <input type="text" defaultValue="TechSoft Solutions Private Limited" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Registered Address</label>
                    <textarea rows="3" defaultValue="123 Innovation Tech Park, Silicon Valley, CA 94025" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors resize-none"></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Support Email</label>
                    <input type="email" defaultValue="support@techsoft.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Support Phone</label>
                    <input type="text" defaultValue="+1 (555) 123-4567" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button className="btn-premium px-6 py-2.5">Save Branding</button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="animate-fade-in space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-4 mb-6">Security & Password</h3>
                
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                      <Shield size={20} className="text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Two-Factor Authentication (2FA)</h4>
                      <p className="text-sm text-text-muted mb-4">Add an extra layer of security to your account by enabling 2FA via an authenticator app.</p>
                      <button className="px-4 py-2 bg-white/10 text-white rounded-lg text-xs font-bold hover:bg-white/20 transition-colors">Enable 2FA</button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Confirm New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors" />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button className="btn-premium px-6 py-2.5">Update Password</button>
                </div>
              </div>
            )}

            {(activeTab === 'theme' || activeTab === 'notifications') && (
              <div className="animate-fade-in flex flex-col items-center justify-center py-20 opacity-50">
                <CheckCircle2 size={48} className="text-text-muted mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Coming Soon</h3>
                <p className="text-sm text-text-muted">This settings module is currently under development.</p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
