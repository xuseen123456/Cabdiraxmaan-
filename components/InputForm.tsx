import React, { useState } from 'react';
import { ImageSize } from '../types';
import { Wand2, Loader2 } from 'lucide-react';

interface InputFormProps {
  onSubmit: (mission: string, size: ImageSize) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [mission, setMission] = useState('');
  const [size, setSize] = useState<ImageSize>(ImageSize.SIZE_1K);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mission.trim()) {
      onSubmit(mission, size);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Create Your Brand Identity</h2>
        <p className="text-slate-500">Describe your company's mission, values, and product. Our AI will generate a complete Brand Bible for you.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="mission" className="block text-sm font-medium text-slate-700 mb-2">
            Company Description & Mission
          </label>
          <textarea
            id="mission"
            rows={5}
            className="w-full p-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none text-slate-800"
            placeholder="e.g., We are a sustainable coffee company based in Seattle that focuses on fair trade beans and biodegradable packaging. We want to feel earthy but modern..."
            value={mission}
            onChange={(e) => setMission(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Logo Resolution
          </label>
          <div className="grid grid-cols-3 gap-4">
            {Object.values(ImageSize).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`py-3 px-4 rounded-lg border-2 font-medium transition-all ${
                  size === s
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 hover:border-slate-300 text-slate-600'
                }`}
                disabled={isLoading}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Higher resolutions (2K/4K) take slightly longer to generate.
          </p>
        </div>

        <button
          type="submit"
          disabled={!mission.trim() || isLoading}
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg transform transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin h-5 w-5" />
              <span>Forging Identity...</span>
            </>
          ) : (
            <>
              <Wand2 className="h-5 w-5" />
              <span>Generate Brand Bible</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;