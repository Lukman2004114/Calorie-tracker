interface MacroCardProps {
  label: string;
  value: number;
  unit: string;
  color: string;
  bgColor: string;
  dailyMax: number;
  icon: string;
}

export function MacroCard({ label, value, unit, color, bgColor, dailyMax, icon }: MacroCardProps) {
  const pct = Math.min((value / dailyMax) * 100, 100);

  return (
    <div className="bg-slate-800/60 rounded-2xl p-4 flex flex-col gap-3 border border-slate-700/50">
      <div className="flex items-center justify-between">
        <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <div>
        <span className={`text-2xl font-bold ${color}`}>{Math.round(value)}</span>
        <span className="text-slate-400 text-sm ml-1">{unit}</span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${bgColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-slate-500 text-xs">{Math.round(pct)}% of daily goal</p>
    </div>
  );
}
