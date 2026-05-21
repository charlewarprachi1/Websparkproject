import React, { useState } from 'react';
import { 
  Download, BarChart3, TrendingUp, Users, 
  FileText, ArrowUpRight, ArrowDownRight, Calendar
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const REVENUE_DATA = [
  { name: 'Jan', collected: 120000, invoiced: 150000 },
  { name: 'Feb', collected: 150000, invoiced: 160000 },
  { name: 'Mar', collected: 180000, invoiced: 180000 },
  { name: 'Apr', collected: 160000, invoiced: 190000 },
  { name: 'May', collected: 210000, invoiced: 220000 },
  { name: 'Jun', collected: 190000, invoiced: 250000 },
];

const Reports = () => {
  const [reportType, setReportType] = useState('revenue');

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Analytics & Reports</h2>
          <p className="text-text-muted text-sm mt-1">Deep dive into your business performance</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-premium bg-white/5 border border-white/10 hover:bg-white/10 py-2.5 px-5 whitespace-nowrap !shadow-none text-white">
            <Download size={18} /> Export PDF
          </button>
          <button className="btn-premium bg-white/5 border border-white/10 hover:bg-white/10 py-2.5 px-5 whitespace-nowrap !shadow-none text-white">
            <Download size={18} /> Export CSV
          </button>
        </div>
      </div>

      {/* Report Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/5">
        <button 
          onClick={() => setReportType('revenue')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 font-bold text-sm transition-colors whitespace-nowrap ${reportType === 'revenue' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-white'}`}
        >
          <TrendingUp size={16} /> Revenue Report
        </button>
        <button 
          onClick={() => setReportType('gst')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 font-bold text-sm transition-colors whitespace-nowrap ${reportType === 'gst' ? 'border-green-500 text-green-400' : 'border-transparent text-text-muted hover:text-white'}`}
        >
          <FileText size={16} /> GST & Tax
        </button>
        <button 
          onClick={() => setReportType('clients')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 font-bold text-sm transition-colors whitespace-nowrap ${reportType === 'clients' ? 'border-secondary text-secondary' : 'border-transparent text-text-muted hover:text-white'}`}
        >
          <Users size={16} /> Client Performance
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6">
          <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2 flex items-center gap-2"><BarChart3 size={14}/> Gross Revenue</p>
          <h3 className="text-2xl font-bold text-white mb-2">₹1,010,000</h3>
          <span className="text-green-400 text-xs font-bold flex items-center gap-1"><ArrowUpRight size={12}/> +24.5% vs last year</span>
        </div>
        <div className="glass-card p-6">
          <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2 flex items-center gap-2"><TrendingUp size={14}/> Net Profit</p>
          <h3 className="text-2xl font-bold text-white mb-2">₹785,000</h3>
          <span className="text-green-400 text-xs font-bold flex items-center gap-1"><ArrowUpRight size={12}/> +18.2% vs last year</span>
        </div>
        <div className="glass-card p-6">
          <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2 flex items-center gap-2"><FileText size={14}/> Total Outstanding</p>
          <h3 className="text-2xl font-bold text-white mb-2">₹140,000</h3>
          <span className="text-red-400 text-xs font-bold flex items-center gap-1"><ArrowDownRight size={12}/> -5.4% vs last month</span>
        </div>
        <div className="glass-card p-6">
          <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2 flex items-center gap-2"><Users size={14}/> New Clients</p>
          <h3 className="text-2xl font-bold text-white mb-2">24</h3>
          <span className="text-green-400 text-xs font-bold flex items-center gap-1"><ArrowUpRight size={12}/> +12 this month</span>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-white">Revenue vs Collections</h3>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg p-1">
            <button className="px-3 py-1 text-xs font-bold bg-primary text-white rounded shadow">2024</button>
            <button className="px-3 py-1 text-xs font-bold text-text-muted hover:text-white transition-colors rounded">2023</button>
          </div>
        </div>
        
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REVENUE_DATA} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#fff' }}
                cursor={{ fill: 'rgba(255,255,255,0.02)' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="invoiced" name="Invoiced Amount" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
              <Bar dataKey="collected" name="Collected Amount" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
