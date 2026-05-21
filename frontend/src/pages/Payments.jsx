import React, { useState } from 'react';
import { 
  Download, Search, Filter, Calendar as CalendarIcon, 
  CreditCard, ArrowUpRight, DollarSign, Wallet
} from 'lucide-react';

// Mock Data
const MOCK_PAYMENTS = [
  { id: 'TXN-001', invoiceId: 'INV-2024-001', client: 'Acme Corp', amount: 45000, date: '2024-05-01', method: 'Credit Card', status: 'completed' },
  { id: 'TXN-002', invoiceId: 'INV-2024-002', client: 'Stark Industries', amount: 62500, date: '2024-05-03', method: 'Bank Transfer', status: 'processing' },
  { id: 'TXN-003', invoiceId: 'INV-2024-005', client: 'Daily Bugle', amount: 15000, date: '2024-04-26', method: 'PayPal', status: 'completed' },
  { id: 'TXN-004', invoiceId: 'INV-2024-008', client: 'Wayne Enterprises', amount: 89000, date: '2024-04-22', method: 'Bank Transfer', status: 'failed' },
  { id: 'TXN-005', invoiceId: 'INV-2024-010', client: 'Oscorp', amount: 32000, date: '2024-04-20', method: 'Credit Card', status: 'completed' },
];

const Payments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  const getStatusStyle = (status) => {
    switch(status) {
      case 'completed': return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'processing': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'failed': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-text-muted bg-white/5 border-white/10';
    }
  };

  const filteredPayments = MOCK_PAYMENTS.filter(pay => {
    return pay.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
           pay.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
           pay.invoiceId.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Payment History</h2>
          <p className="text-text-muted text-sm mt-1">Track your earnings and transaction statuses</p>
        </div>
        <button className="btn-premium bg-[linear-gradient(135deg,#6366f1_0%,#3b82f6_100%)] py-2.5 px-5 shadow-[0_0_15px_rgba(59,130,246,0.3)] whitespace-nowrap">
          <Download size={18} /> Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <DollarSign className="text-green-400" size={24} />
            </div>
            <span className="text-green-400 text-xs font-bold px-2 py-1 bg-green-500/10 rounded-full flex items-center gap-1"><ArrowUpRight size={12}/> +12.5%</span>
          </div>
          <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1 relative z-10">Total Earnings</p>
          <h3 className="text-3xl font-bold text-white relative z-10">₹8,45,000</h3>
        </div>
        
        <div className="glass-card p-6 flex flex-col group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <CalendarIcon className="text-blue-400" size={24} />
            </div>
          </div>
          <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1 relative z-10">This Month</p>
          <h3 className="text-3xl font-bold text-white relative z-10">₹1,42,000</h3>
        </div>
        
        <div className="glass-card p-6 flex flex-col group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <Wallet className="text-orange-400" size={24} />
            </div>
          </div>
          <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1 relative z-10">Processing</p>
          <h3 className="text-3xl font-bold text-white relative z-10">₹62,500</h3>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="glass-card p-4 flex flex-col md:flex-row gap-4 justify-between items-center z-20 mt-2">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions, clients, or invoices..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-colors text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <select 
              className="bg-white/5 border border-white/10 text-sm text-white rounded-xl py-2.5 pl-10 pr-8 outline-none appearance-none cursor-pointer hover:bg-white/10 transition-colors"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="this_week">This Week</option>
              <option value="this_month">This Month</option>
            </select>
          </div>
          <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-muted hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Payments Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-text-muted font-semibold">
                <th className="p-4 pl-6">Transaction ID</th>
                <th className="p-4">Date</th>
                <th className="p-4">Client / Invoice</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Method</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPayments.length > 0 ? (
                filteredPayments.map((pay) => (
                  <tr key={pay.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="p-4 pl-6">
                      <span className="font-bold text-white group-hover:text-blue-400 transition-colors cursor-pointer">{pay.id}</span>
                    </td>
                    <td className="p-4 text-text-muted text-sm">{pay.date}</td>
                    <td className="p-4">
                      <p className="text-text-primary text-sm font-bold">{pay.client}</p>
                      <p className="text-text-muted text-xs">{pay.invoiceId}</p>
                    </td>
                    <td className="p-4 text-white font-bold tracking-tight">₹{pay.amount.toLocaleString()}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <CreditCard size={14} className="text-text-muted" /> {pay.method}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusStyle(pay.status)} inline-block`}>
                        {pay.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                        <DollarSign className="text-text-muted" size={32} />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">No Payments Found</h3>
                      <p className="text-text-muted text-sm max-w-sm">No transactions match your current search criteria.</p>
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

export default Payments;
