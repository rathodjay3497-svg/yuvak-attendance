import React, { useState, useEffect } from 'react';
import { yuvaksApi, usersApi } from '../api';

const avatarColors = [
  'bg-primary-fixed text-on-primary-fixed',
  'bg-secondary-fixed text-on-secondary-fixed',
  'bg-tertiary-fixed text-on-tertiary-fixed',
  'bg-primary-container text-on-primary-container',
  'bg-secondary-fixed-dim text-on-secondary-fixed',
];

const Yuvaks = () => {
  const [yuvaks, setYuvaks] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newYuvak, setNewYuvak] = useState({ name: '', phone: '', group_id: '', dob: '', address: '' });

  const groups = ['All', 'GR-A', 'GR-B', 'GR-C', 'GR-D', 'GR-E'];

  useEffect(() => {
    fetchData();
  }, [selectedGroup]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [yRes, uRes] = await Promise.all([
        yuvaksApi.getAll({ group_id: selectedGroup === 'All' ? null : selectedGroup }),
        usersApi.getMe()
      ]);
      setYuvaks(yRes.data);
      setCurrentUser(uRes.data);
    } catch (err) {
      console.error("Error fetching yuvaks:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    try {
      // If user is a leader, force their group_id
      const payload = { ...newYuvak };
      if (currentUser?.role === 'leader') {
        payload.group_id = currentUser.group_id;
      }
      
      await yuvaksApi.create(payload);
      setShowAddModal(false);
      setNewYuvak({ name: '', phone: '', group_id: '', dob: '', address: '' });
      fetchData();
    } catch (err) {
      alert("Failed to add yuvak. Ensure all fields are valid.");
    }
  };

  const filteredYuvaks = yuvaks.filter(y => 
    y.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getAttendanceColor = (pct) => {
    if (pct >= 90) return 'text-emerald-600';
    if (pct >= 75) return 'text-secondary';
    return 'text-error';
  };

  return (
    <main className="pt-8 pb-32 px-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <section className="flex justify-between items-start">
        <div className="space-y-2">
          <h2 className="text-4xl font-headline font-extrabold text-on-surface tracking-tighter">Yuvaks</h2>
          <p className="text-on-surface-variant font-body">Manage community members and track engagement.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-on-primary px-5 py-3 rounded-full font-bold text-sm shadow-lg shadow-primary/10 transition-all active:scale-95 flex items-center gap-2"
        >
          <span className="material-symbols-outlined">person_add</span>
          <span className="hidden md:inline">Register</span>
        </button>
      </section>

      {/* Filter Section */}
      <section className="space-y-4">
        <div className="bg-surface-container-low rounded-full flex items-center gap-3 px-4 py-3 border border-outline-variant/20 focus-within:border-secondary transition-all">
          <span className="material-symbols-outlined text-on-surface-variant">search</span>
          <input
            type="text"
            placeholder="Search by name..."
            className="bg-transparent border-none outline-none w-full text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {groups.map(group => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedGroup === group
                  ? 'bg-secondary text-on-secondary shadow-md shadow-secondary/20'
                  : 'bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-fixed-dim'
              }`}
            >
              {group === 'All' ? 'Every Group' : group}
            </button>
          ))}
        </div>
      </section>

      {/* Yuvak List */}
      {loading ? (
        <div className="space-y-3 animate-pulse">
           {[1,2,3,4].map(i => <div key={i} className="h-20 bg-surface-container-low rounded-2xl"></div>)}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredYuvaks.map((y, i) => (
            <div key={y.id} className="bg-surface-container-lowest p-5 rounded-2xl editorial-shadow border border-outline-variant/10 flex items-center gap-4 transition-all hover:translate-y-[-2px] group">
              <div className={`h-11 w-11 rounded-full ${avatarColors[i % avatarColors.length]} flex items-center justify-center font-black text-xs`}>
                {y.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-on-surface">{y.name}</p>
                <p className="text-[11px] text-on-surface-variant">{y.group_id} · {y.phone}</p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-headline font-black ${getAttendanceColor(y.attendance_pct)}`}>{y.attendance_pct}%</p>
                <p className="text-[9px] uppercase font-bold text-on-surface-variant">Attendance</p>
              </div>
              <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
            </div>
          ))}

          {filteredYuvaks.length === 0 && (
             <div className="text-center py-20 opacity-40">
               <span className="material-symbols-outlined text-6xl">person_off</span>
               <p className="font-bold mt-2">No yuvaks found</p>
             </div>
          )}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="relative z-10 bg-surface w-full md:max-w-lg md:rounded-[2rem] rounded-t-[2rem] p-8 space-y-6 editorial-shadow animate-slide-down">
            <h3 className="text-2xl font-headline font-extrabold">New Registration</h3>
            
            <div className="space-y-4">
              <input 
                type="text" placeholder="Full Name" 
                className="w-full bg-surface-container-low p-4 rounded-xl border-none outline-none"
                value={newYuvak.name} onChange={e => setNewYuvak({...newYuvak, name: e.target.value})}
              />
              <input 
                type="tel" placeholder="Phone Number" 
                className="w-full bg-surface-container-low p-4 rounded-xl border-none outline-none"
                value={newYuvak.phone} onChange={e => setNewYuvak({...newYuvak, phone: e.target.value})}
              />
              {currentUser?.role === 'admin' && (
                <select 
                  className="w-full bg-surface-container-low p-4 rounded-xl border-none outline-none"
                  value={newYuvak.group_id} onChange={e => setNewYuvak({...newYuvak, group_id: e.target.value})}
                >
                  <option value="">Select Group</option>
                  {['GR-A', 'GR-B', 'GR-C', 'GR-D', 'GR-E'].map(g => <option key={g}>{g}</option>)}
                </select>
              )}
              <input 
                type="date" placeholder="DOB" 
                className="w-full bg-surface-container-low p-4 rounded-xl border-none outline-none"
                value={newYuvak.dob} onChange={e => setNewYuvak({...newYuvak, dob: e.target.value})}
              />
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-4 bg-surface-container-low rounded-xl font-bold">Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-4 bg-primary text-on-primary rounded-xl font-bold">Register</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Yuvaks;
