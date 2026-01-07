
import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultCard from './components/ResultCard';
import { AppState } from './types';
import { analyzeFreshness } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    prediction: null,
    isLoading: false,
    error: null,
  });

  const handleImageSelected = (base64: string) => {
    setState(prev => ({
      ...prev,
      image: base64,
      prediction: null,
      error: null
    }));
  };

  const performAnalysis = async () => {
    if (!state.image) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await analyzeFreshness(state.image);
      setState(prev => ({
        ...prev,
        prediction: result,
        isLoading: false
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "An unexpected error occurred during analysis."
      }));
    }
  };

  const resetAll = () => {
    setState({
      image: null,
      prediction: null,
      isLoading: false,
      error: null,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Analyze Your Food <span className="text-emerald-500">Quality</span>
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Upload a photo to detect freshness levels, health scores, and discover nutritional alternatives in seconds.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-8 mb-10">
          <ImageUploader 
            onImageSelected={handleImageSelected} 
            currentImage={state.image} 
            isProcessing={state.isLoading}
          />

          {state.error && (
            <div className="mt-6 p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm flex items-center space-x-3">
              <i className="fas fa-circle-exclamation text-lg"></i>
              <span>{state.error}</span>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={performAnalysis}
              disabled={!state.image || state.isLoading}
              className={`flex-1 py-4 px-6 rounded-2xl font-bold text-lg transition-all flex items-center justify-center space-x-3 shadow-lg ${
                !state.image || state.isLoading
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-900 text-white hover:bg-black active:scale-95 shadow-slate-200'
              }`}
            >
              {state.isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Analyzing Food...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-bolt text-emerald-400"></i>
                  <span>Check Freshness & Health</span>
                </>
              )}
            </button>

            {state.image && !state.isLoading && (
              <button
                onClick={resetAll}
                className="py-4 px-8 rounded-2xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all active:scale-95"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {state.prediction && (
          <ResultCard result={state.prediction} />
        )}

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="group">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:rotate-6">
              <i className="fas fa-leaf text-2xl"></i>
            </div>
            <h4 className="font-bold text-slate-800 mb-2">Freshness Audit</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Detects bruises, mold, and discoloration to verify safety.</p>
          </div>
          <div className="group">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:-rotate-6">
              <i className="fas fa-heart text-2xl"></i>
            </div>
            <h4 className="font-bold text-slate-800 mb-2">Health Grading</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Scores food items based on nutrient density and health impact.</p>
          </div>
          <div className="group">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110">
              <i className="fas fa-magic text-2xl"></i>
            </div>
            <h4 className="font-bold text-slate-800 mb-2">Smart Swaps</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Suggests better options to optimize your daily diet.</p>
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <i className="fas fa-leaf text-white text-lg"></i>
            </div>
            <span className="text-2xl font-black text-white tracking-tight">Fresh<span className="text-emerald-500">Detector</span></span>
          </div>
          <p className="text-sm mb-8 max-w-sm mx-auto leading-relaxed opacity-60">
            Empowering households to eat safer and healthier using world-class AI vision.
          </p>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em]">
            <div className="mb-4 md:mb-0">&copy; 2024 Food Intelligence Lab</div>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Safety Guidelines</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">API Status</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
