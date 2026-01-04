
import React from 'react';
import { User } from '../types';

interface ProfileScreenProps {
  user: User;
  onToggleQuietMode: () => void;
  onLogout: () => void;
  onBack: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onToggleQuietMode, onLogout, onBack }) => {
  return (
    <div className="flex flex-col py-6 w-full">
      <div className="flex items-center gap-4 mb-10">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-400 hover:text-white transition-colors">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-2xl font-bold text-white">Profile</h2>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center">
            <i className="fa-solid fa-user text-slate-600 text-2xl"></i>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">@{user.username}</h3>
            <p className="text-slate-500 text-xs">Joined NextUp Today</p>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-200">Quiet Mode</p>
              <p className="text-xs text-slate-500">Reduces reminders and visual noise</p>
            </div>
            <button
              onClick={onToggleQuietMode}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                user.quietMode ? 'bg-emerald-600' : 'bg-slate-700'
              }`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                user.quietMode ? 'left-7' : 'left-1'
              }`}></div>
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={onLogout}
        className="w-full py-4 text-rose-400 font-bold border border-rose-900/30 rounded-2xl hover:bg-rose-900/10 transition-all"
      >
        Sign Out
      </button>

      <div className="mt-auto pt-10 text-center">
        <p className="text-xs text-slate-600 font-medium tracking-widest uppercase">NextUp v1.0.0</p>
      </div>
    </div>
  );
};
