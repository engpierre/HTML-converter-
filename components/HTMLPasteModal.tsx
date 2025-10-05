import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import { CropIcon, XIcon, HTMLIcon } from './icons';

interface HTMLPasteModalProps {
  onClose: () => void;
  onSourceReady: (dataUrl: string) => void;
}

const HTMLPasteModal: React.FC<HTMLPasteModalProps> = ({ onClose, onSourceReady }) => {
  const [htmlContent, setHtmlContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCaptureClick = async () => {
    if (!htmlContent.trim() || !previewRef.current) return;
    
    setIsLoading(true);
    try {
        const iframe = previewRef.current.querySelector('iframe');
        if (!iframe || !iframe.contentWindow) {
            throw new Error("Preview content not ready");
        }
        
        // Use the iframe's body for capture
        const targetElement = iframe.contentWindow.document.body;
        
        const canvas = await html2canvas(targetElement, {
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff', // Explicitly set background
        });

        const dataUrl = canvas.toDataURL('image/png');
        onSourceReady(dataUrl);
    } catch (error) {
        console.error("Failed to capture HTML preview:", error);
        alert("Sorry, there was an error capturing the preview. Please try again.");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-gray-900 z-50 flex flex-col"
    >
        {/* Header */}
        <header className="flex-shrink-0 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 flex justify-between items-center p-4">
            <div className="flex items-center space-x-3">
                <HTMLIcon className="w-6 h-6 text-indigo-400" />
                <h2 className="text-xl font-bold text-gray-100">HTML Snippet Tool</h2>
            </div>
            <div className="flex items-center space-x-4">
                <button
                    onClick={handleCaptureClick}
                    disabled={!htmlContent.trim() || isLoading}
                    className="px-5 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors flex items-center space-x-2 disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                    <CropIcon className="w-5 h-5" />
                    <span>{isLoading ? 'Capturing...' : 'Snip Preview'}</span>
                </button>
                <div className="h-6 border-l border-gray-600" />
                <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700 transition-colors" title="Close (Esc)">
                    <XIcon className="w-6 h-6" />
                </button>
            </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-2 gap-4 min-h-0 p-4">
          {/* Editor Pane */}
          <div className="flex flex-col bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
            <h3 className="text-lg font-semibold p-3 bg-gray-900 border-b border-gray-700 text-gray-300">HTML Code</h3>
            <textarea
              value={htmlContent}
              onChange={(e) => setHtmlContent(e.target.value)}
              className="w-full h-full bg-gray-800 text-gray-200 p-3 resize-none focus:outline-none font-mono text-sm"
              placeholder="Paste your HTML code here..."
              spellCheck="false"
              autoFocus
            />
          </div>

          {/* Preview Pane */}
          <div className="flex flex-col bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
            <h3 className="text-lg font-semibold p-3 bg-gray-900 border-b border-gray-700 text-gray-300">Live Preview</h3>
            <div ref={previewRef} className="w-full h-full bg-white">
              <iframe
                srcDoc={htmlContent}
                title="html-preview"
                className="w-full h-full border-none"
                sandbox="allow-scripts allow-same-origin" // allow-same-origin is important for html2canvas
              />
            </div>
          </div>
        </div>
    </div>
  );
};

export default HTMLPasteModal;