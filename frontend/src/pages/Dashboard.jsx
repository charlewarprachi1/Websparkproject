import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import RevenueChart from '../components/RevenueChart';
import InvoiceStatusPie from '../components/InvoiceStatusPie';
import TopClients from '../components/TopClients';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    paid: 0,
    pending: 0,
    overdue: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(storedUser));
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/invoices');
      const data = res.data.data.invoices;
      setInvoices(data);

      // Calculate stats
      const totalRevenue = data.reduce((acc, inv) => acc + inv.totalAmount, 0);
      const paid = data.filter(inv => inv.status === 'paid').reduce((acc, inv) => acc + inv.totalAmount, 0);
      const pending = data.filter(inv => inv.status === 'sent').reduce((acc, inv) => acc + inv.totalAmount, 0);
      const overdue = data.filter(inv => inv.status === 'cancelled').reduce((acc, inv) => acc + inv.totalAmount, 0); // cancelled as proxy for overdue in this demo

      setStats({ totalRevenue, paid, pending, overdue });
    } catch (err) {
      console.error('Failed to fetch data', err);
    }
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in pb-10">
      {/* Page Title & Actions */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Business Overview</h2>
          <p className="text-sm text-text-muted">Welcome back! Here's what's happening with your business today.</p>
        </div>
        <button 
          onClick={() => navigate('/invoices/new')}
          className="btn-premium py-2.5 px-6 shadow-[0_0_20px_rgba(99,102,241,0.25)] flex items-center gap-2"
        >
          <Plus size={18} /> <span>Create New Invoice</span>
        </button>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          title="Total Revenue" 
          value={`₹${stats.totalRevenue.toLocaleString()}`} 
          icon={<TrendingUp size={20} />} 
          trend="up" 
          trendValue="18.5%" 
          color="text-indigo-400"
        />
        <StatCard 
          title="Paid Invoices" 
          value={`₹${stats.paid.toLocaleString()}`} 
          icon={<CheckCircle size={20} />} 
          trend="up" 
          trendValue="12.3%" 
          color="text-emerald-400"
        />
        <StatCard 
          title="Pending Invoices" 
          value={`₹${stats.pending.toLocaleString()}`} 
          icon={<Clock size={20} />} 
          trend="down" 
          trendValue="5.2%" 
          color="text-amber-400"
        />
        <StatCard 
          title="Overdue Invoices" 
          value={`₹${stats.overdue.toLocaleString()}`} 
          icon={<AlertCircle size={20} />} 
          trend="down" 
          trendValue="8.1%" 
          color="text-rose-400"
        />
      </div>

      {/* Main Analytics Row */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 md:gap-8">
        <div className="xl:col-span-3">
          <RevenueChart />
        </div>
        <div className="xl:col-span-1">
          <InvoiceStatusPie />
        </div>
      </div>

      {/* Secondary Data Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Top Clients Table */}
        <div className="lg:col-span-5">
          <TopClients />
        </div>
        
        {/* GST Summary & Recent Activity */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* GST Summary Card */}
          <div className="glass-card p-6 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xs font-black text-text-muted uppercase tracking-widest flex items-center gap-2">
                <FileText size={14} className="text-primary" /> Tax Liability
              </h4>
              <div className="text-[10px] bg-white/5 px-2 py-1 rounded text-text-secondary border border-white/10 uppercase font-bold">This Month</div>
            </div>
            
            <div className="flex flex-col gap-4 mb-6">
              <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl group hover:border-primary/30 transition-colors">
                <p className="text-[10px] text-text-muted font-bold uppercase mb-1">Total GST Collected</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black text-white group-hover:text-primary transition-colors">₹1,45,000</span>
                  <ArrowRight size={16} className="text-text-muted opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" />
                </div>
              </div>
              <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl group hover:border-accent/30 transition-colors">
                <p className="text-[10px] text-text-muted font-bold uppercase mb-1">Input Tax Credit</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black text-white group-hover:text-accent transition-colors">₹98,000</span>
                  <ArrowRight size={16} className="text-text-muted opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" />
                </div>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-white/5">
              <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white transition-all">
                Download GST Report
              </button>
            </div>
          </div>

          {/* Recent Invoices Card */}
          <div className="glass-card p-6 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xs font-black text-text-muted uppercase tracking-widest flex items-center gap-2">
                <Clock size={14} className="text-secondary" /> Recent Sales
              </h4>
              <button className="text-[10px] font-black text-primary uppercase hover:underline">View All</button>
            </div>
            
            <div className="space-y-4 flex-1">
              {invoices.slice(0, 4).map((inv) => (
                <div key={inv._id} className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                      <FileText size={14} className="text-text-muted group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-none mb-1">{inv.invoiceNumber}</p>
                      <p className="text-[10px] text-text-muted truncate max-w-[80px]">{inv.clientId?.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-white leading-none mb-1">₹{inv.totalAmount.toLocaleString()}</p>
                    <div className={`w-1.5 h-1.5 rounded-full ml-auto ${inv.status === 'paid' ? 'bg-green-400' : 'bg-orange-400'} shadow-[0_0_5px_currentColor]`} />
                  </div>
                </div>
              ))}
              {invoices.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full opacity-30">
                  <FileText size={24} className="mb-2" />
                  <p className="text-[10px] uppercase font-bold">No Activity</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CreditCard = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
);

export default Dashboard;
