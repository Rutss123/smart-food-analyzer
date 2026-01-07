
import React, { useRef } from 'react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  currentImage: string | null;
  isProcessing: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, currentImage, isProcessing }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("File is too large. Please select an image under 10MB.");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    if (!isProcessing) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg"
        className="hidden"
      />

      {!currentImage ? (
        <div 
          onClick={triggerFileInput}
          className="border-2 border-dashed border-slate-300 rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/30 transition-all duration-300 group"
        >
          <div className="bg-slate-100 p-4 rounded-full mb-4 group-hover:bg-emerald-100 transition-colors">
            <i className="fas fa-cloud-upload-alt text-slate-400 text-3xl group-hover:text-emerald-600"></i>
          </div>
          <p className="text-lg font-semibold text-slate-700">Upload Food Image</p>
          <p className="text-sm text-slate-500 mt-2">Supports JPG, PNG (Max 10MB)</p>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200">
          <img 
            src={currentImage} 
            alt="Preview" 
            className="w-full h-64 sm:h-96 object-cover"
          />
          {!isProcessing && (
            <button 
              onClick={triggerFileInput}
              className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-white shadow-md transition-all flex items-center space-x-2"
            >
              <i className="fas fa-sync-alt"></i>
              <span>Change Image</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
