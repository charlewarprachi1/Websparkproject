import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Paid', value: 60, color: '#22c55e' },
  { name: 'Unpaid', value: 40, color: '#f59e0b' },
  { name: 'Overdue', value: 20, color: '#ef4444' },
];

const InvoiceStatusPie = () => {
  return (
    <div className="bg-[#0f172a] border border-white/5 rounded-2xl p-6 flex flex-col items-center">
      <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider self-start mb-6">Invoice Status</h4>
      
      <div className="h-[200px] w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-white">120</span>
          <span className="text-[10px] text-text-muted uppercase">Total</span>
        </div>
      </div>

      <div className="w-full mt-6 flex flex-col gap-3">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-text-secondary">{item.name}</span>
            </div>
            <span className="text-xs font-bold text-white">{item.value} ({Math.round(item.value/1.2)}%)</span>
          </div>
        ))}
      </div>

      <button className="mt-6 text-primary text-xs font-bold hover:underline flex items-center gap-1">
        View All Invoices →
      </button>
    </div>
  );
};

export default InvoiceStatusPie;
