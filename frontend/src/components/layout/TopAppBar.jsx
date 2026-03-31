import React from 'react';

const TopAppBar = ({ onMenuClick }) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center px-6 h-16 w-full">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="transition-all duration-300 active:scale-95 text-primary hover:bg-primary-fixed p-2 rounded-full"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="text-xl font-extrabold text-primary font-headline tracking-tight">
            Satsang Seva
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          <div className="h-9 w-9 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:scale-105 transition-transform">
            <img 
              alt="Admin Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuEShBCnA-Wjf8T6sfbGdOONSjH0kKmsqu0UGel3ZPjoBOJU_ZgDJ3Vqn0_RKDJAWGJAe3g32BYB87xcKu_yRWsycaDE3q7ocGEy3y51x4cckflIktB0tpV93imyh1qRT-9qKdhVlXAnS1T27dBs3JcJdsBjd9ZwHQ8vzP-mbDF0nuA3Hlo4XOe3izaBi36fWOHIq5gSTiIsVX6hPIYGBAvwbSrjX-0EAIt4kMwOgwa-rUGSFBYuksZAke5XFsJYlVTlkgnZxtw4yL"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopAppBar;
