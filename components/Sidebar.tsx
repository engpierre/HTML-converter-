import React, { useRef } from 'react';
import type { UploadedImage, Tool } from '../types';
import { UploadIcon, TextIcon, PNGIcon, JPGIcon, PDFIcon, HTMLIcon } from './icons';

interface SidebarProps {
  uploadedImages: UploadedImage[];
  onImageUpload: (files: FileList) => void;
  onImageSelect: (image: UploadedImage) => void;
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  onAddText: () => void;
  onAddHtml: () => void;
  onExport: (format: 'png' | 'jpeg' | 'pdf') => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  uploadedImages,
  onImageUpload,
  onImageSelect,
  onAddText,
  onAddHtml,
  onExport,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      onImageUpload(e.target.files);
    }
  };

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-700 flex flex-col p-4 space-y-6">
      <div className="flex-shrink-0">
        <h2 className="text-lg font-semibold mb-3 text-indigo-400">Tools</h2>
        <div className="space-y-2">
          <button
            onClick={onAddText}
            className="w-full flex items-center space-x-3 p-2 rounded-md hover:bg-indigo-500/20 text-gray-300 hover:text-white transition-colors duration-150"
          >
            <TextIcon className="w-5 h-5" />
            <span>Add Text Block</span>
          </button>
          <button
            onClick={onAddHtml}
            className="w-full flex items-center space-x-3 p-2 rounded-md hover:bg-indigo-500/20 text-gray-300 hover:text-white transition-colors duration-150"
          >
            <HTMLIcon className="w-5 h-5" />
            <span>Add HTML Block</span>
          </button>
        </div>
      </div>
      
      <div className="flex-shrink-0">
         <h2 className="text-lg font-semibold mb-3 text-indigo-400">Export</h2>
         <div className="space-y-2">
            <button onClick={() => onExport('png')} className="w-full flex items-center space-x-3 p-2 rounded-md hover:bg-indigo-500/20 text-gray-300 hover:text-white transition-colors duration-150">
                <PNGIcon className="w-5 h-5" />
                <span>Export as PNG...</span>
            </button>
            <button onClick={() => onExport('jpeg')} className="w-full flex items-center space-x-3 p-2 rounded-md hover:bg-indigo-500/20 text-gray-300 hover:text-white transition-colors duration-150">
                <JPGIcon className="w-5 h-5" />
                <span>Export as JPEG...</span>
            </button>
            <button onClick={() => onExport('pdf')} className="w-full flex items-center space-x-3 p-2 rounded-md hover:bg-indigo-500/20 text-gray-300 hover:text-white transition-colors duration-150">
                <PDFIcon className="w-5 h-5" />
                <span>Export as PDF...</span>
            </button>
         </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <h2 className="text-lg font-semibold mb-3 text-indigo-400">Sources</h2>
        <input
          type="file"
          multiple
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          onClick={handleUploadClick}
          className="w-full flex items-center justify-center space-x-2 p-2.5 mb-4 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors duration-150 shadow-md"
        >
          <UploadIcon className="w-5 h-5" />
          <span>Upload Images</span>
        </button>
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {uploadedImages.map((image) => (
            <div
              key={image.id}
              onClick={() => onImageSelect(image)}
              className="group cursor-pointer rounded-md overflow-hidden border-2 border-transparent hover:border-indigo-500 transition-all duration-200"
            >
              <img
                src={image.src}
                alt={image.name}
                className="w-full h-28 object-cover group-hover:opacity-80 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
