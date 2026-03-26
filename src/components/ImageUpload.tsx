import { useRef, useState, useCallback } from 'react';
import { Camera, Upload } from 'lucide-react';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  isLoading: boolean;
}

export function ImageUpload({ onImageSelect, isLoading }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.match(/image\/(jpeg|png|webp)/)) return;
    if (file.size > 10 * 1024 * 1024) return;
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleAnalyze = () => {
    if (selectedFile) onImageSelect(selectedFile);
  };

  const handleChangePhoto = () => {
    setPreview(null);
    setSelectedFile(null);
    inputRef.current?.click();
  };

  return (
    <div className="w-full">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleInputChange}
        capture="environment"
      />

      {!preview ? (
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center gap-4
            cursor-pointer transition-all duration-200
            ${isDragging
              ? 'border-green-400 bg-green-500/10 scale-[1.02]'
              : 'border-slate-600 hover:border-green-500 hover:bg-slate-800/50 hover:scale-[1.01]'
            }
          `}
        >
          <div className={`p-4 rounded-full ${isDragging ? 'bg-green-500/20' : 'bg-slate-700'}`}>
            {isDragging
              ? <Upload className="w-10 h-10 text-green-400" />
              : <Camera className="w-10 h-10 text-slate-400" />
            }
          </div>
          <div className="text-center">
            <p className="text-white font-medium text-lg">Drop your meal photo here</p>
            <p className="text-slate-400 text-sm mt-1">or click to upload</p>
            <p className="text-slate-500 text-xs mt-2">JPG, PNG, WEBP · max 10MB</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 animate-fade-in">
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={preview}
              alt="Meal preview"
              className="w-full max-h-72 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleChangePhoto}
              disabled={isLoading}
              className="flex-1 py-3 rounded-xl border border-slate-600 text-slate-300 font-medium
                hover:border-slate-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Change Photo
            </button>
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="flex-2 flex-grow py-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600
                text-white font-semibold hover:from-green-400 hover:to-green-500 transition-all
                disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-500/25"
            >
              Analyze Meal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
