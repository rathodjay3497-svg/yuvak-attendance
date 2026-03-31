import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { eventsApi, yuvaksApi, attendanceApi, usersApi } from '../api';

const avatarColors = [
  'bg-primary-fixed text-on-primary-fixed',
  'bg-secondary-fixed text-on-secondary-fixed',
  'bg-tertiary-fixed text-on-tertiary-fixed',
  'bg-primary-container text-on-primary-container',
  'bg-secondary-fixed-dim text-on-secondary-fixed',
];

const MarkAttendance = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const eventIdFromUrl = searchParams.get('eventId');

  const [currentUser, setCurrentUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(eventIdFromUrl || '');
  const [yuvaks, setYuvaks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [attendance, setAttendance] = useState({}); // { yuvakId: 'present' | 'absent' }
  const [submitting, setSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    initPage();
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      fetchYuvaksForEvent(selectedEventId);
    }
  }, [selectedEventId]);

  const initPage = async () => {
    try {
      setLoading(true);
      const [uRes, eRes] = await Promise.all([
        usersApi.getMe(),
        eventsApi.getAll('all') // Use 'all' or upcoming
      ]);
      setCurrentUser(uRes.data);
      setEvents(eRes.data);
      if (!selectedEventId && eRes.data.length > 0) {
        setSelectedEventId(eRes.data[0].id);
      }
    } catch (err) {
      console.error("Init error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchYuvaksForEvent = async (evId) => {
    try {
      setLoading(true);
      const event = events.find(e => e.id === evId) || (await eventsApi.getOne(evId)).data;
      
      // Determine which group to fetch
      // Rule: If event is "All", fetch based on user role (All for Admin, Group for Leader)
      // Rule: If event has specific "group_id", fetch only that group.
      let groupId = event.group_id === 'All' ? null : event.group_id;
      
      const yRes = await yuvaksApi.getAll({ group_id: groupId });
      setYuvaks(yRes.data);
      
      // Reset attendance state for new list
      setAttendance({});
    } catch (err) {
      console.error("Yuvak fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredYuvaks = yuvaks.filter(y => 
    y.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    present: Object.values(attendance).filter(s => s === 'present').length,
    absent: Object.values(attendance).filter(s => s === 'absent').length,
    unmarked: filteredYuvaks.length - Object.keys(attendance).length
  };

  const toggleStatus = (id) => {
    setAttendance(prev => {
      const curr = prev[id];
      if (!curr) return { ...prev, [id]: 'present' };
      if (curr === 'present') return { ...prev, [id]: 'absent' };
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const markAllPresent = () => {
    const next = {};
    filteredYuvaks.forEach(y => { next[y.id] = 'present'; });
    setAttendance(next);
  };

  const handleSubmit = async () => {
    if (Object.keys(attendance).length === 0) return;
    
    try {
      setSubmitting(true);
      const records = Object.entries(attendance).map(([yuvak_id, status]) => ({
        yuvak_id, status
      }));
      
      await attendanceApi.submit({
        event_id: selectedEventId,
        records,
        submitted_by: currentUser.uid
      });
      
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        navigate('/events');
      }, 2000);
    } catch (err) {
      alert("Submission failed. Check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && yuvaks.length === 0) return <div className="p-12 text-center font-headline font-bold text-primary animate-pulse">Loading Attendance Sheet...</div>;

  return (
    <main className="pt-8 pb-32 px-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <section>
        <h2 className="text-3xl font-headline font-extrabold text-on-surface">Mark Attendance</h2>
        <p className="text-on-surface-variant text-sm mt-1">Tap members to toggle status. Press submit when done.</p>
      </section>

      {/* Event Selection Horizontal Loop */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
        {events.map(ev => (
          <button
            key={ev.id}
            onClick={() => setSelectedEventId(ev.id)}
            className={`px-5 py-3 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedEventId === ev.id 
                ? 'bg-primary text-on-primary shadow-lg shadow-primary/20 scale-105' 
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {ev.title} · {new Date(ev.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
        <input 
          type="text" 
          placeholder="Search member name..."
          className="w-full bg-surface-container-lowest border-2 border-outline-variant/10 p-4 pl-12 rounded-2xl focus:ring-0 focus:border-primary transition-all text-sm font-body"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Counter Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex flex-col items-center">
          <span className="text-xl font-headline font-black text-emerald-600">{stats.present}</span>
          <span className="text-[10px] font-bold uppercase text-emerald-700 tracking-wider">Present</span>
        </div>
        <div className="bg-error-container/20 p-4 rounded-2xl border border-error/10 flex flex-col items-center">
          <span className="text-xl font-headline font-black text-error">{stats.absent}</span>
          <span className="text-[10px] font-bold uppercase text-error tracking-wider">Absent</span>
        </div>
        <div className="bg-surface-container-high p-4 rounded-2xl flex flex-col items-center">
          <span className="text-xl font-headline font-black text-on-surface-variant">{stats.unmarked}</span>
          <span className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider">Left</span>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="flex gap-2">
        <button onClick={markAllPresent} className="bg-secondary-fixed text-on-secondary-fixed-variant px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-secondary-fixed-dim">Mark All Present</button>
        <button onClick={() => setAttendance({})} className="bg-surface-container-low text-on-surface-variant px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-surface-container-high">Clear All</button>
      </div>

      {/* Member List */}
      <div className="space-y-3">
        {filteredYuvaks.map((y, i) => {
          const status = attendance[y.id];
          return (
            <div 
              key={y.id}
              onClick={() => toggleStatus(y.id)}
              className={`flex items-center gap-4 p-4 rounded-[1.5rem] cursor-pointer transition-all border-2 active:scale-[0.98] ${
                status === 'present' ? 'bg-emerald-50 border-emerald-500/30' : 
                status === 'absent' ? 'bg-error-container/20 border-error/20' : 
                'bg-surface-container-lowest border-outline-variant/10 hover:border-primary/20'
              }`}
            >
              <div className={`h-11 w-11 rounded-full ${avatarColors[i % avatarColors.length]} flex items-center justify-center font-black text-xs shrink-0 shadow-sm`}>
                {y.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-on-surface">{y.name}</p>
                <p className="text-[11px] text-on-surface-variant font-medium">{y.group_id} · {y.phone}</p>
              </div>
              <div className={`material-symbols-outlined transition-all ${
                status === 'present' ? 'text-emerald-500 filled-icon scale-125' : 
                status === 'absent' ? 'text-error filled-icon scale-125' : 
                'text-on-surface-variant opacity-30'
              }`}>
                {status === 'present' ? 'check_circle' : status === 'absent' ? 'cancel' : 'circle'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Submit Button */}
      <div className="fixed bottom-24 left-0 right-0 px-6 z-40">
        <button
          onClick={handleSubmit}
          disabled={submitting || Object.keys(attendance).length === 0}
          className={`w-full max-w-lg mx-auto py-4 rounded-full font-bold text-base shadow-2xl flex items-center justify-center gap-3 transition-all ${
            Object.keys(attendance).length > 0 
              ? 'bg-primary text-on-primary shadow-primary/30 active:scale-95' 
              : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed'
          }`}
        >
          {submitting ? (
            <span className="material-symbols-outlined animate-spin">sync</span>
          ) : (
            <>
              <span className="material-symbols-outlined">how_to_reg</span>
              Submit for {filteredYuvaks.length} Members
            </>
          )}
        </button>
      </div>

      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[70] animate-slide-down">
          <div className="bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3">
            <span className="material-symbols-outlined">verified</span>
            <p className="font-bold text-sm">Attendance Locked Successfully!</p>
          </div>
        </div>
      )}
    </main>
  );
};

export default MarkAttendance;
