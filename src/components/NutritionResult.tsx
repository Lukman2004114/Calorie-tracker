import { Flame, AlertTriangle } from 'lucide-react';
import { NutritionResponse } from '../types/nutrition';
import { MacroCard } from './MacroCard';
import { FoodBreakdown } from './FoodBreakdown';

interface NutritionResultProps {
  data: NutritionResponse;
  onReset: () => void;
  error: string | null;
  isMockData: boolean;
}

export function NutritionResult({ data, onReset, error, isMockData }: NutritionResultProps) {
  const { total, food } = data.output;

  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      {error && isMockData && (
        <div className="flex items-start gap-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-yellow-300 font-semibold text-sm">Demo Data</p>
            <p className="text-yellow-400/80 text-xs mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Total Calories */}
      <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-500/30 rounded-2xl p-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flame className="w-6 h-6 text-green-400" />
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total Calories</span>
        </div>
        <p className="text-6xl font-bold text-white">{Math.round(total.calories)}</p>
        <p className="text-green-400 text-sm mt-1">kcal</p>
      </div>

      {/* Macro Cards */}
      <div className="grid grid-cols-3 gap-3">
        <MacroCard
          label="Protein"
          value={total.protein}
          unit="g"
          color="text-blue-400"
          bgColor="bg-blue-500"
          dailyMax={150}
          icon="💪"
        />
        <MacroCard
          label="Carbs"
          value={total.carbs}
          unit="g"
          color="text-yellow-400"
          bgColor="bg-yellow-500"
          dailyMax={300}
          icon="🌾"
        />
        <MacroCard
          label="Fat"
          value={total.fat}
          unit="g"
          color="text-red-400"
          bgColor="bg-red-500"
          dailyMax={80}
          icon="🥑"
        />
      </div>

      {/* Food Breakdown */}
      <FoodBreakdown items={food} />

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="w-full py-3.5 rounded-xl border border-slate-600 text-slate-300 font-medium
          hover:border-green-500 hover:text-green-400 transition-colors"
      >
        Analyze Another Meal
      </button>
    </div>
  );
}
