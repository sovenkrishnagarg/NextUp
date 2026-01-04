
import React from 'react';
import { Task, EnergyLevel } from '../types';

interface NextUpScreenProps {
  task: Task | null;
  nextTask: Task | null;
  onComplete: () => void;
  onDelay: () => void;
  onAddTask: () => void;
}

export const NextUpScreen: React.FC<NextUpScreenProps> = ({ task, nextTask, onComplete, onDelay, onAddTask }) => {
  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center flex-grow py-12 text-center">
        <div className="mb-8">
           <h1 className="text-4xl font-black text-white tracking-tighter mb-1">NextUp</h1>
           <p className="text-slate-400 text-sm">Quietly helping you focus.</p>
        </div>
        <div className="bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-700 w-full">
          <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-500">
            <i className="fa-solid fa-check-double text-2xl"></i>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">You're all caught up.</h2>
          <p className="text-slate-400 mb-8 text-sm">There are no tasks currently in your queue. Would you like to add one?</p>
          <button
            onClick={onAddTask}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl transition-all shadow-sm"
          >
            Add New Task
          </button>
        </div>
      </div>
    );
  }

  const getEnergyColor = (level: EnergyLevel) => {
    switch (level) {
      case EnergyLevel.LOW: return 'bg-blue-900/40 text-blue-300 border-blue-800';
      case EnergyLevel.MEDIUM: return 'bg-amber-900/40 text-amber-300 border-amber-800';
      case EnergyLevel.HIGH: return 'bg-rose-900/40 text-rose-300 border-rose-800';
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center flex-grow py-6">
      <div className="mb-10 text-center">
         <h1 className="text-4xl font-black text-white tracking-tighter mb-1">NextUp</h1>
         <p className="text-slate-400 text-sm">One thing at a time.</p>
      </div>

      <div className="relative w-full max-w-sm">
        {/* Main Task Card */}
        <div className="bg-slate-800 w-full rounded-3xl shadow-2xl border border-slate-700 overflow-hidden z-10 relative">
          <div className="p-8">
            <div className="mb-6">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getEnergyColor(task.energy)}`}>
                {task.energy} Energy
              </span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-4 leading-tight">{task.title}</h2>
            
            <div className="mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Why this matters</h3>
              <p className="text-slate-300 leading-relaxed italic">
                "{task.reason}"
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px bg-slate-700 border-t border-slate-700">
            <button
              onClick={onDelay}
              className="bg-slate-800 py-6 text-slate-400 font-semibold hover:bg-slate-750 transition-colors"
            >
              <i className="fa-solid fa-clock mr-2 text-sm opacity-50"></i>
              Delay
            </button>
            <button
              onClick={onComplete}
              className="bg-slate-800 py-6 text-emerald-400 font-bold hover:bg-emerald-900/10 transition-colors border-l border-slate-700"
            >
              <i className="fa-solid fa-check mr-2"></i>
              Complete
            </button>
          </div>
        </div>

        {/* Next Up Indicator Rectangle - Always Visible on Right Side */}
        {nextTask && (
          <div className="absolute -right-4 top-12 translate-x-full h-fit z-0">
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-r-2xl shadow-xl w-36 border-l-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 mb-1">Next Up</p>
              <p className="text-white text-xs font-bold truncate mb-2">{nextTask.title}</p>
              <div className={`text-[9px] inline-block px-1.5 py-0.5 rounded border font-bold uppercase ${getEnergyColor(nextTask.energy)}`}>
                {nextTask.energy}
              </div>
            </div>
          </div>
        )}
      </div>
      
      <button
        onClick={onAddTask}
        className="mt-12 text-slate-500 font-medium text-sm hover:text-slate-300 transition-colors flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-full border border-slate-700 flex items-center justify-center">
          <i className="fa-solid fa-plus text-[10px]"></i>
        </div>
        Queue another task
      </button>
    </div>
  );
};
