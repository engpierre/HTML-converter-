import React, { useState, useRef, MouseEvent, useEffect } from 'react';
import type { UploadedImage } from '../types';
import { CheckIcon, XIcon, CropIcon, FrameIcon } from './icons';

interface ImageSelectorProps {
  image: UploadedImage;
  onClose: () => void;
  onSnip: (dataUrl: string, x: number, y: number, width: number, height: number) => void;
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const ImageSelector: React.FC<ImageSelectorProps> = ({ image, onClose, onSnip }) => {
  const [selection, setSelection] = useState<Rect | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const [preview, setPreview] = useState<{ dataUrl: string; rect: Rect; sourceWidth: number; sourceHeight: number; } | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const getMousePos = (e: MouseEvent<HTMLDivElement>): { x: number; y: number } => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (preview) return; // Don't start a new selection if preview is active
    setIsSelecting(true);
    setStartPoint(getMousePos(e));
    setSelection(null);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isSelecting) return;
    const currentPos = getMousePos(e);
    const x = Math.min(startPoint.x, currentPos.x);
    const y = Math.min(startPoint.y, currentPos.y);
    const width = Math.abs(startPoint.x - currentPos.x);
    const height = Math.abs(startPoint.y - currentPos.y);
    setSelection({ x, y, width, height });
  };

  const handleMouseUp = () => {
    setIsSelecting(false);
    if (selection && selection.width > 10 && selection.height > 10 && imageRef.current) {
        generatePreview(selection);
    } else {
        setSelection(null);
    }
  };

  const generatePreview = (rect: Rect) => {
    if (!imageRef.current || !canvasRef.current) return;
    const img = imageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const scaleX = img.naturalWidth / img.width;
    const scaleY = img.naturalHeight / img.height;

    const sourceX = rect.x * scaleX;
    const sourceY = rect.y * scaleY;
    const sourceWidth = rect.width * scaleX;
    const sourceHeight = rect.height * scaleY;

    canvas.width = sourceWidth;
    canvas.height = sourceHeight;

    ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, sourceWidth, sourceHeight);
    setPreview({ dataUrl: canvas.toDataURL(), rect, sourceWidth, sourceHeight });
  };
  
  const handleConfirm = () => {
    if (preview) {
        onSnip(preview.dataUrl, 0, 0, preview.sourceWidth, preview.sourceHeight);
    }
  };

  const handleCancel = () => {
    setPreview(null);
    setSelection(null);
  };
  
  const handleSnipFullImage = () => {
    if (imageRef.current) {
      const img = imageRef.current;
      const naturalWidth = img.naturalWidth;
      const naturalHeight = img.naturalHeight;
      if (naturalWidth > 0 && naturalHeight > 0) {
        onSnip(image.src, 0, 0, naturalWidth, naturalHeight);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute top-5 right-5 flex items-center space-x-4 bg-gray-900/50 p-2 rounded-lg">
          <div className="flex items-center space-x-2">
            <CropIcon className="w-5 h-5 text-indigo-400" />
            <span className="text-gray-300">Click and drag to select an area</span>
          </div>
          <div className="h-6 border-l border-gray-600" />
          <button
            onClick={handleSnipFullImage}
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-150"
            title="Snip entire image"
          >
            <FrameIcon className="w-5 h-5" />
            <span>Snip Full Image</span>
          </button>
      </div>
      <div className="max-w-[90vw] max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
        <div
          className="relative inline-block cursor-crosshair"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          <img ref={imageRef} src={image.src} alt="selection source" className="max-w-[90vw] max-h-[90vh] object-contain select-none" />
          {selection && (
            <div
              className="absolute border-2 border-dashed border-indigo-400 bg-indigo-500/20 pointer-events-none"
              style={{
                left: selection.x,
                top: selection.y,
                width: selection.width,
                height: selection.height,
              }}
            />
          )}
           {preview && (
            <div className="absolute p-2 bg-gray-900 rounded-lg shadow-2xl flex flex-col space-y-2" 
                style={{ left: preview.rect.x + preview.rect.width + 10, top: preview.rect.y }}>
                <img src={preview.dataUrl} alt="preview" className="max-w-[200px] max-h-[200px] border border-gray-600 rounded" />
                <div className="flex justify-around">
                    <button onClick={handleConfirm} className="p-2 rounded-full bg-green-600 hover:bg-green-500 text-white">
                        <CheckIcon className="w-5 h-5"/>
                    </button>
                    <button onClick={handleCancel} className="p-2 rounded-full bg-red-600 hover:bg-red-500 text-white">
                        <XIcon className="w-5 h-5"/>
                    </button>
                </div>
            </div>
          )}
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default ImageSelector;