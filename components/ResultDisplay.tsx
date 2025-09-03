
import React, { useState, useEffect } from 'react';
import { LoadingSpinner, ImageIcon } from './IconComponents';

interface ResultDisplayProps {
  isLoading: boolean;
  resultImage: string | null;
  error: string | null;
}

const loadingMessages = [
  "Warming up the AI stylist...",
  "Selecting the perfect fabric...",
  "Tailoring the outfit...",
  "Adding the finishing touches...",
  "Final fitting in progress...",
  "Revealing your new look...",
];

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, resultImage, error }) => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isLoading) {
      interval = setInterval(() => {
        setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
      }, 2500);
    } else {
      setCurrentMessageIndex(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <LoadingSpinner className="w-12 h-12 text-cyan-400" />
          <p className="text-lg font-medium text-gray-300">{loadingMessages[currentMessageIndex]}</p>
          <p className="text-sm text-gray-500">This can take a moment, please wait.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 text-center p-4 border-2 border-red-500/50 bg-red-900/20 rounded-lg">
          <p className="text-lg font-semibold text-red-400">An Error Occurred</p>
          <p className="text-gray-300">{error}</p>
        </div>
      );
    }

    if (resultImage) {
      return (
        <img
          src={resultImage}
          alt="Virtual try-on result"
          className="w-full h-full object-contain rounded-lg shadow-lg"
        />
      );
    }

    return (
      <div className="flex flex-col items-center justify-center gap-4 text-center text-gray-500">
        <ImageIcon className="w-20 h-20 text-gray-600" />
        <p className="text-lg font-medium">Your result will appear here</p>
        <p className="max-w-xs">Upload images and click "Virtually Try On" to see the magic happen!</p>
      </div>
    );
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900/50 rounded-lg p-4 min-h-[300px] lg:min-h-full">
      {renderContent()}
    </div>
  );
};
