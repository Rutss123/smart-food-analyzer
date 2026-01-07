
import React from 'react';
import { PredictionResult, FreshnessCategory, HealthCategory } from '../types';

interface ResultCardProps {
  result: PredictionResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const getFreshColor = (category: FreshnessCategory) => {
    switch (category) {
      case FreshnessCategory.FRESH: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case FreshnessCategory.SEMI_SPOILED: return 'text-amber-600 bg-amber-50 border-amber-200';
      case FreshnessCategory.SPOILED: return 'text-rose-600 bg-rose-50 border-rose-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getHealthColor = (category: HealthCategory) => {
    switch (category) {
      case HealthCategory.HEALTHY: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case HealthCategory.MODERATE: return 'text-orange-600 bg-orange-50 border-orange-200';
      case HealthCategory.UNHEALTHY: return 'text-rose-600 bg-rose-50 border-rose-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getHealthProgressColor = (category: HealthCategory) => {
    switch (category) {
      case HealthCategory.HEALTHY: return 'bg-emerald-500';
      case HealthCategory.MODERATE: return 'bg-orange-500';
      case HealthCategory.UNHEALTHY: return 'bg-rose-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Identity Badge */}
      <div className="flex justify-center">
        <div className="bg-slate-900 text-white px-6 py-2 rounded-full font-bold text-lg shadow-lg flex items-center space-x-2">
          <i className="fas fa-tag text-emerald-400"></i>
          <span>{result.item}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Freshness Section */}
        <div className={`p-6 border-2 rounded-2xl flex flex-col items-center text-center ${getFreshColor(result.category)}`}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 mb-3">
            <i className={`fas ${result.category === FreshnessCategory.FRESH ? 'fa-check-circle' : 'fa-exclamation-triangle'} text-2xl`}></i>
          </div>
          <h3 className="text-xs font-black uppercase tracking-widest opacity-70 mb-1">Freshness Status</h3>
          <div className="text-2xl font-bold">{result.category}</div>
          <div className="mt-2 text-sm font-medium opacity-80">Confidence: {result.confidence.toFixed(0)}%</div>
        </div>

        {/* Health Section */}
        <div className={`p-6 border-2 rounded-2xl flex flex-col items-center text-center ${getHealthColor(result.healthCategory)}`}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 mb-3">
            <i className={`fas ${result.healthCategory === HealthCategory.HEALTHY ? 'fa-heartbeat' : 'fa-info-circle'} text-2xl`}></i>
          </div>
          <h3 className="text-xs font-black uppercase tracking-widest opacity-70 mb-1">Health Grade</h3>
          <div className="text-2xl font-bold">{result.healthCategory}</div>
          <div className="mt-2 text-sm font-medium opacity-80">Score: {result.healthScore}/100</div>
        </div>
      </div>

      {/* Detailed Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center space-x-2 mb-3 text-slate-800">
            <i className="fas fa-microscope text-emerald-500"></i>
            <h3 className="font-bold">Freshness Report</h3>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed flex-grow">
            {result.analysisDetails}
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100">
             <span className="text-xs font-bold text-slate-400 uppercase">Tip:</span>
             <p className="text-xs text-slate-600 mt-1 italic">{result.safetyTip}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center space-x-2 mb-3 text-slate-800">
            <i className="fas fa-apple-alt text-orange-500"></i>
            <h3 className="font-bold">Nutrition Context</h3>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed flex-grow">
            {result.healthDetails}
          </p>
          <div className="mt-4">
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getHealthProgressColor(result.healthCategory)} transition-all duration-1000`}
                style={{ width: `${result.healthScore}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center space-x-2 mb-3 text-slate-800">
            <i className="fas fa-exchange-alt text-blue-500"></i>
            <h3 className="font-bold">Smart Alternatives</h3>
          </div>
          <div className="flex flex-wrap gap-2 flex-grow content-start">
            {result.alternatives && result.alternatives.length > 0 ? (
              result.alternatives.map((alt, idx) => (
                <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-xs font-semibold border border-blue-100">
                  {alt}
                </span>
              ))
            ) : (
              <p className="text-slate-400 text-xs italic">Great choice! No common alternatives needed.</p>
            )}
          </div>
          <p className="text-[10px] text-slate-400 mt-4 leading-tight uppercase font-medium">
            Based on nutritional density and common food swaps.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
