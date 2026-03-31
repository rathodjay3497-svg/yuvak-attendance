import React from 'react';
import { useNavigate } from 'react-router-dom';

const SidebarDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!isOpen) return null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="fixed inset-0 z-[55] animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Drawer */}
      <aside className="fixed inset-y-0 left-0 z-[60] flex flex-col py-8 h-full w-80 rounded-r-[3rem] bg-surface shadow-2xl animate-slide-in-left">
        {/* Profile Header */}
        <div className="px-8 mb-8">
          <div className="h-16 w-16 rounded-full bg-primary text-on-primary mb-4 flex items-center justify-center font-black text-xl editorial-shadow ring-4 ring-primary/10">
            {user.name?.[0] || 'U'}
          </div>
          <h3 className="text-on-surface font-black font-headline text-lg">{user.name || 'User Profile'}</h3>
          <p className="text-xs text-on-surface-variant mt-1 capitalize font-medium">{user.role || 'Member'} — {user.center || 'Amd. East'}</p>
          <div className="flex items-center gap-1 mt-3">
            <span className="material-symbols-outlined text-primary text-sm filled-icon">verified_user</span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Session</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1">
          <DrawerItem icon="person" label="My Profile" active />
          <DrawerItem icon="group" label="My Group" value={user.group_id} />
          <DrawerItem icon="notifications" label="Center Broadcasts" badge={2} />
          <DrawerItem icon="support" label="Help & Feedback" />
          <DrawerItem icon="info" label="About App" />
        </nav>

        {/* Footer */}
        <div className="px-8 mt-auto space-y-6">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 text-error font-black hover:bg-error-container/30 w-full p-4 rounded-2xl transition-all active:scale-95 border border-error/10 shadow-sm"
          >
            <span className="material-symbols-outlined font-black">logout</span>
            <span className="text-sm">Log Out</span>
          </button>
          
          <div className="flex items-center justify-between pb-2">
            <div>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Version 2.0.4</p>
              <p className="text-[9px] text-on-surface-variant/60 font-medium">© Satsang Seva Team</p>
            </div>
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[9px] text-emerald-700 font-black uppercase tracking-tighter">Live</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

const DrawerItem = ({ icon, label, value, active = false, badge = 0 }) => {
  return (
    <button 
      className={`flex items-center gap-4 py-3.5 w-full px-8 transition-all group ${
        active 
          ? 'bg-primary-fixed/30 text-on-primary-fixed-variant border-l-[6px] border-primary' 
          : 'text-on-surface-variant hover:bg-surface-container-low border-l-[6px] border-transparent'
      }`}
    >
      <span className={`material-symbols-outlined transition-transform group-hover:scale-110 ${active ? 'filled-icon font-black' : ''}`}>{icon}</span>
      <div className="flex flex-col items-start flex-1">
        <span className="font-headline font-bold text-sm leading-none">{label}</span>
        {value && <span className="text-[10px] font-bold text-on-surface-variant/60 mt-1">{value}</span>}
      </div>
      {badge > 0 && (
        <span className="bg-primary text-on-primary text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md shadow-primary/20">
          {badge}
        </span>
      )}
    </button>
  );
};

export default SidebarDrawer;
