
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';

export const ImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!originalImage || !prompt) return;

    setIsProcessing(true);
    setError(null);
    try {
      const result = await GeminiService.editImage(originalImage, prompt);
      if (result) {
        setEditedImage(result);
      } else {
        setError("ફોટો એડિટ કરવામાં સમસ્યા આવી. ફરી પ્રયાસ કરો.");
      }
    } catch (err) {
      setError("ક્ષતિ: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-2">AI સ્માર્ટ એડિટર</h2>
        <p className="text-slate-500 text-sm mb-6">
          ગાડીનો ફોટો અપલોડ કરો અને AI ની મદદથી તેમાં ફેરફાર કરો. દા.ત. "આનો રંગ લાલ કરો" અથવા "રેટ્રો ફિલ્ટર લગાવો".
        </p>

        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-4 bg-slate-50 min-h-[200px]">
            {originalImage ? (
              <div className="relative w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">અસલી ફોટો</p>
                    <img src={originalImage} alt="Original" className="w-full rounded-lg shadow-sm" />
                  </div>
                  {editedImage && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">AI એડિટેડ</p>
                      <img src={editedImage} alt="Edited" className="w-full rounded-lg shadow-md border-2 border-indigo-400" />
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => { setOriginalImage(null); setEditedImage(null); }}
                  className="absolute -top-2 -right-2 bg-slate-800 text-white rounded-full p-1"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-600">ફોટો સિલેક્ટ કરો</span>
                <input type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
              </label>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">તમારો આદેશ (Prompt)</label>
            <div className="relative">
              <input
                type="text"
                disabled={!originalImage || isProcessing}
                className="w-full p-4 pr-12 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
                placeholder='દા.ત. "Add a retro filter", "Change color to blue"'
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
              />
              <button
                disabled={!originalImage || !prompt || isProcessing}
                onClick={handleEdit}
                className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white px-4 rounded-lg font-bold disabled:bg-slate-300 transition-all hover:bg-indigo-700"
              >
                {isProcessing ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'એપ્લાય'}
              </button>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>

          <div className="flex flex-wrap gap-2">
            {['Retro filter', 'Make it shiny', 'Remove background', 'Change color'].map(suggestion => (
              <button
                key={suggestion}
                disabled={!originalImage || isProcessing}
                onClick={() => setPrompt(suggestion)}
                className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium hover:bg-indigo-100 hover:text-indigo-600 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
