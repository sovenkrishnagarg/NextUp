
import React, { useState } from 'react';
import { EnergyLevel, Task } from '../types';
import { refineReason } from '../services/geminiService';

interface AddTaskScreenProps {
  onSave: (task: Omit<Task, 'id' | 'delayCount' | 'status' | 'createdAt'>) => void;
  onCancel: () => void;
}

export const AddTaskScreen: React.FC<AddTaskScreenProps> = ({ onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [reason, setReason] = useState('');
  const [energy, setEnergy] = useState<EnergyLevel>(EnergyLevel.MEDIUM);
  const [isRefining, setIsRefining] = useState(false);

  const handleRefine = async () => {
    if (!title.trim() || !reason.trim()) return;
    setIsRefining(true);
    const refined = await refineReason(title, reason);
    setReason(refined);
    setIsRefining(false);
  };

  const handleSave = () => {
    if (title.trim() && reason.trim()) {
      onSave({ title, reason, energy });
    }
  };

  const isValid = title.trim() !== '' && reason.trim() !== '';

  return (
    <div className="flex flex-col py-6 w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Add New Task</h2>
        <p className="text-slate-400 text-sm">Be intentional about what you choose to do next.</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-4 rounded-xl bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all placeholder-slate-500"
            placeholder="What needs doing?"
          />
        </div>

        <div>
          <div className="flex justify-between items-end mb-2">
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500">Why is this important?</label>
            <button
              onClick={handleRefine}
              disabled={isRefining || !title || !reason}
              className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 hover:text-emerald-400 disabled:opacity-30 flex items-center transition-opacity"
            >
              {isRefining ? (
                <i className="fa-solid fa-spinner fa-spin mr-1"></i>
              ) : (
                <i className="fa-solid fa-wand-magic-sparkles mr-1"></i>
              )}
              Clarify with AI
            </button>
          </div>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-4 rounded-xl bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all h-32 resize-none placeholder-slate-500"
            placeholder="Focus on the outcome, not the obligation..."
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Energy Required</label>
          <div className="flex gap-2">
            {[EnergyLevel.LOW, EnergyLevel.MEDIUM, EnergyLevel.HIGH].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setEnergy(lvl)}
                className={`flex-1 py-3 rounded-xl border font-semibold transition-all ${
                  energy === lvl 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-3">
        <button
          onClick={handleSave}
          disabled={!isValid}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-md transition-all"
        >
          Save Task
        </button>
        <button
          onClick={onCancel}
          className="w-full text-slate-500 font-medium py-3 rounded-xl hover:text-slate-300 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
