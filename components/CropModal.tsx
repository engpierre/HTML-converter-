// FIX: Implemented the full content for the CropModal component.
import React, { useState, useRef, MouseEvent, useEffect } from 'react';
import { CheckIcon, XIcon, CropIcon } from './icons';

interface CropModalProps {
  imageSrc: string;
  onClose: () => void;
  onCrop: (dataUrl: string) => void;
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const CropModal: React.FC<CropModalProps> = ({ imageSrc, onClose, onCrop }) => {
  const [selection, setSelection] = useState<Rect | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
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
    if (selection && selection.width < 10 && selection.height < 10) {
        setSelection(null);
    }
  };

  const handleConfirm = () => {
    if (!selection || !imageRef.current || !canvasRef.current) return;
    const img = imageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const scaleX = img.naturalWidth / img.width;
    const scaleY = img.naturalHeight / img.height;

    const sourceX = selection.x * scaleX;
    const sourceY = selection.y * scaleY;
    const sourceWidth = selection.width * scaleX;
    const sourceHeight = selection.height * scaleY;

    canvas.width = sourceWidth;
    canvas.height = sourceHeight;

    ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, sourceWidth, sourceHeight);
    onCrop(canvas.toDataURL());
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm" onClick={onClose}>
        <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center space-x-4 bg-gray-900/50 p-3 rounded-lg">
            <CropIcon className="w-6 h-6 text-indigo-400" />
            <span className="text-gray-200 font-semibold">Click and drag to crop image</span>
        </div>

        <div className="max-w-[90vw] max-h-[80vh] relative" onClick={(e) => e.stopPropagation()}>
            <div
            className="relative inline-block cursor-crosshair"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            >
            <img ref={imageRef} src={imageSrc} alt="crop source" className="max-w-[90vw] max-h-[80vh] object-contain select-none" />
            {selection && (
                <div
                className="absolute border-2 border-dashed border-indigo-400 bg-indigo-500/30 pointer-events-none"
                style={{
                    left: selection.x,
                    top: selection.y,
                    width: selection.width,
                    height: selection.height,
                }}
                />
            )}
            </div>
        </div>
        
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center space-x-4 bg-gray-900/70 p-2 rounded-xl shadow-lg">
            <button onClick={onClose} className="p-3 rounded-full hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors" title="Cancel Crop">
                <XIcon className="w-6 h-6"/>
            </button>
            <button 
                onClick={handleConfirm}
                disabled={!selection}
                className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center space-x-2"
                title="Confirm Crop"
            >
                <CheckIcon className="w-6 h-6"/>
                <span>Crop</span>
            </button>
        </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CropModal;
