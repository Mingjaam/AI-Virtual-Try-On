
import React, { useRef } from 'react';
import { UploadIcon, TrashIcon } from './IconComponents';

interface ImageUploaderProps {
  id: string;
  title: string;
  imagePreview: string | null;
  onImageUpload: (file: File) => void;
  onClearImage: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ id, title, imagePreview, onImageUpload, onClearImage }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const handleClearClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault(); // Prevent label from triggering file input
    event.stopPropagation();
    onClearImage();
     if(inputRef.current) {
      inputRef.current.value = ""; // Reset file input
    }
  };


  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg font-semibold text-purple-400">{title}</h3>
      <div className="relative aspect-square w-full">
        {imagePreview ? (
          <div className="relative w-full h-full group">
            <img src={imagePreview} alt={`${title} preview`} className="w-full h-full object-cover rounded-lg shadow-md" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
               <button onClick={handleClearClick} className="p-3 bg-red-600/80 hover:bg-red-500 rounded-full text-white transition-colors">
                 <TrashIcon className="w-6 h-6" />
               </button>
            </div>
          </div>
        ) : (
          <label
            htmlFor={id}
            className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed border-gray-600 rounded-lg cursor-pointer bg-gray-900/50 hover:bg-gray-800/70 transition-colors"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
              <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
              <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
            </div>
            <input 
              id={id} 
              type="file" 
              className="hidden" 
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileChange} 
              ref={inputRef}
            />
          </label>
        )}
      </div>
    </div>
  );
};
