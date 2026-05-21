import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, icon, trend, trendValue, color }) => {
  return (
    <div className="bg-[#0f172a] border border-white/5 rounded-3xl p-5 flex flex-col justify-between h-full group hover:border-white/10 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${color.replace('text-', 'bg-')}/10 border border-white/5`}>
          <div className={`${color}`}>
            {icon}
          </div>
        </div>
        <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-wider ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'} bg-white/5 px-2 py-1 rounded-lg`}>
          {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trendValue}
        </div>
      </div>
      
      <div className="flex flex-col gap-1">
        <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.15em]">{title}</p>
        <h3 className="text-2xl font-black text-white tracking-tight leading-none group-hover:text-primary transition-colors">{value}</h3>
        <p className="text-[9px] text-text-muted font-medium mt-1">vs. previous period</p>
      </div>
    </div>
  );
};

export default StatCard;
