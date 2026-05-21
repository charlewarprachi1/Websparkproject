import React, { useState } from 'react';
import { Plus, Search, Building2, Mail, Phone, ExternalLink, MoreHorizontal, UserPlus } from 'lucide-react';

const MOCK_CLIENTS = [
  { id: 1, name: 'Acme Corp', contact: 'John Doe', email: 'john@acmecorp.com', phone: '+91 98765 43210', status: 'active', invoices: 12, revenue: 450000 },
  { id: 2, name: 'Stark Industries', contact: 'Tony Stark', email: 'tony@stark.com', phone: '+91 98765 43211', status: 'active', invoices: 8, revenue: 1250000 },
  { id: 3, name: 'Wayne Enterprises', contact: 'Bruce Wayne', email: 'bruce@wayne.com', phone: '+91 98765 43212', status: 'inactive', invoices: 3, revenue: 89000 },
  { id: 4, name: 'Oscorp', contact: 'Norman Osborn', email: 'norman@oscorp.com', phone: '+91 98765 43213', status: 'active', invoices: 5, revenue: 320000 },
];

const Clients = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = MOCK_CLIENTS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-10">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-card/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-2xl font-bold font-heading text-white">Client Directory</h2>
          <p className="text-text-muted text-sm mt-1">Manage your customer relationships and details</p>
        </div>
        <button className="btn-premium bg-[linear-gradient(135deg,#a855f7_0%,#ec4899_100%)] py-2.5 px-5 shadow-[0_0_15px_rgba(168,85,247,0.3)] whitespace-nowrap">
          <UserPlus size={18} /> Add New Client
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Search clients by name or email..." 
          className="w-full glass-card py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-secondary transition-all text-white placeholder:text-text-muted/70 shadow-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Client Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
        {filteredClients.map((client) => (
          <div key={client.id} className="glass-card p-6 flex flex-col group hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Building2 className="text-white" size={20} />
              </div>
              <button className="text-text-muted hover:text-white transition-colors p-1">
                <MoreHorizontal size={20} />
              </button>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-secondary transition-colors">{client.name}</h3>
              <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                client.status === 'active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-white/5 text-text-muted border border-white/10'
              }`}>
                {client.status}
              </span>
            </div>

            <div className="space-y-3 flex-1 mb-6">
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center shrink-0">
                  <Mail size={12} className="text-text-muted" />
                </div>
                <span className="truncate">{client.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center shrink-0">
                  <Phone size={12} className="text-text-muted" />
                </div>
                <span>{client.phone}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mt-auto">
              <div>
                <p className="text-[10px] text-text-muted uppercase font-bold mb-0.5">Invoices</p>
                <p className="text-white font-bold">{client.invoices}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-text-muted uppercase font-bold mb-0.5">Revenue</p>
                <p className="text-green-400 font-bold tracking-tight">₹{(client.revenue/1000).toFixed(1)}k</p>
              </div>
            </div>

            <button className="mt-6 w-full py-2 rounded-xl border border-white/10 text-sm font-semibold text-text-primary hover:bg-white/5 hover:border-white/20 transition-all flex items-center justify-center gap-2 group-hover:bg-secondary/10 group-hover:border-secondary/30 group-hover:text-white">
              View Profile <ExternalLink size={14} />
            </button>
          </div>
        ))}
        
        {/* Add New Client Card (Always visible at end) */}
        <div className="glass-card p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/5 hover:border-dashed hover:border-secondary/50 border-2 border-dashed border-white/10 transition-all min-h-[320px] group">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-secondary/20 transition-all">
            <Plus className="text-text-muted group-hover:text-secondary" size={24} />
          </div>
          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-secondary transition-colors">Add Client</h3>
          <p className="text-xs text-text-muted max-w-[200px]">Create a new client profile to start billing them.</p>
        </div>
      </div>
    </div>
  );
};

export default Clients;
