import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventsApi, usersApi } from '../api';

const typeColors = {
  Satsang: { bg: 'bg-primary-fixed', text: 'text-on-primary-fixed-variant' },
  Meeting: { bg: 'bg-secondary-fixed', text: 'text-on-secondary-fixed-variant' },
  Shibir: { bg: 'bg-tertiary-fixed', text: 'text-on-tertiary-fixed-variant' },
  Seva: { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  Sports: { bg: 'bg-violet-50', text: 'text-violet-700' },
};

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Form State
  const [newEv, setNewEv] = useState({
    title: '', date: '', time: '', venue: '', event_type: 'Satsang', group_id: 'All', description: ''
  });

  useEffect(() => {
    fetchData();
  }, [selectedTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [evRes, userRes] = await Promise.all([
        eventsApi.getAll(selectedTab === 'all' ? null : selectedTab),
        usersApi.getMe()
      ]);
      setEvents(evRes.data);
      setCurrentUser(userRes.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      await eventsApi.create(newEv);
      setShowCreateModal(false);
      setNewEv({ title: '', date: '', time: '', venue: '', event_type: 'Satsang', group_id: 'All', description: '' });
      fetchData();
    } catch (err) {
      alert("Failed to create event. Only admins/leaders permitted.");
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const tabs = [
    { key: 'all', label: 'All Events', icon: 'event_note' },
    { key: 'upcoming', label: 'Upcoming', icon: 'upcoming' },
    { key: 'completed', label: 'Completed', icon: 'task_alt' },
  ];

  const canCreate = currentUser?.role === 'admin' || currentUser?.role === 'leader';

  return (
    <main className="pt-8 pb-32 px-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <section className="flex justify-between items-start">
        <div className="space-y-2">
          <h2 className="text-4xl font-headline font-extrabold text-on-surface tracking-tighter">Events</h2>
          <p className="text-on-surface-variant font-body">Schedule, manage, and review community events.</p>
        </div>
        {canCreate && (
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-primary text-on-primary px-5 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all active:scale-95 shrink-0"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span className="hidden md:inline">Create Event</span>
          </button>
        )}
      </section>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setSelectedTab(tab.key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
              selectedTab === tab.key
                ? 'bg-secondary text-on-secondary shadow-md shadow-secondary/20'
                : 'bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-fixed-dim'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1,2,3].map(i => <div key={i} className="h-64 bg-surface-container-low rounded-[2rem]"></div>)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div 
              key={event.id}
              className="bg-surface-container-lowest rounded-[2rem] editorial-shadow border border-outline-variant/10 overflow-hidden group cursor-pointer transition-all hover:shadow-lg active:scale-[0.98]"
              onClick={() => navigate(`/attendance?eventId=${event.id}`)}
            >
              {/* Card Header (Gradient Placeholder if no image) */}
              <div className="relative h-40 bg-gradient-to-br from-secondary to-secondary-container flex items-end p-6">
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    event.status === 'upcoming' ? 'bg-amber-400 text-on-surface' : 'bg-white/20 backdrop-blur-sm text-white'
                  }`}>
                    {event.status}
                  </span>
                </div>
                <div className="text-white z-10">
                  <p className="font-bold text-lg leading-tight mb-1">{event.title}</p>
                  <p className="text-xs opacity-80">{formatDate(event.date)} · {event.time}</p>
                </div>
                <div className="absolute inset-0 bg-black/10"></div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${typeColors[event.event_type]?.bg || 'bg-surface-container-low'} ${typeColors[event.event_type]?.text || 'text-on-surface'}`}>
                    {event.event_type}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-surface-container-low text-on-surface-variant">
                    {event.group_id === 'All' ? 'Every Group' : event.group_id}
                  </span>
                </div>

                <p className="text-xs text-on-surface-variant line-clamp-2 min-h-[32px]">{event.description || 'No description provided.'}</p>

                {event.status === 'completed' && event.attendance_pct !== null && (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold text-on-surface-variant">Attendance</span>
                      <span className="text-sm font-black text-primary">{event.attendance_pct}%</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full transition-all duration-700" style={{ width: `${event.attendance_pct}%` }}></div>
                    </div>
                    <p className="text-[10px] text-on-surface-variant mt-1">{event.attended_count}/{event.total_members} present</p>
                  </div>
                )}

                {event.status === 'upcoming' && (
                  <div className="p-3 bg-secondary-fixed/30 rounded-xl flex items-center gap-3 text-on-secondary-fixed-variant">
                    <span className="material-symbols-outlined text-lg">calendar_today</span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider">Scheduled For</p>
                      <p className="text-xs font-bold">{formatDate(event.date)}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 text-on-surface-variant border-t border-outline-variant/10 pt-4">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  <span className="text-xs truncate">{event.venue}</span>
                  <div className="ml-auto">
                    <span className="material-symbols-outlined text-sm text-primary">arrow_forward_ios</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowCreateModal(false)}></div>
          <div className="relative z-10 bg-surface w-full md:max-w-lg md:rounded-[2rem] rounded-t-[2rem] p-8 space-y-6 editorial-shadow animate-slide-down overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-headline font-extrabold text-on-surface">New Event</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              <input 
                type="text" placeholder="Event Title" 
                className="w-full bg-surface-container-low p-4 rounded-2xl border-none outline-none focus:ring-2 ring-primary/20"
                value={newEv.title} onChange={e => setNewEv({...newEv, title: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="date"
                  className="bg-surface-container-low p-4 rounded-2xl border-none outline-none"
                  value={newEv.date} onChange={e => setNewEv({...newEv, date: e.target.value})}
                />
                <input 
                  type="time"
                  className="bg-surface-container-low p-4 rounded-2xl border-none outline-none"
                  value={newEv.time} onChange={e => setNewEv({...newEv, time: e.target.value})}
                />
              </div>
              <input 
                type="text" placeholder="Venue Location" 
                className="w-full bg-surface-container-low p-4 rounded-2xl border-none outline-none"
                value={newEv.venue} onChange={e => setNewEv({...newEv, venue: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <select 
                  className="bg-surface-container-low p-4 rounded-2xl border-none outline-none"
                  value={newEv.event_type} onChange={e => setNewEv({...newEv, event_type: e.target.value})}
                >
                  <option>Satsang</option>
                  <option>Meeting</option>
                  <option>Shibir</option>
                  <option>Seva</option>
                  <option>Sports</option>
                </select>
                <select 
                  className="bg-surface-container-low p-4 rounded-2xl border-none outline-none"
                  value={newEv.group_id} onChange={e => setNewEv({...newEv, group_id: e.target.value})}
                >
                  <option value="All">All Groups</option>
                  {['GR-A', 'GR-B', 'GR-C', 'GR-D', 'GR-E'].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <textarea 
                rows={3} placeholder="Event description..." 
                className="w-full bg-surface-container-low p-4 rounded-2xl border-none outline-none"
                value={newEv.description} onChange={e => setNewEv({...newEv, description: e.target.value})}
              />
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowCreateModal(false)} className="flex-1 py-4 bg-surface-container-low text-on-surface rounded-full font-bold">Cancel</button>
              <button onClick={handleCreate} className="flex-1 py-4 bg-primary text-on-primary rounded-full font-bold shadow-lg shadow-primary/20">Create Event</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Events;
