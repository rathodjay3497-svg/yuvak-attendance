import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardApi, usersApi } from '../api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [sRes, uRes] = await Promise.all([
        dashboardApi.getStats(),
        usersApi.getMe()
      ]);
      setStats(sRes.data);
      setUser(uRes.data);
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-12 text-center font-headline font-bold text-primary animate-pulse">Loading Dashboard...</div>;

  if (!stats) return (
    <div className="p-12 text-center space-y-4">
      <p className="text-on-surface-variant font-bold">Could not load dashboard data.</p>
      <button onClick={fetchDashboardData} className="bg-primary text-on-primary px-6 py-2 rounded-full font-bold text-sm">Retry</button>
    </div>
  );

  return (
    <main className="pt-8 pb-32 px-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <section className="space-y-1">
        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2">
          <span className="material-symbols-outlined text-[14px]">volunteer_activism</span>
          Jai Swaminarayan
        </div>
        <h2 className="text-4xl font-headline font-extrabold text-on-surface tracking-tighter leading-tight">
          Admin Dashboard
        </h2>
        <div className="flex items-center gap-2 text-on-surface-variant font-body text-sm bg-surface-container-low w-fit px-3 py-1 rounded-full border border-outline-variant/10">
          <span className="material-symbols-outlined text-[16px]">location_on</span>
          {user?.center || 'Ahmedabad East Center'}
        </div>
      </section>

      {/* Main Stats Row */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Yuvaks" value={stats.total_yuvaks} trend="+12%" icon="group" />
        <StatCard label="Total Events" value={stats.total_events} icon="calendar_month" />
        <StatCard label="Total Groups" value={stats.total_groups} icon="hub" />
        <StatCard 
          label="Avg Attendance" 
          value={`${stats.avg_attendance}%`} 
          highlight 
          icon="how_to_reg" 
        />
      </section>

      {/* Charts and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Attendance Comparison Bar Chart */}
        <div className="lg:col-span-2 bg-surface-container-low p-8 rounded-[2.5rem] editorial-shadow">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-headline font-bold text-on-surface flex items-center gap-2">
               Group-wise Attendance
            </h3>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer p-2 hover:bg-surface-container-high rounded-full transition-colors">more_horiz</span>
          </div>
          <div className="flex items-end justify-between h-64 gap-6 px-4">
            {stats.group_stats.map((g, i) => (
              <div key={i} className="flex flex-col items-center flex-1 gap-2 h-full justify-end group">
                <div 
                  className="w-full rounded-t-2xl relative transition-all duration-500 hover:opacity-80"
                  style={{ 
                    height: `${g.attendance_pct}%`, 
                    backgroundColor: g.attendance_pct > 90 ? '#a83900' : '#a5c8ff',
                    minHeight: '20px'
                  }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-on-surface text-white text-[10px] px-3 py-1.5 rounded-lg font-bold shadow-xl">
                    {g.attendance_pct}%
                  </div>
                </div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{g.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Birthdays */}
        <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] editorial-shadow border border-outline-variant/10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-headline font-bold text-on-surface">Birthdays</h3>
            <span className="text-[10px] font-black bg-secondary-fixed text-on-secondary-fixed-variant px-3 py-1 rounded-full uppercase">Next 30 Days</span>
          </div>
          <div className="space-y-4">
            {stats.upcoming_birthdays.map((b, i) => (
              <BirthdayRow key={i} {...b} />
            ))}
            {stats.upcoming_birthdays.length === 0 && (
              <p className="text-sm text-on-surface-variant text-center py-8">No birthdays in next 30 days.</p>
            )}
            <button className="w-full py-4 text-xs font-black text-primary border-t border-outline-variant/10 mt-2 hover:bg-primary/5 transition-colors rounded-xl">
              View All Birthdays
            </button>
          </div>
        </div>
      </div>

      {/* Recent Events Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h3 className="text-2xl font-headline font-extrabold text-on-surface tracking-tight">Recent Events</h3>
            <p className="text-on-surface-variant text-sm">Review attendance trends from the past sessions.</p>
          </div>
          <button 
            onClick={() => navigate('/events')}
            className="text-xs font-black text-primary flex items-center gap-1 group hover:underline"
          >
            View All Events
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.recent_events.map((event, i) => (
            <div key={i} className="group cursor-pointer" onClick={() => navigate(`/attendance?eventId=${event.id}`)}>
              <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden editorial-shadow border border-outline-variant/10 transition-all hover:translate-y-[-4px] hover:shadow-xl active:scale-[0.98]">
                <div className="relative h-32 bg-gradient-to-br from-secondary to-secondary-container p-6 flex flex-col justify-end">
                  <div className="absolute top-4 left-6 text-[10px] font-black bg-white/20 backdrop-blur-md text-white px-2 py-1 rounded-md uppercase tracking-widest">{event.event_type}</div>
                  <p className="text-white font-black text-lg leading-tight truncate">{event.title}</p>
                  <p className="text-white/70 text-[10px] font-bold">{new Date(event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] font-bold text-on-surface-variant">Attendance</span>
                      <span className="text-xs font-black text-primary">{event.attendance_pct}%</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full transition-all duration-[1.5s]" style={{ width: `${event.attendance_pct}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Action Button */}
      <button 
        onClick={() => navigate('/attendance')}
        className="fixed bottom-24 right-6 bg-primary text-on-primary p-5 rounded-3xl shadow-2xl shadow-primary/40 flex items-center gap-3 transition-all hover:scale-110 active:scale-95 group z-50 hover:px-8"
      >
        <span className="material-symbols-outlined font-black">how_to_reg</span>
        <span className="text-sm font-black hidden group-hover:block transition-all">Mark Today's Attendance</span>
      </button>
    </main>
  );
};

const StatCard = ({ label, value, trend, highlight, icon }) => (
  <div className={`p-6 rounded-[2rem] editorial-shadow transition-all hover:translate-y-[-2px] border border-outline-variant/10 ${
    highlight 
      ? 'bg-gradient-to-br from-primary to-[#ff9162] text-white shadow-xl shadow-primary/30 border-none' 
      : 'bg-surface-container-lowest'
  }`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${highlight ? 'bg-white/20 backdrop-blur-md' : 'bg-surface-container-low text-primary'}`}>
        <span className="material-symbols-outlined text-lg leading-none">{icon}</span>
      </div>
      {trend && <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-600 px-2 py-1 rounded-lg">{trend}</span>}
    </div>
    <p className={`text-3xl font-headline font-black mb-1 ${highlight ? 'text-white' : 'text-on-surface'}`}>{value}</p>
    <p className={`text-[10px] font-bold uppercase tracking-[0.1em] ${highlight ? 'text-white/80' : 'text-on-surface-variant'}`}>{label}</p>
  </div>
);

const BirthdayRow = ({ name, date, in_days, initials }) => (
  <div className="flex items-center gap-4 group cursor-pointer hover:bg-surface-container-low p-2 rounded-2xl transition-colors">
    <div className="h-12 w-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-black text-xs shadow-sm group-hover:scale-110 transition-transform">
      {initials}
    </div>
    <div className="flex-1">
      <p className="text-sm font-bold text-on-surface">{name}</p>
      <p className="text-xs text-on-surface-variant">{date} (In {in_days} days)</p>
    </div>
    <span className="material-symbols-outlined text-tertiary-fixed-dim text-lg group-hover:rotate-12 transition-transform">cake</span>
  </div>
);

export default Dashboard;
