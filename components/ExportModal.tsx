import React, { useState, useEffect } from 'react';
import type { ExportSettings } from '../types';
import { XIcon, PNGIcon, JPGIcon, PDFIcon } from './icons';

interface ExportModalProps {
  format: 'png' | 'jpeg' | 'pdf';
  onClose: () => void;
  onConfirmExport: (settings: ExportSettings) => void;
}

const ExportModal: React.FC<ExportModalProps> = ({ format, onClose, onConfirmExport }) => {
  const [scale, setScale] = useState(2);
  const [quality, setQuality] = useState(0.92);
  const [includeBackground, setIncludeBackground] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleConfirm = () => {
    onConfirmExport({
      format,
      scale,
      quality,
      includeBackground,
    });
  };
  
  const Icon = format === 'png' ? PNGIcon : format === 'jpeg' ? JPGIcon : PDFIcon;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-md border border-gray-700" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <Icon className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-bold">Export Options</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700">
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Scale Setting */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Resolution Scale</label>
            <div className="flex space-x-2">
              {[1, 2, 4].map(s => (
                <button
                  key={s}
                  onClick={() => setScale(s)}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-semibold transition-colors ${
                    scale === s ? 'bg-indigo-600 text-white' : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          {/* Quality Setting (JPEG only) */}
          {format === 'jpeg' && (
            <div>
              <label htmlFor="quality" className="block text-sm font-medium text-gray-300 mb-2">
                Image Quality ({Math.round(quality * 100)}%)
              </label>
              <input
                id="quality"
                type="range"
                min="0.1"
                max="1"
                step="0.01"
                value={quality}
                onChange={(e) => setQuality(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          )}
          
          {/* Background Setting */}
          <div>
            <div className="flex items-center">
              <input
                id="includeBackground"
                type="checkbox"
                checked={includeBackground}
                onChange={(e) => setIncludeBackground(e.target.checked)}
                className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="includeBackground" className="ml-2 block text-sm text-gray-300">
                Include Background
              </label>
            </div>
            <p className="text-xs text-gray-500 mt-1 ml-6">
                {format === 'png' && !includeBackground ? 'Exports with a transparent background.' : `Exports with the solid canvas background.`}
            </p>
          </div>
        </div>

        <div className="p-4 bg-gray-900/50 border-t border-gray-700 flex justify-end">
          <button
            onClick={handleConfirm}
            className="px-6 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
          >
            Export as {format.toUpperCase()}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
