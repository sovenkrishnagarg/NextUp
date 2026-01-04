
import React from 'react';
import { Task } from '../types';

interface ReflectionScreenProps {
  task: Task;
  onReflect: (worthDoing: boolean) => void;
}

export const ReflectionScreen: React.FC<ReflectionScreenProps> = ({ task, onReflect }) => {
  return (
    <div className="flex flex-col items-center justify-center flex-grow py-6 text-center">
      <div className="bg-slate-800 border border-slate-700 p-10 rounded-3xl w-full shadow-lg">
        <div className="w-16 h-16 bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
          <i className="fa-solid fa-star text-emerald-400 text-2xl"></i>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-3">Task Complete</h2>
        <p className="text-slate-400 mb-10 text-sm">Nicely done on "{task.title}".</p>

        <div className="mb-12">
          <h3 className="text-lg font-semibold text-slate-200 mb-6">Was this task worth doing?</h3>
          <div className="flex gap-4">
            <button
              onClick={() => onReflect(false)}
              className="flex-1 py-4 px-6 rounded-2xl border border-slate-700 text-slate-400 font-bold hover:bg-slate-700 transition-all"
            >
              No
            </button>
            <button
              onClick={() => onReflect(true)}
              className="flex-1 py-4 px-6 rounded-2xl bg-emerald-600 text-white font-bold shadow-md hover:bg-emerald-700 transition-all"
            >
              Yes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
