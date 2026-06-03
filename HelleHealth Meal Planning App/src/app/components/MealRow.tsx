import React from 'react';
import { Meal, MealNutrition } from '../data/mockData';
import { Activity, AlertCircle, ArrowRight, CheckCircle2, Info } from 'lucide-react';

interface MealRowProps {
  meal: Meal;
  onSwapClick?: (mealId: string) => void;
}

export function MealRow({ meal, onSwapClick }: MealRowProps) {
  const isOptimised = meal.status === 'optimised';
  const currentGL = isOptimised && meal.optimisedGL ? meal.optimisedGL : meal.baselineGL;
  const currentName = isOptimised && meal.optimisedName ? meal.optimisedName : meal.name;
  const currentNut = isOptimised && meal.optimisedNutrition ? meal.optimisedNutrition : meal.baselineNutrition;

  const getGLColor = (gl: number) => {
    if (gl < 10) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (gl < 20) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-rose-700 bg-rose-50 border-rose-200';
  };

  const getGLDot = (gl: number) => {
    if (gl < 10) return 'bg-emerald-500';
    if (gl < 20) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className={`p-4 border rounded-xl mb-3 transition-all ${isOptimised ? 'border-emerald-200 bg-white shadow-sm' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{meal.day}</span>
          <h4 className={`font-medium text-lg mt-0.5 ${isOptimised ? 'text-emerald-900' : 'text-gray-900'}`}>
            {currentName}
          </h4>
        </div>
        <div className={`flex items-center px-2.5 py-1 rounded-full border ${getGLColor(currentGL)}`}>
          <div className={`w-2 h-2 rounded-full mr-2 ${getGLDot(currentGL)}`}></div>
          <span className="font-bold text-sm">GL {currentGL.toFixed(1)}</span>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-3">
        <span><strong className="text-gray-900">{currentNut.carbs}g</strong> Carbs</span>
        <span className="text-gray-400">•</span>
        <span><strong className="text-gray-900">{currentNut.netCarbs}g</strong> Net Carbs</span>
        <span className="text-gray-400">•</span>
        <span><strong className="text-gray-900">{currentNut.fibre}g</strong> Fibre</span>
        <span className="text-gray-400">•</span>
        <span><strong className="text-gray-900">{currentNut.protein}g</strong> Protein</span>
        <span className="text-gray-400">•</span>
        <span><strong className="text-gray-900">{currentNut.fat}g</strong> Fat</span>
        <span className="text-gray-400">•</span>
        <span><strong className="text-gray-900">{currentNut.kcal}</strong> kcal</span>
      </div>

      {!isOptimised && meal.swapIdea && onSwapClick && (
        <button 
          onClick={() => onSwapClick(meal.id)}
          className="mt-4 flex items-center text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors w-fit"
        >
          <Activity className="w-4 h-4 mr-2" />
          Optimise this meal
        </button>
      )}

      {isOptimised && (
        <div className="mt-3 flex items-start bg-emerald-50 text-emerald-800 p-3 rounded-lg text-sm">
          <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
          <p>Swap applied: {meal.swapIdea}</p>
        </div>
      )}
    </div>
  );
}
