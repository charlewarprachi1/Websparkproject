import React, { useState } from 'react';
import { 
  Plus, Search, FileSearch, ArrowRightCircle,
  CheckCircle, XCircle, Clock, Edit, Trash2, Download
} from 'lucide-react';

// Mock Data
const MOCK_ESTIMATES = [
  { id: 'EST-2024-001', client: 'Acme Corp', amount: 85000, date: '2024-05-08', validUntil: '2024-06-08', status: 'approved' },
  { id: 'EST-2024-002', client: 'Stark Industries', amount: 250000, date: '2024-05-09', validUntil: '2024-06-09', status: 'pending' },
  { id: 'EST-2024-003', client: 'Wayne Enterprises', amount: 45000, date: '2024-05-02', validUntil: '2024-06-02', status: 'rejected' },
  { id: 'EST-2024-004', client: 'Oscorp', amount: 120000, date: '2024-04-15', validUntil: '2024-05-15', status: 'expired' },
];

const Estimates = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusStyle = (status) => {
    switch(status) {
      case 'approved': return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'pending': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'rejected': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'expired': return 'text-text-muted bg-white/5 border-white/10';
      default: return 'text-text-muted bg-white/5 border-white/10';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'approved': return <CheckCircle size={12} className="mr-1" />;
      case 'pending': return <Clock size={12} className="mr-1" />;
      case 'rejected': return <XCircle size={12} className="mr-1" />;
      default: return null;
    }
  };

  const filteredEstimates = MOCK_ESTIMATES.filter(est => 
    est.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
    est.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Estimates & Quotes</h2>
          <p className="text-text-muted text-sm mt-1">Create professional quotes and convert them to invoices</p>
        </div>
        <button className="btn-premium bg-[linear-gradient(135deg,#f97316_0%,#ef4444_100%)] py-2.5 px-5 shadow-[0_0_15px_rgba(249,115,22,0.3)] whitespace-nowrap">
          <Plus size={18} /> Create Estimate
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Search estimates or clients..." 
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-colors text-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Estimates Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-text-muted font-semibold">
                <th className="p-4 pl-6">Estimate ID</th>
                <th className="p-4">Client</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Date</th>
                <th className="p-4">Valid Until</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredEstimates.length > 0 ? (
                filteredEstimates.map((est) => (
                  <tr key={est.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                          <FileSearch size={14} />
                        </div>
                        <span className="font-bold text-white group-hover:text-orange-400 transition-colors cursor-pointer">{est.id}</span>
                      </div>
                    </td>
                    <td className="p-4 text-text-primary text-sm font-bold">{est.client}</td>
                    <td className="p-4 text-white font-bold tracking-tight">₹{est.amount.toLocaleString()}</td>
                    <td className="p-4 text-text-muted text-sm">{est.date}</td>
                    <td className="p-4 text-text-muted text-sm">{est.validUntil}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border flex items-center w-max ${getStatusStyle(est.status)}`}>
                        {getStatusIcon(est.status)}
                        {est.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {est.status === 'approved' && (
                          <button className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 rounded-lg text-xs font-bold transition-colors flex items-center gap-1" title="Convert to Invoice">
                            <ArrowRightCircle size={14} /> Convert
                          </button>
                        )}
                        <button className="p-2 hover:bg-white/10 rounded-lg text-text-muted hover:text-white transition-colors" title="Download PDF">
                          <Download size={16} />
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
                  <td colSpan="7" className="p-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                        <FileSearch className="text-text-muted" size={32} />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">No Estimates Found</h3>
                      <p className="text-text-muted text-sm max-w-sm">You haven't created any quotes or estimates matching this search.</p>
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

export default Estimates;
