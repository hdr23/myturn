import React from 'react';
import { User, WatchLog } from '../types';
import { Crown, Scale } from 'lucide-react';

interface DashboardProps {
  users: [User, User];
  logs: WatchLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ users, logs }) => {
  // Calculate stats in hours
  const user1Total = logs
    .filter(l => l.userId === users[0].id)
    .reduce((acc, curr) => acc + curr.durationHours, 0);
  
  const user2Total = logs
    .filter(l => l.userId === users[1].id)
    .reduce((acc, curr) => acc + curr.durationHours, 0);

  const difference = user1Total - user2Total;
  
  // Logic: The person who has watched LESS is owed time.
  const owedUser = difference > 0 ? users[1] : users[0];
  const debtUser = difference > 0 ? users[0] : users[1];
  const owedAmount = Math.abs(difference);
  const isEven = Math.abs(difference) < 0.1;

  return (
    <div className="flex flex-col space-y-8 animate-fade-in w-full max-w-md mx-auto pt-4">
      
      {/* Main Status Display */}
      <div className="text-center space-y-4">
        {isEven ? (
           <div className="glass-panel rounded-3xl p-10 flex flex-col items-center justify-center space-y-4 border-t border-white/10 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
             <Scale size={48} className="text-emerald-400 opacity-80" />
             <h2 className="text-3xl font-thin tracking-widest text-white uppercase">All Even</h2>
             <p className="text-slate-500 font-light">The remote is up for grabs.</p>
           </div>
        ) : (
           <div className="glass-panel rounded-3xl p-10 flex flex-col items-center justify-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.5)]"></div>
             
             <p className="text-xs font-bold tracking-[0.3em] text-indigo-300 uppercase mb-4">Current Turn</p>
             
             <div className="flex items-center space-x-3 mb-2">
                <Crown size={24} className="text-yellow-400 fill-yellow-400/20" />
                <h2 className="text-4xl font-bold text-white tracking-tight">{owedUser.name}</h2>
             </div>
             
             <p className="text-slate-400 font-light text-sm mb-6">
               is owed <span className="text-white font-semibold">{owedAmount.toFixed(1)} hours</span>
             </p>

             <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden flex">
                <div style={{ width: '100%' }} className="bg-indigo-500/50"></div>
             </div>
           </div>
        )}
      </div>

      {/* Comparison Stats */}
      <div className="grid grid-cols-2 gap-4">
        {[users[0], users[1]].map((user, idx) => {
            const total = idx === 0 ? user1Total : user2Total;
            return (
                <div key={user.id} className="glass-panel rounded-2xl p-5 flex flex-col justify-between min-h-[100px] hover:bg-white/5 transition-colors">
                    <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">{user.name}</span>
                    <div className="flex items-baseline space-x-1 mt-2">
                        <span className="text-3xl font-light text-white">{total.toFixed(1)}</span>
                        <span className="text-xs text-slate-600 font-medium">HRS</span>
                    </div>
                </div>
            );
        })}
      </div>
      
    </div>
  );
};

export default Dashboard;