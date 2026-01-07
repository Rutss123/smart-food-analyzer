
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <i className="fas fa-leaf text-white text-xl"></i>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            Fresh<span className="text-emerald-500">Detector</span>
          </h1>
        </div>
        <div className="hidden sm:block">
          <p className="text-xs text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full uppercase tracking-wider">
            AI-Powered Household Guard
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
