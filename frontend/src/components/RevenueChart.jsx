import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '1 May', revenue: 50000 },
  { name: '6 May', revenue: 80000 },
  { name: '11 May', revenue: 65000 },
  { name: '16 May', revenue: 95000 },
  { name: '21 May', revenue: 85000 },
  { name: '26 May', revenue: 110000 },
  { name: '31 May', revenue: 90000 },
];

const RevenueChart = () => {
  return (
    <div className="bg-[#0f172a] border border-white/5 rounded-2xl p-6 h-[400px] flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Revenue Overview</h4>
          <h3 className="text-2xl font-bold text-white mt-1">₹12,45,000</h3>
          <p className="text-xs text-text-muted">Total Revenue</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="bg-white/5 border border-white/10 text-xs text-white rounded-lg px-2 py-1 outline-none">
            <option>This Month</option>
          </select>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-green-500/10">
            <span className="text-[10px] font-bold text-green-400">↑ 18.5%</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10 }}
              tickFormatter={(value) => `₹${value/1000}K`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', fontSize: '12px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#6366f1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
