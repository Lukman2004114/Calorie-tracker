import { Utensils } from 'lucide-react';
import { ImageUpload } from './components/ImageUpload';
import { NutritionResult } from './components/NutritionResult';
import { useNutritionAnalysis } from './hooks/useNutritionAnalysis';

function App() {
  const { analyzeImage, isLoading, error, result, isMockData, reset } = useNutritionAnalysis();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-start px-4 py-10">

      {/* Header */}
      <div className="flex flex-col items-center gap-3 mb-8">
        <div className="flex items-center gap-2.5 bg-green-500/10 border border-green-500/20 rounded-2xl px-5 py-3">
          <Utensils className="w-6 h-6 text-green-400" />
          <h1 className="text-2xl font-bold text-white tracking-tight">Cal AI</h1>
        </div>
        <p className="text-slate-400 text-sm text-center">
          Upload a meal photo for instant nutrition analysis
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-[600px] bg-slate-800/40 backdrop-blur border border-slate-700/50 rounded-3xl p-6 shadow-2xl">
        {result ? (
          <NutritionResult
            data={result}
            onReset={reset}
            error={error}
            isMockData={isMockData}
          />
        ) : (
          <div className="flex flex-col gap-6">
            <ImageUpload onImageSelect={analyzeImage} isLoading={isLoading} />

            {isLoading && (
              <div className="flex flex-col items-center gap-3 py-4 animate-fade-in">
                <div className="w-10 h-10 rounded-full border-4 border-slate-600 border-t-green-400 animate-spin" />
                <p className="text-slate-400 text-sm">Analyzing your meal...</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <p className="text-slate-600 text-xs mt-8">Powered by Claude AI</p>
    </div>
  );
}

export default App;
