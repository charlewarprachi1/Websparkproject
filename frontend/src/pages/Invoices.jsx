import React, { useState } from 'react';
import { 
  Plus, Search, Filter, MoreVertical, 
  Download, Send, Edit, Trash2, 
  ChevronLeft, ChevronRight, FileText 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Mock Data
const MOCK_INVOICES = [
  { id: 'INV-2024-001', client: 'Acme Corp', amount: 45000, date: '2024-05-01', dueDate: '2024-05-15', status: 'paid' },
  { id: 'INV-2024-002', client: 'Stark Industries', amount: 125000, date: '2024-05-03', dueDate: '2024-05-18', status: 'pending' },
  { id: 'INV-2024-003', client: 'Wayne Enterprises', amount: 89000, date: '2024-04-20', dueDate: '2024-05-05', status: 'overdue' },
  { id: 'INV-2024-004', client: 'Oscorp', amount: 32000, date: '2024-05-05', dueDate: '2024-05-20', status: 'pending' },
  { id: 'INV-2024-005', client: 'Daily Bugle', amount: 15000, date: '2024-04-25', dueDate: '2024-05-10', status: 'paid' },
];

const Invoices = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const getStatusStyle = (status) => {
    switch(status) {
      case 'paid': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'pending': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'overdue': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-white/10 text-white border-white/20';
    }
  };

  const filteredInvoices = MOCK_INVOICES.filter(inv => {
    const matchesSearch = inv.client.toLowerCase().includes(searchTerm.toLowerCase()) || inv.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-8 animate-fade-in pb-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">Invoice Management</h2>
          <p className="text-sm text-text-muted">Generate, track and manage all your client billing in one place.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
            <Download size={18} /> <span>Export CSV</span>
          </button>
          <button 
            onClick={() => navigate('/invoices/new')}
            className="flex-1 md:flex-none btn-premium py-2.5 px-6 shadow-[0_0_20px_rgba(99,102,241,0.25)] flex items-center justify-center gap-2"
          >
            <Plus size={18} /> <span>Create New Invoice</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-card p-4 flex flex-col lg:flex-row gap-4 items-center">
        <div className="relative w-full lg:flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by ID, client name, or project..." 
            className="w-full bg-white/[0.03] border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all text-white placeholder:text-text-muted/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5 w-full lg:w-auto overflow-x-auto">
          {['all', 'paid', 'pending', 'overdue'].map((status) => (
            <button 
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                statusFilter === status 
                  ? 'bg-white text-bg-dark shadow-xl' 
                  : 'text-text-muted hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button className="p-2 text-text-muted hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Invoices Table Container */}
      <div className="glass-card overflow-hidden border-white/5 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Invoice ID</th>
                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Client Entity</th>
                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Amount</th>
                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Due Date</th>
                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Status</th>
                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/[0.03] transition-all group">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                          <FileText size={18} className="text-primary" />
                        </div>
                        <span className="font-black text-white group-hover:text-primary transition-colors cursor-pointer tracking-tight">{inv.id}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white leading-none mb-1">{inv.client}</span>
                        <span className="text-[10px] text-text-muted font-medium">Billed on {inv.date}</span>
                      </div>
                    </td>
                    <td className="p-6 text-lg font-black text-white tracking-tight">₹{inv.amount.toLocaleString()}</td>
                    <td className="p-6 text-sm font-medium text-text-secondary">{inv.dueDate}</td>
                    <td className="p-6">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusStyle(inv.status)}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-text-muted hover:text-white hover:border-white/20 transition-all">
                          <Send size={16} />
                        </button>
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-text-muted hover:text-white hover:border-white/20 transition-all">
                          <Edit size={16} />
                        </button>
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-20 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/5 flex items-center justify-center mb-6">
                        <FileText className="text-text-muted" size={40} />
                      </div>
                      <h3 className="text-xl font-black text-white mb-2">No Records Found</h3>
                      <p className="text-text-muted text-sm max-w-sm mx-auto">We couldn't find any invoices matching your search or filters. Try adjusting your criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Modern Pagination */}
        <div className="p-6 border-t border-white/5 flex items-center justify-between bg-white/[0.01]">
          <div className="text-xs font-bold text-text-muted uppercase tracking-widest">
            Displaying <span className="text-white">{filteredInvoices.length}</span> of {MOCK_INVOICES.length} invoices
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl border border-white/10 text-text-muted hover:bg-white/5 disabled:opacity-30 transition-all" disabled>
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-1">
              <button className="w-9 h-9 rounded-xl bg-primary text-white text-xs font-black shadow-lg shadow-primary/20">1</button>
              <button className="w-9 h-9 rounded-xl text-text-muted text-xs font-bold hover:bg-white/5 transition-all">2</button>
            </div>
            <button className="p-2 rounded-xl border border-white/10 text-text-muted hover:bg-white/5 transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoices;
