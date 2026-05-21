import React, { useState } from 'react';
import { 
  Plus, Search, TrendingDown, Upload, 
  Filter, MoreHorizontal, Receipt, Coffee, 
  Monitor, Briefcase, Zap
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data
const MOCK_EXPENSES = [
  { id: 'EXP-001', vendor: 'Amazon Web Services', category: 'Software', amount: 15000, date: '2024-05-10', receipt: true },
  { id: 'EXP-002', vendor: 'WeWork', category: 'Office', amount: 45000, date: '2024-05-01', receipt: true },
  { id: 'EXP-003', vendor: 'Starbucks', category: 'Meals', amount: 850, date: '2024-05-08', receipt: false },
  { id: 'EXP-004', vendor: 'Adobe Creative Cloud', category: 'Software', amount: 4500, date: '2024-05-05', receipt: true },
  { id: 'EXP-005', vendor: 'Reliance Jio', category: 'Utilities', amount: 1200, date: '2024-05-02', receipt: true },
];

const CHART_DATA = [
  { name: 'Jan', profit: 120000, expense: 45000 },
  { name: 'Feb', profit: 150000, expense: 52000 },
  { name: 'Mar', profit: 180000, expense: 48000 },
  { name: 'Apr', profit: 160000, expense: 61000 },
  { name: 'May', profit: 210000, expense: 66550 },
];

const Expenses = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Software': return <Monitor size={14} className="text-blue-400" />;
      case 'Office': return <Briefcase size={14} className="text-purple-400" />;
      case 'Meals': return <Coffee size={14} className="text-orange-400" />;
      case 'Utilities': return <Zap size={14} className="text-yellow-400" />;
      default: return <Receipt size={14} className="text-text-muted" />;
    }
  };

  const filteredExpenses = MOCK_EXPENSES.filter(exp => 
    exp.vendor.toLowerCase().includes(searchTerm.toLowerCase()) || 
    exp.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Expenses</h2>
          <p className="text-text-muted text-sm mt-1">Track business spending and upload receipts</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="btn-premium bg-white/5 border border-white/10 hover:bg-white/10 py-2.5 px-5 whitespace-nowrap !shadow-none text-white">
            <Upload size={18} /> Upload Receipt
          </button>
          <button className="btn-premium bg-[linear-gradient(135deg,#ef4444_0%,#f97316_100%)] py-2.5 px-5 shadow-[0_0_15px_rgba(239,68,68,0.3)] whitespace-nowrap">
            <Plus size={18} /> Add Expense
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Analytics */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="glass-card p-6 border-l-4 border-l-red-500">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1 flex items-center gap-2">
                  <TrendingDown size={14} className="text-red-400"/> Profit vs Expense
                </p>
                <h3 className="text-3xl font-bold text-white">₹66,550 <span className="text-sm font-normal text-text-muted">spent this month</span></h3>
              </div>
              <select className="bg-white/5 border border-white/10 text-xs text-text-secondary hover:text-white transition-colors rounded-lg px-3 py-1.5 outline-none cursor-pointer">
                <option>Last 6 Months</option>
                <option>This Year</option>
              </select>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                  <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column - Category Breakdown */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-card p-6 h-full">
            <h3 className="text-sm text-text-muted font-bold uppercase tracking-wider mb-6">Spending by Category</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-blue-500/10 flex items-center justify-center"><Monitor size={12} className="text-blue-400"/></div>
                    <span className="text-sm font-bold text-white">Software</span>
                  </div>
                  <span className="text-sm font-bold text-white">45%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5"><div className="bg-blue-400 h-1.5 rounded-full w-[45%]"></div></div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-purple-500/10 flex items-center justify-center"><Briefcase size={12} className="text-purple-400"/></div>
                    <span className="text-sm font-bold text-white">Office Rent</span>
                  </div>
                  <span className="text-sm font-bold text-white">35%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5"><div className="bg-purple-400 h-1.5 rounded-full w-[35%]"></div></div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-orange-500/10 flex items-center justify-center"><Coffee size={12} className="text-orange-400"/></div>
                    <span className="text-sm font-bold text-white">Meals</span>
                  </div>
                  <span className="text-sm font-bold text-white">12%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5"><div className="bg-orange-400 h-1.5 rounded-full w-[12%]"></div></div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-yellow-500/10 flex items-center justify-center"><Zap size={12} className="text-yellow-400"/></div>
                    <span className="text-sm font-bold text-white">Utilities</span>
                  </div>
                  <span className="text-sm font-bold text-white">8%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5"><div className="bg-yellow-400 h-1.5 rounded-full w-[8%]"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-white/5 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search expenses..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-red-500 transition-colors text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2 rounded-xl bg-white/5 border border-white/10 text-text-muted hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-text-muted font-semibold">
                <th className="p-4 pl-6">Vendor</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Receipt</th>
                <th className="p-4 text-right pr-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredExpenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="p-4 pl-6 font-bold text-white">{exp.vendor}</td>
                  <td className="p-4">
                    <span className="flex items-center gap-2 text-sm text-text-secondary bg-white/5 w-max px-2.5 py-1 rounded-lg border border-white/5">
                      {getCategoryIcon(exp.category)} {exp.category}
                    </span>
                  </td>
                  <td className="p-4 text-text-muted text-sm">{exp.date}</td>
                  <td className="p-4 text-white font-bold tracking-tight">₹{exp.amount.toLocaleString()}</td>
                  <td className="p-4">
                    {exp.receipt ? (
                      <span className="text-xs text-blue-400 font-bold flex items-center gap-1 cursor-pointer hover:underline"><Receipt size={14}/> View</span>
                    ) : (
                      <span className="text-xs text-text-muted flex items-center gap-1"><Upload size={14}/> Missing</span>
                    )}
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button className="text-text-muted hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
