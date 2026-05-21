import React, { useState } from 'react';
import { 
  Plus, Search, Calendar, Repeat, 
  CheckCircle2, Clock, MoreVertical, 
  Edit, Trash2, PauseCircle, PlayCircle
} from 'lucide-react';

// Mock Data
const MOCK_RECURRING = [
  { id: 'REC-001', client: 'Acme Corp', amount: 25000, frequency: 'Monthly', nextBilling: '2024-06-01', autoSend: true, status: 'active' },
  { id: 'REC-002', client: 'Stark Industries', amount: 150000, frequency: 'Quarterly', nextBilling: '2024-07-15', autoSend: true, status: 'active' },
  { id: 'REC-003', client: 'Daily Bugle', amount: 5000, frequency: 'Weekly', nextBilling: '2024-05-12', autoSend: false, status: 'paused' },
  { id: 'REC-004', client: 'Wayne Enterprises', amount: 50000, frequency: 'Yearly', nextBilling: '2025-01-01', autoSend: true, status: 'active' },
];

const Recurring = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusStyle = (status) => {
    switch(status) {
      case 'active': return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'paused': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      default: return 'text-text-muted bg-white/5 border-white/10';
    }
  };

  const filteredPlans = MOCK_RECURRING.filter(plan => 
    plan.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
    plan.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Recurring Invoices</h2>
          <p className="text-text-muted text-sm mt-1">Automate your billing with recurring subscriptions</p>
        </div>
        <button className="btn-premium bg-[linear-gradient(135deg,#3b82f6_0%,#8b5cf6_100%)] py-2.5 px-5 shadow-[0_0_15px_rgba(59,130,246,0.3)] whitespace-nowrap">
          <Plus size={18} /> Create Recurring Plan
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-blue-500">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Repeat className="text-blue-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1">Active Plans</p>
            <h3 className="text-2xl font-bold text-white">3</h3>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-green-500">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
            <CheckCircle2 className="text-green-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1">Monthly MRR</p>
            <h3 className="text-2xl font-bold text-white">₹75,000</h3>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-orange-500">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
            <Clock className="text-orange-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1">Upcoming (7 Days)</p>
            <h3 className="text-2xl font-bold text-white">2</h3>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Search recurring plans..." 
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-colors text-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Plans Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-text-muted font-semibold">
                <th className="p-4 pl-6">Plan ID</th>
                <th className="p-4">Client</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Frequency</th>
                <th className="p-4">Next Billing</th>
                <th className="p-4">Auto-Send</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPlans.length > 0 ? (
                filteredPlans.map((plan) => (
                  <tr key={plan.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="p-4 pl-6">
                      <span className="font-bold text-white group-hover:text-blue-400 transition-colors cursor-pointer">{plan.id}</span>
                    </td>
                    <td className="p-4 text-text-primary text-sm font-bold">{plan.client}</td>
                    <td className="p-4 text-white font-bold tracking-tight">₹{plan.amount.toLocaleString()}</td>
                    <td className="p-4 text-text-muted text-sm">{plan.frequency}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Calendar size={14} className="text-text-muted" /> {plan.nextBilling}
                      </div>
                    </td>
                    <td className="p-4">
                      {plan.autoSend ? (
                        <span className="text-green-400 flex items-center gap-1 text-xs font-bold"><CheckCircle2 size={14}/> Enabled</span>
                      ) : (
                        <span className="text-text-muted flex items-center gap-1 text-xs"><Clock size={14}/> Manual</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusStyle(plan.status)} inline-block`}>
                        {plan.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-white/10 rounded-lg text-text-muted hover:text-white transition-colors" title={plan.status === 'active' ? 'Pause Plan' : 'Resume Plan'}>
                          {plan.status === 'active' ? <PauseCircle size={16} className="hover:text-orange-400" /> : <PlayCircle size={16} className="hover:text-green-400" />}
                        </button>
                        <button className="p-2 hover:bg-white/10 rounded-lg text-text-muted hover:text-white transition-colors" title="Edit">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 hover:bg-red-500/20 rounded-lg text-text-muted hover:text-red-400 transition-colors" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                        <Repeat className="text-text-muted" size={32} />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">No Recurring Plans</h3>
                      <p className="text-text-muted text-sm max-w-sm">You haven't set up any recurring billing plans yet. Automate your invoices to save time.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Recurring;
