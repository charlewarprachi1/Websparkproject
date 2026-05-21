import React from 'react';
import { 
  Percent, Download, FileText, 
  AlertCircle, ChevronRight, CheckCircle2 
} from 'lucide-react';

const Taxes = () => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">GST & Taxes</h2>
          <p className="text-text-muted text-sm mt-1">Manage your GST filing and tax configurations</p>
        </div>
        <button className="btn-premium bg-[linear-gradient(135deg,#22c55e_0%,#10b981_100%)] py-2.5 px-5 shadow-[0_0_15px_rgba(34,197,94,0.3)] whitespace-nowrap">
          <Download size={18} /> Export GSTR-1
        </button>
      </div>

      {/* Tax Liability Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-blue-500 relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 p-4"><Percent size={64}/></div>
          <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-2">Total CGST</p>
          <h3 className="text-3xl font-bold text-white mb-1">₹72,500</h3>
          <p className="text-xs text-blue-400 font-medium">For current quarter</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-purple-500 relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 p-4"><Percent size={64}/></div>
          <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-2">Total SGST</p>
          <h3 className="text-3xl font-bold text-white mb-1">₹72,500</h3>
          <p className="text-xs text-purple-400 font-medium">For current quarter</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-pink-500 relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 p-4"><Percent size={64}/></div>
          <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-2">Total IGST</p>
          <h3 className="text-3xl font-bold text-white mb-1">₹98,000</h3>
          <p className="text-xs text-pink-400 font-medium">For current quarter</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tax Settings */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <FileText className="text-white" size={18} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">GST Configuration</h3>
              <p className="text-xs text-text-muted">Manage your business tax identifiers</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">GSTIN Number</label>
              <input type="text" defaultValue="27AADCB2230M1Z2" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:border-green-500 focus:outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Default Tax Rate (%)</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-green-500 focus:outline-none transition-colors appearance-none">
                <option value="18">18% (Standard Services)</option>
                <option value="12">12%</option>
                <option value="5">5%</option>
                <option value="0">0% (Exempt)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase mb-2">Business State (For SGST/CGST rules)</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-green-500 focus:outline-none transition-colors appearance-none">
                <option value="MH">Maharashtra (27)</option>
                <option value="KA">Karnataka (29)</option>
                <option value="DL">Delhi (07)</option>
              </select>
            </div>
            <button className="w-full btn-premium bg-white/10 text-white mt-2 py-3 !shadow-none border border-white/20 hover:bg-white/20">
              Save Tax Settings
            </button>
          </div>
        </div>

        {/* Filing Deadlines & Status */}
        <div className="glass-card p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <AlertCircle className="text-orange-400" size={18} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Filing Deadlines</h3>
              <p className="text-xs text-text-muted">Upcoming GST return dates</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 flex-1">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-colors">
              <div>
                <h4 className="font-bold text-white flex items-center gap-2">GSTR-1 <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded uppercase border border-red-500/30">Due in 5 Days</span></h4>
                <p className="text-xs text-text-muted mt-1">Outward supplies for April 2024</p>
              </div>
              <ChevronRight className="text-text-muted group-hover:text-white transition-colors" size={20} />
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-colors">
              <div>
                <h4 className="font-bold text-white flex items-center gap-2">GSTR-3B <span className="text-[10px] bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded uppercase border border-orange-500/30">Due in 15 Days</span></h4>
                <p className="text-xs text-text-muted mt-1">Summary return for April 2024</p>
              </div>
              <ChevronRight className="text-text-muted group-hover:text-white transition-colors" size={20} />
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between opacity-60">
              <div>
                <h4 className="font-bold text-white flex items-center gap-2">GSTR-1 <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded uppercase border border-green-500/30 flex items-center gap-1"><CheckCircle2 size={10}/> Filed</span></h4>
                <p className="text-xs text-text-muted mt-1">Outward supplies for March 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Taxes;
