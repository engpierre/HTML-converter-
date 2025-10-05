// FIX: Implemented the full content for the App component.
import React, { useState, useCallback, useRef } from 'react';
import { useHistory } from './hooks/useHistory';
import type { CanvasElement, UploadedImage, Tool, ExportFormat, ExportSettings } from './types';
import { fileToBase64 } from './utils/fileUtils';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import ImageSelector from './components/ImageSelector';
import HTMLPasteModal from './components/HTMLPasteModal';
import ExportModal from './components/ExportModal';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';


const App: React.FC = () => {
  const [elementsState, { set: setElements, undo, redo, canUndo, canRedo }] = useHistory<CanvasElement[]>([]);
  const { present: elements } = elementsState;

  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [activeTool, setActiveTool] = useState<Tool>('select');
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

  // Modal states
  const [selectedImageForSnip, setSelectedImageForSnip] = useState<UploadedImage | null>(null);
  const [isHtmlModalOpen, setIsHtmlModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  const handleImageUpload = useCallback(async (files: FileList) => {
    const newImages: UploadedImage[] = [];
    for (const file of Array.from(files)) {
      const base64 = await fileToBase64(file);
      newImages.push({
        id: `image-${Date.now()}-${Math.random()}`,
        src: base64,
        name: file.name,
      });
    }
    setUploadedImages(prev => [...prev, ...newImages]);
  }, []);

  const handleImageSelect = useCallback((image: UploadedImage) => {
    setSelectedImageForSnip(image);
  }, []);

  const handleSnip = useCallback((dataUrl: string, x: number, y: number, width: number, height: number) => {
    const newElement: CanvasElement = {
      id: `element-${Date.now()}-${Math.random()}`,
      type: 'image',
      x: 50,
      y: 50,
      width,
      height,
      rotation: 0,
      src: dataUrl,
    };
    setElements([...elements, newElement]);
    setSelectedImageForSnip(null);
  }, [elements, setElements]);
  
  const handleAddText = useCallback(() => {
    const newElement: CanvasElement = {
      id: `element-${Date.now()}-${Math.random()}`,
      type: 'text',
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      rotation: 0,
      text: "Double-click to edit",
      fontSize: 24,
      fontFamily: "Arial",
      color: "#000000",
    };
    setElements([...elements, newElement]);
  }, [elements, setElements]);

  const handleAddHtml = useCallback(() => {
    setIsHtmlModalOpen(true);
  }, []);
  
  const handleHtmlCapture = useCallback((dataUrl: string) => {
    const newImageSource: UploadedImage = {
        id: `html-capture-${Date.now()}`,
        src: dataUrl,
        name: 'HTML Snippet Capture'
    };
    setIsHtmlModalOpen(false);
    setSelectedImageForSnip(newImageSource);
  }, []);

  const handleExport = useCallback((format: ExportFormat) => {
    setExportFormat(format);
  }, []);

  const handleConfirmExport = useCallback(async (settings: ExportSettings) => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    if (elements.length === 0) {
      console.warn("No elements to export.");
      setExportFormat(null);
      return;
    }

    setSelectedElementId(null); // Deselect elements for a clean export

    // Brief delay to allow UI to update
    await new Promise(resolve => setTimeout(resolve, 100));

    // Calculate the bounding box that contains all elements
    const padding = 20;
    const minX = Math.min(...elements.map(el => el.x)) - padding;
    const minY = Math.min(...elements.map(el => el.y)) - padding;
    const maxX = Math.max(...elements.map(el => el.x + el.width)) + padding;
    const maxY = Math.max(...elements.map(el => el.y + el.height)) + padding;

    const exportWidth = maxX - minX;
    const exportHeight = maxY - minY;

    const originalOverflow = canvasEl.style.overflow;

    try {
      // Temporarily change overflow to capture elements outside the container's initial bounds
      canvasEl.style.overflow = 'visible';

      const canvas = await html2canvas(canvasEl, {
        x: minX,
        y: minY,
        width: exportWidth,
        height: exportHeight,
        scale: settings.scale,
        backgroundColor: settings.includeBackground ? '#4a5568' : null, // Tailwind's gray-700
        useCORS: true,
        allowTaint: true,
      });

      if (settings.format === 'pdf') {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save('pageweaver-export.pdf');
      } else {
        const image = canvas.toDataURL(`image/${settings.format}`, settings.quality);
        const link = document.createElement('a');
        link.download = `pageweaver-export.${settings.format}`;
        link.href = image;
        link.click();
      }
    } catch (error) {
      console.error("Export failed:", error);
      alert("An error occurred during export. Please try again.");
    } finally {
      // Restore original style and close the modal
      canvasEl.style.overflow = originalOverflow;
      setExportFormat(null);
    }
  }, [elements]);


  return (
    <div className="bg-gray-800 text-gray-200 h-screen flex flex-col font-sans antialiased">
      <Header onUndo={undo} onRedo={redo} canUndo={canUndo} canRedo={canRedo} />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          uploadedImages={uploadedImages}
          onImageUpload={handleImageUpload}
          onImageSelect={handleImageSelect}
          activeTool={activeTool}
          setActiveTool={setActiveTool}
          onAddText={handleAddText}
          onAddHtml={handleAddHtml}
          onExport={handleExport}
        />
        <main className="flex-1 flex items-center justify-center p-4 bg-gray-700 relative overflow-auto">
          <Canvas
            ref={canvasRef}
            elements={elements}
            onElementsChange={setElements}
            selectedElementId={selectedElementId}
            setSelectedElementId={setSelectedElementId}
          />
        </main>
      </div>
      {selectedImageForSnip && (
        <ImageSelector
          image={selectedImageForSnip}
          onClose={() => setSelectedImageForSnip(null)}
          onSnip={handleSnip}
        />
      )}
      {isHtmlModalOpen && (
        <HTMLPasteModal
          onClose={() => setIsHtmlModalOpen(false)}
          onSourceReady={handleHtmlCapture}
        />
      )}
      {exportFormat && (
        <ExportModal
          format={exportFormat}
          onClose={() => setExportFormat(null)}
          onConfirmExport={handleConfirmExport}
        />
      )}
    </div>
  );
};

export default App;