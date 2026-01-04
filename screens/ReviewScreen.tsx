
import React, { useState } from 'react';
import { Task, EnergyLevel } from '../types';

interface ReviewScreenProps {
  task: Task;
  onUpdate: (updates: Partial<Task>) => void;
  onDelete: () => void;
}

export const ReviewScreen: React.FC<ReviewScreenProps> = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [reason, setReason] = useState(task.reason);
  const [energy, setEnergy] = useState(task.energy);

  if (isEditing) {
    return (
      <div className="flex flex-col py-6 w-full">
        <h2 className="text-2xl font-bold text-white mb-6">Edit Stalled Task</h2>
        <div className="space-y-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-4 rounded-xl bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-4 rounded-xl bg-slate-800 text-white border border-slate-700 h-32 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="flex gap-2">
            {[EnergyLevel.LOW, EnergyLevel.MEDIUM, EnergyLevel.HIGH].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setEnergy(lvl)}
                className={`flex-1 py-3 rounded-xl border font-semibold ${
                  energy === lvl ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
          <button
            onClick={() => onUpdate({ title, reason, energy, delayCount: 0 })}
            className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-md mt-4"
          >
            Update Task
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center flex-grow py-6 text-center">
      <div className="bg-amber-900/20 border border-amber-500/30 p-8 rounded-3xl w-full">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-amber-500/20">
          <i className="fa-solid fa-triangle-exclamation text-amber-500 text-2xl"></i>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">This task keeps sliding.</h2>
        <p className="text-slate-400 mb-8 text-sm leading-relaxed">
          You've delayed <span className="font-bold text-slate-200">"{task.title}"</span> {task.delayCount} times.
          Maybe it's not the right time, or it needs to be redefined?
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => onUpdate({ delayCount: 0, createdAt: Date.now() })}
            className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-sm transition-all"
          >
            Keep it & Try again
          </button>
          <button
            onClick={() => setIsEditing(true)}
            className="w-full bg-slate-800 text-slate-300 font-bold py-4 rounded-xl border border-slate-700 hover:bg-slate-700 transition-all"
          >
            Edit Task
          </button>
          <button
            onClick={onDelete}
            className="w-full text-rose-400 font-bold py-4 rounded-xl hover:bg-rose-500/10 transition-all"
          >
            Let it go (Delete)
          </button>
        </div>
      </div>
    </div>
  );
};
