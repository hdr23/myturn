import React from 'react';
import { User, WatchLog } from '../types';
import { Trash2, Film, CalendarDays } from 'lucide-react';

interface HistoryListProps {
  logs: WatchLog[];
  users: [User, User];
  onDelete: (id: string) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ logs, users, onDelete }) => {
  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-700 glass-panel rounded-3xl mx-auto max-w-md">
        <Film size={48} className="mb-4 opacity-20" />
        <p className="text-sm font-light uppercase tracking-widest">History Empty</p>
      </div>
    );
  }

  // Sort logs by date descending (and then timestamp if same date)
  const sortedLogs = [...logs].sort((a, b) => b.timestamp - a.timestamp);

  const getUser = (id: string) => users.find(u => u.id === id) || users[0];

  return (
    <div className="space-y-3 w-full max-w-md mx-auto animate-fade-in pb-12">
      <div className="flex items-center space-x-2 mb-4 px-2">
         <CalendarDays size={14} className="text-slate-500" />
         <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Recent Activity</span>
      </div>
      
      {sortedLogs.map((log, index) => {
        const user = getUser(log.userId);
        
        const dateObj = new Date(log.date + 'T12:00:00');
        const dateDisplay = dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

        return (
          <div 
            key={log.id} 
            className="group relative flex items-center justify-between p-5 glass-panel rounded-2xl hover:bg-white/5 transition-colors border-transparent hover:border-white/5"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex flex-col z-10">
                <div className="flex items-center space-x-2 mb-1">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-indigo-400">
                        {dateDisplay}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500">
                        {user.name}
                    </span>
                </div>
                <span className="text-white font-medium text-lg leading-snug">{log.showName}</span>
            </div>
            
            <div className="flex items-center space-x-4 z-10 pl-4">
                 <div className="flex flex-col items-end">
                    <span className="text-xl font-light text-white">{log.durationHours}</span>
                    <span className="text-[8px] uppercase text-slate-600 font-bold tracking-wider">Hrs</span>
                 </div>
                <button 
                    onClick={() => onDelete(log.id)}
                    className="p-2 text-slate-700 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    title="Remove"
                >
                    <Trash2 size={16} />
                </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HistoryList;