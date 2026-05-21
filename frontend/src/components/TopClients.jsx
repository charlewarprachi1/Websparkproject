import React from 'react';

const clients = [
  { name: 'Acme Corporation', amount: 245000, initial: 'A', color: 'bg-orange-500' },
  { name: 'Globex Solutions', amount: 180000, initial: 'G', color: 'bg-blue-500' },
  { name: 'Innotech Pvt Ltd', amount: 150000, initial: 'I', color: 'bg-green-500' },
  { name: 'Stark Industries', amount: 120000, initial: 'S', color: 'bg-blue-600' },
  { name: 'Wayne Enterprises', amount: 95000, initial: 'W', color: 'bg-indigo-600' },
];

const TopClients = () => {
  const maxAmount = 245000;

  return (
    <div className="bg-[#0f172a] border border-white/5 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-8">
        <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Top Clients</h4>
        <button className="text-primary text-xs font-bold hover:underline">View All</button>
      </div>

      <div className="flex flex-col gap-6">
        {clients.map((client) => (
          <div key={client.name} className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-full ${client.color} flex items-center justify-center text-xs font-bold text-white`}>
              {client.initial}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-white">{client.name}</span>
                <span className="text-sm font-bold text-white">₹{client.amount.toLocaleString()}</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary" 
                  style={{ width: `${(client.amount / maxAmount) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopClients;
