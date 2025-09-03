
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { generateVirtualTryOn } from './services/geminiService';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<string | null>(null);
  const [clothingImage, setClothingImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('Place the clothing item from the second image onto the person in the first image. Ensure a realistic fit and natural look.');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (setter: React.Dispatch<React.SetStateAction<string | null>>) => (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setter(reader.result as string);
      setError(null);
      setResultImage(null);
    };
    reader.onerror = () => {
      setError("Failed to read the image file.");
    };
    reader.readAsDataURL(file);
  };
  
  const handleClearImage = (setter: React.Dispatch<React.SetStateAction<string | null>>) => {
    setter(null);
    setResultImage(null);
  }

  const handleTryOn = useCallback(async () => {
    if (!personImage || !clothingImage) {
      setError('Please upload both a person and a clothing item.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
      // Data URL format is "data:[<mediatype>];base64,[<data>]"
      // We need to extract just the base64 data part.
      const personImageBase64 = personImage.split(',')[1];
      const clothingImageBase64 = clothingImage.split(',')[1];
      const personMimeType = personImage.split(';')[0].split(':')[1];
      const clothingMimeType = clothingImage.split(';')[0].split(':')[1];

      const generatedImage = await generateVirtualTryOn(
        personImageBase64,
        personMimeType,
        clothingImageBase64,
        clothingMimeType,
        prompt
      );
      setResultImage(generatedImage);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate image: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [personImage, clothingImage, prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-gray-800/50 rounded-2xl shadow-lg p-6 flex flex-col gap-6 backdrop-blur-sm border border-gray-700">
          <h2 className="text-2xl font-bold text-cyan-400">1. Upload Your Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploader 
              id="person-uploader"
              title="Person" 
              imagePreview={personImage} 
              onImageUpload={handleImageUpload(setPersonImage)}
              onClearImage={() => handleClearImage(setPersonImage)}
            />
            <ImageUploader 
              id="clothing-uploader"
              title="Clothing" 
              imagePreview={clothingImage} 
              onImageUpload={handleImageUpload(setClothingImage)} 
              onClearImage={() => handleClearImage(setClothingImage)}
            />
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-cyan-400 mb-3">2. Refine the Prompt (Optional)</h2>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-28 p-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all duration-300 placeholder-gray-500"
              placeholder="e.g., Make the t-shirt red."
              disabled={isLoading}
            />
          </div>

          <div>
             <h2 className="text-2xl font-bold text-cyan-400 mb-3">3. Generate</h2>
            <button
              onClick={handleTryOn}
              disabled={!personImage || !clothingImage || isLoading}
              className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 shadow-md hover:shadow-cyan-500/50 disabled:shadow-none flex items-center justify-center gap-2"
            >
             {isLoading ? 'Styling in Progress...' : 'Virtually Try On'}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-gray-800/50 rounded-2xl shadow-lg p-6 flex flex-col backdrop-blur-sm border border-gray-700">
          <h2 className="text-2xl font-bold text-purple-400 mb-4">Your Virtual Look</h2>
          <ResultDisplay isLoading={isLoading} resultImage={resultImage} error={error} />
        </div>
      </main>
    </div>
  );
};

export default App;
