import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FoodItem } from '../types/nutrition';

interface FoodBreakdownProps {
  items: FoodItem[];
}

export function FoodBreakdown({ items }: FoodBreakdownProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="bg-slate-800/60 rounded-2xl border border-slate-700/50 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-700/30 transition-colors"
      >
        <span className="text-white font-semibold">Food Breakdown</span>
        <span className="text-slate-400">
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </span>
      </button>

      {expanded && (
        <div className="divide-y divide-slate-700/50">
          {items.map((item, i) => (
            <div key={i} className="px-5 py-3 flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{item.name}</p>
                <p className="text-slate-400 text-xs mt-0.5">{item.quantity}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
                    P {Math.round(item.protein)}g
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-yellow-500 inline-block" />
                    C {Math.round(item.carbs)}g
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                    F {Math.round(item.fat)}g
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-white font-semibold text-sm">{item.calories}</p>
                <p className="text-slate-400 text-xs">kcal</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
