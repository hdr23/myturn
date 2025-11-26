import React, { useState, useEffect } from 'react';
import { INITIAL_USERS, MOCK_LOGS } from './constants';
import { WatchLog, User, Tab } from './types';
import Dashboard from './components/Dashboard';
import LogForm from './components/LogForm';
import HistoryList from './components/HistoryList';
import ParticlesBackground from './components/ParticlesBackground';
import { LayoutGrid, History, UserPen, X, Check, Tv } from 'lucide-react';

const App: React.FC = () => {
  // Load users from local storage if available to persist name changes
  const [users, setUsers] = useState<[User, User]>(() => {
    try {
        const savedUsers = localStorage.getItem('tv_users');
        return savedUsers ? JSON.parse(savedUsers) : INITIAL_USERS;
    } catch {
        return INITIAL_USERS;
    }
  });

  const [logs, setLogs] = useState<WatchLog[]>(() => {
    try {
        const saved = localStorage.getItem('tv_logs');
        return saved ? JSON.parse(saved) : MOCK_LOGS;
    } catch {
        return MOCK_LOGS;
    }
  });

  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [editingUsers, setEditingUsers] = useState<[User, User]>(users);

  useEffect(() => {
    localStorage.setItem('tv_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('tv_users', JSON.stringify(users));
  }, [users]);

  const addLog = (newLogData: Omit<WatchLog, 'id' | 'timestamp'>) => {
    const newLog: WatchLog = {
      ...newLogData,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setLogs(prev => [newLog, ...prev]);
    setActiveTab(Tab.DASHBOARD); 
  };

  const deleteLog = (id: string) => {
    setLogs(prev => prev.filter(l => l.id !== id));
  };

  const saveSettings = () => {
    setUsers(editingUsers);
    setShowNameEdit(false);
  };

  return (
    <div className="relative min-h-screen text-slate-200 font-sans selection:bg-indigo-500/30">
      <ParticlesBackground />
      
      <div className="relative z-10 max-w-lg mx-auto min-h-screen flex flex-col px-6 pt-8 pb-10">
        
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
                <Tv className="text-indigo-400" size={28} />
                <h1 className="text-2xl font-light tracking-[0.2em] uppercase text-white">
                    My<span className="font-bold text-indigo-400">Turn</span>
                </h1>
            </div>
            <button 
                onClick={() => {
                    setEditingUsers(users);
                    setShowNameEdit(true);
                }}
                className="flex items-center space-x-2 px-4 py-2 rounded-full glass-panel hover:bg-white/10 transition-colors text-slate-400 hover:text-white"
            >
                <span className="text-[10px] font-bold uppercase tracking-wider">Names</span>
                <UserPen size={14} />
            </button>
        </header>

        {/* Navigation */}
        <nav className="flex items-center justify-center p-1 rounded-2xl mb-8 glass-panel w-full max-w-xs mx-auto">
            <button 
                onClick={() => setActiveTab(Tab.DASHBOARD)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === Tab.DASHBOARD ? 'bg-white text-black shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
                <LayoutGrid size={14} />
                <span>Balance</span>
            </button>
            <button 
                onClick={() => setActiveTab(Tab.HISTORY)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === Tab.HISTORY ? 'bg-white text-black shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
                <History size={14} />
                <span>History</span>
            </button>
        </nav>

        {/* Main Content */}
        <main className="flex-1 w-full">
            {activeTab === Tab.DASHBOARD && (
                <>
                    <Dashboard users={users} logs={logs} />
                    <LogForm users={users} onAddLog={addLog} />
                </>
            )}

            {activeTab === Tab.HISTORY && (
                 <HistoryList logs={logs} users={users} onDelete={deleteLog} />
            )}
        </main>

        {/* Change Names Modal */}
        {showNameEdit && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
                <div className="absolute inset-0 bg-black/95" onClick={() => setShowNameEdit(false)} />
                <div className="relative bg-[#0f0f0f] border border-white/10 rounded-3xl p-8 w-full max-w-sm shadow-2xl animate-fade-in-up">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-white">Edit Names</h3>
                        <button onClick={() => setShowNameEdit(false)} className="text-slate-500 hover:text-white transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">Partner 1</label>
                            <input 
                                type="text" 
                                value={editingUsers[0].name}
                                onChange={(e) => setEditingUsers([ { ...editingUsers[0], name: e.target.value }, editingUsers[1] ])}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-700 font-light"
                                placeholder="Name"
                            />
                        </div>
                         <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">Partner 2</label>
                            <input 
                                type="text" 
                                value={editingUsers[1].name}
                                onChange={(e) => setEditingUsers([ editingUsers[0], { ...editingUsers[1], name: e.target.value } ])}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-700 font-light"
                                placeholder="Name"
                            />
                        </div>
                    </div>

                    <button 
                        onClick={saveSettings}
                        className="w-full mt-8 bg-white text-black font-bold text-sm uppercase tracking-widest py-4 rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center space-x-2"
                    >
                        <Check size={16} />
                        <span>Save Names</span>
                    </button>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default App;