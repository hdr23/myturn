import React, { useState } from 'react';
import { User, WatchLog } from '../types';
import { Plus, Check, Calendar, Clock, Tv } from 'lucide-react';

interface LogFormProps {
  users: [User, User];
  onAddLog: (log: Omit<WatchLog, 'id' | 'timestamp'>) => void;
}

const LogForm: React.FC<LogFormProps> = ({ users, onAddLog }) => {
  const [selectedUser, setSelectedUser] = useState<string>(users[0].id);
  const [showName, setShowName] = useState('');
  const [hours, setHours] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showName || !hours || parseFloat(hours) <= 0 || !date) return;

    onAddLog({
      userId: selectedUser,
      showName,
      durationHours: parseFloat(hours),
      date,
    });

    // Reset fields but keep date as today
    setShowName('');
    setHours('');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 shadow-2xl w-full max-w-md mx-auto mt-6 border-t border-white/10">
      <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Plus size={16} />
          </div>
          <h2 className="text-sm font-bold tracking-widest text-white uppercase">Log Hours</h2>
      </div>

      <div className="space-y-6">
        {/* User Selection Toggle */}
        <div className="grid grid-cols-2 gap-3">
            {users.map(user => (
                <button
                    key={user.id}
                    type="button"
                    onClick={() => setSelectedUser(user.id)}
                    className={`
                        relative py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-2 border
                        ${selectedUser === user.id 
                            ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]' 
                            : 'bg-transparent border-white/10 text-slate-500 hover:border-white/30 hover:text-slate-300'}
                    `}
                >
                    <span>{user.name}</span>
                </button>
            ))}
        </div>

        {/* Inputs */}
        <div className="space-y-4">
            <div className="relative group">
                <div className="absolute left-0 top-3 text-slate-600 group-focus-within:text-indigo-400 transition-colors">
                    <Tv size={16} />
                </div>
                <input
                    type="text"
                    value={showName}
                    onChange={(e) => setShowName(e.target.value)}
                    placeholder="Show Title"
                    className="w-full bg-transparent border-b border-white/10 text-white py-2.5 pl-7 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-700 font-light text-sm"
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div className="relative group">
                    <div className="absolute left-0 top-3 text-slate-600 group-focus-within:text-indigo-400 transition-colors">
                        <Clock size={16} />
                    </div>
                    <input
                        type="number"
                        step="0.1"
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                        placeholder="Hours"
                        className="w-full bg-transparent border-b border-white/10 text-white py-2.5 pl-7 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-700 font-light text-sm"
                        required
                    />
                </div>
                <div className="relative group">
                     <div className="absolute left-0 top-3 text-slate-600 group-focus-within:text-indigo-400 transition-colors">
                        <Calendar size={16} />
                    </div>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-transparent border-b border-white/10 text-white py-2.5 pl-7 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-700 font-light text-sm [color-scheme:dark]"
                    />
                </div>
            </div>
        </div>

        <button
            type="submit"
            disabled={!showName || !hours}
            className="w-full bg-white text-black font-bold text-sm tracking-wider uppercase py-4 rounded-xl hover:bg-slate-200 transform transition-all active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed mt-2 shadow-lg"
        >
            Add To History
        </button>
      </div>
    </form>
  );
};

export default LogForm;