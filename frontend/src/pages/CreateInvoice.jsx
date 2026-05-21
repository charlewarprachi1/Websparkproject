import React, { useState } from 'react';
import { 
  Save, 
  Trash2, 
  Plus, 
  Download, 
  Send, 
  User, 
  Calendar, 
  FileText,
  IndianRupee,
  ChevronLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CreateInvoice = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([
    { id: 1, description: '', quantity: 1, rate: 0, amount: 0 }
  ]);

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', quantity: 1, rate: 0, amount: 0 }]);
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id, field, value) => {
    const updatedItems = items.map(item => {
      if (item.id === id) {
        const newItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          newItem.amount = newItem.quantity * newItem.rate;
        }
        return newItem;
      }
      return item;
    });
    setItems(updatedItems);
  };

  const subtotal = items.reduce((acc, item) => acc + item.amount, 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  return (
    <div className="flex flex-col gap-8 animate-fade-in pb-20">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-[#050b18]/40 p-8 rounded-[2rem] border border-white/5 backdrop-blur-xl">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/invoices')}
            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-text-muted hover:text-white hover:bg-white/10 transition-all group"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight">Draft New Invoice</h2>
            <p className="text-sm text-text-muted">Fill in the details below to generate a professional billing document.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            <Save size={18} /> <span>Save Draft</span>
          </button>
          <button className="flex-1 md:flex-none btn-premium py-3 px-8 shadow-[0_10px_30px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2">
            <Send size={18} /> <span>Publish & Send</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Form Construction Area */}
        <div className="lg:col-span-8 space-y-8">
          {/* Client & Billing Info */}
          <div className="glass-card p-10">
            <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <User size={20} className="text-primary" />
              </div>
              <h3 className="text-xl font-black text-white">Client Information</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Select Customer</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                  <select className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-primary/50 outline-none transition-all appearance-none cursor-pointer">
                    <option value="" className="bg-[#0f172a]">Select an existing client...</option>
                    <option value="1" className="bg-[#0f172a]">Acme Global Solutions</option>
                    <option value="2" className="bg-[#0f172a]">Stark Enterprises</option>
                    <option value="3" className="bg-[#0f172a]">Wayne Tech</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Reference Number</label>
                <div className="relative group">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                  <input 
                    type="text" 
                    defaultValue="INV-2024-009" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-primary/50 outline-none transition-all" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Issuance Date</label>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                  <input 
                    type="date" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-primary/50 outline-none transition-all" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Payment Deadline</label>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                  <input 
                    type="date" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:border-primary/50 outline-none transition-all" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Item List */}
          <div className="glass-card p-10">
            <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Plus size={20} className="text-indigo-400" />
                </div>
                <h3 className="text-xl font-black text-white">Service Items</h3>
              </div>
              <button 
                onClick={addItem}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-primary uppercase tracking-widest hover:bg-primary/10 transition-all flex items-center gap-2"
              >
                <Plus size={14} /> Add Line Item
              </button>
            </div>

            <div className="space-y-6">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-6 px-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">
                <div className="col-span-6">Description / Item Name</div>
                <div className="col-span-2">Qty</div>
                <div className="col-span-2">Unit Price</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>

              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-6 items-center bg-white/[0.02] p-6 rounded-3xl border border-white/5 group hover:border-white/20 transition-all relative">
                  <div className="col-span-6">
                    <input 
                      type="text" 
                      placeholder="e.g. Website Development Service" 
                      className="w-full bg-transparent border-none text-white text-sm font-bold focus:ring-0 placeholder:text-text-muted/20"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                    />
                  </div>
                  <div className="col-span-2">
                    <input 
                      type="number" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-white text-sm font-bold focus:border-primary outline-none transition-all"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value))}
                    />
                  </div>
                  <div className="col-span-2">
                    <input 
                      type="number" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-white text-sm font-bold focus:border-primary outline-none transition-all"
                      value={item.rate}
                      onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value))}
                    />
                  </div>
                  <div className="col-span-2 flex items-center justify-between pl-6">
                    <span className="text-sm font-black text-white">₹{item.amount.toLocaleString()}</span>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-rose-400 hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Financial Summary Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-10 bg-gradient-to-br from-[#0f172a] to-[#1e1b4b] border-indigo-500/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <h3 className="text-xl font-black text-white mb-8 border-b border-white/10 pb-6">Payment Summary</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Gross Subtotal</span>
                <span className="text-lg font-bold text-white">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Taxation (GST 18%)</span>
                <span className="text-lg font-bold text-emerald-400">+ ₹{gst.toLocaleString()}</span>
              </div>
              <div className="pt-8 mt-4 border-t border-white/10">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Total Receivable</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white tracking-tighter">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                <FileText size={16} className="text-amber-400" />
              </div>
              <h3 className="text-sm font-black text-white uppercase tracking-widest">Internal Notes</h3>
            </div>
            <textarea 
              rows="5" 
              placeholder="Terms and conditions, bank details, or internal memos..." 
              className="w-full bg-white/[0.03] border border-white/5 rounded-2xl p-5 text-white text-sm font-medium focus:border-primary/50 outline-none transition-all resize-none mb-6 placeholder:text-text-muted/30"
            ></textarea>
            <div className="p-6 bg-white/[0.03] rounded-3xl border border-white/5 border-dashed group cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-text-muted group-hover:text-primary transition-colors">
                  <Download size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Attachments</p>
                  <p className="text-[10px] text-text-muted">Upload PO or receipts (10MB max)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateInvoice;
