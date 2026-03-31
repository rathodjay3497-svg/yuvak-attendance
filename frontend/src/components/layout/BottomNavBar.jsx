import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNavBar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: 'dashboard' },
    { name: 'Yuvaks', path: '/yuvaks', icon: 'groups' },
    { name: 'Events', path: '/events', icon: 'calendar_month' },
    { name: 'Mark', path: '/attendance', icon: 'how_to_reg' },
    { name: 'Reports', path: '/reports', icon: 'analytics' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md rounded-t-3xl border-t border-primary-fixed shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center pb-safe pt-2 px-4 h-16 w-full">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              `flex flex-col items-center justify-center px-3 py-1.5 transition-all duration-200 ${
                isActive 
                  ? 'bg-primary-fixed text-on-primary-fixed-variant rounded-xl scale-110' 
                  : 'text-on-surface-variant/60 hover:text-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined ${isActive ? 'filled-icon' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-body text-[11px] font-medium">
                  {item.name}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;
