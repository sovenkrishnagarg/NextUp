
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onProfileClick: () => void;
  showTopBar?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, onProfileClick, showTopBar = true }) => {
  return (
    <div className="min-h-screen flex flex-col items-center max-w-md mx-auto bg-[#0a192f] px-6">
      {showTopBar && (
        <header className="w-full flex justify-between items-center py-6 sticky top-0 bg-[#0a192f] z-10">
          <h1 className="text-xl font-bold tracking-tight text-white">NextUp</h1>
          <button 
            onClick={onProfileClick}
            className="w-10 h-10 rounded-full bg-slate-800 shadow-sm flex items-center justify-center border border-slate-700 hover:bg-slate-700 transition-colors"
          >
            <i className="fa-solid fa-user text-slate-300 text-sm"></i>
          </button>
        </header>
      )}
      <main className="w-full flex-grow flex flex-col">
        {children}
      </main>
    </div>
  );
};
