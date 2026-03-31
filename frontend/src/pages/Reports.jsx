import React from 'react';

const Reports = () => {
  return (
    <main className="pt-8 pb-32 px-6 max-w-7xl mx-auto space-y-10">
      {/* Editorial Header Section */}
      <section className="space-y-2">
        <h2 className="text-4xl font-extrabold font-manrope tracking-tight text-on-surface">Reports</h2>
        <p className="text-on-surface-variant font-body">Analyze community engagement and attendance trends across all centers.</p>
      </section>

      {/* Filters Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="col-span-1 md:col-span-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2 ml-1">Date Range</label>
          <div className="bg-surface-container-low p-3 rounded-full flex items-center gap-3 border border-outline-variant/20">
            <span className="material-symbols-outlined text-secondary">calendar_today</span>
            <span className="text-sm font-medium">Last 30 Days</span>
          </div>
        </div>
        <div className="col-span-1 md:col-span-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2 ml-1">Group</label>
          <div className="bg-surface-container-low p-3 rounded-full flex items-center gap-3 border border-outline-variant/20">
            <span className="material-symbols-outlined text-secondary">groups</span>
            <span className="text-sm font-medium">Ahmedabad East</span>
          </div>
        </div>
        <div className="col-span-1 md:col-span-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2 ml-1">Event</label>
          <div className="bg-surface-container-low p-3 rounded-full flex items-center gap-3 border border-outline-variant/20">
            <span className="material-symbols-outlined text-secondary">event_available</span>
            <span className="text-sm font-medium">All Events</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 bg-primary text-on-primary h-[46px] rounded-full font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/10">
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
            Apply
          </button>
        </div>
      </section>

      {/* Bento Grid for Visual Summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Trend Chart */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-[2rem] editorial-shadow border border-outline-variant/10 min-h-[400px] flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-2xl font-bold font-manrope">Attendance % Trend</h3>
              <p className="text-sm text-on-surface-variant">Daily check-ins across top events</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/20 text-primary text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                Satsang Sabha
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-secondary text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                Youth Meet
              </span>
            </div>
          </div>
          
          <div className="flex-grow w-full relative pt-10">
            <svg className="w-full h-full" viewBox="0 0 800 200">
              <line stroke="#e1e2ec" strokeWidth="1" x1="0" x2="800" y1="180" y2="180"></line>
              <line stroke="#e1e2ec" strokeDasharray="4" x1="0" x2="800" y1="90" y2="90"></line>
              <path d="M0 150 Q 100 130, 200 140 T 400 60 T 600 90 T 800 40" fill="none" stroke="#a83900" strokeLinecap="round" strokeWidth="4"></path>
              <path d="M0 170 Q 100 160, 200 120 T 400 100 T 600 70 T 800 85" fill="none" stroke="#005faf" strokeDasharray="8 4" strokeLinecap="round" strokeWidth="4"></path>
              <circle cx="400" cy="60" fill="#a83900" r="6"></circle>
              <circle cx="800" cy="40" fill="#a83900" r="6"></circle>
            </svg>
            <div className="absolute bottom-0 w-full flex justify-between text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-tighter pt-4">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-surface-container-low p-8 rounded-[2rem] editorial-shadow flex flex-col">
          <div className="mb-6">
            <h3 className="text-xl font-bold font-manrope">Yuvak Engagement</h3>
            <p className="text-sm text-on-surface-variant">Top contributors this month</p>
          </div>
          <div className="space-y-4 overflow-y-auto">
            {/* Leader 1 */}
            <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed font-bold">1</div>
              <div className="flex-grow">
                <p className="font-bold text-sm">Rahul Mehta</p>
                <p className="text-[10px] text-on-surface-variant">Volunteer Lead</p>
              </div>
              <div className="text-right">
                <p className="text-primary font-black">982</p>
                <p className="text-[8px] uppercase font-bold text-on-surface-variant">Pts</p>
              </div>
            </div>
            {/* Leader 2 */}
            <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold">2</div>
              <div className="flex-grow">
                <p className="font-bold text-sm">Snehal Patel</p>
                <p className="text-[10px] text-on-surface-variant">Sewa Coordinator</p>
              </div>
              <div className="text-right">
                <p className="text-primary font-black">945</p>
                <p className="text-[8px] uppercase font-bold text-on-surface-variant">Pts</p>
              </div>
            </div>
          </div>
          <button className="mt-auto pt-6 text-sm font-bold text-secondary flex items-center justify-center gap-2">
            View Full Rankings <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Export & Actions */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-primary/5 p-8 rounded-[2rem] border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold font-manrope text-on-primary-fixed-variant">Report Distribution</h4>
            <p className="text-sm text-on-surface-variant">Generate detailed spreadsheets for your local center audits.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button className="px-6 py-3 bg-white text-on-surface rounded-full border border-outline-variant font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined text-green-700">table_chart</span>
              Export to Excel
            </button>
          </div>
        </div>
        
        <div className="bg-surface-container-high p-8 rounded-[2rem]">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-lg font-bold font-manrope">Recent Activity</h4>
            <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Admin View</span>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="mt-1 w-2 h-2 rounded-full bg-secondary shrink-0"></div>
              <div>
                <p className="text-sm font-medium"><span className="font-bold">Kishore Sevak</span> updated Ahmedabad East attendance.</p>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase">2 hours ago</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 w-2 h-2 rounded-full bg-tertiary shrink-0"></div>
              <div>
                <p className="text-sm font-medium"><span className="font-bold">System</span> generated Monthly Consolidation Report.</p>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase">Yesterday</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Reports;
