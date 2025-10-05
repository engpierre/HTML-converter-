// FIX: Implemented the full content for the Canvas component.
import React, { useState, useRef, useCallback, forwardRef, useImperativeHandle } from 'react';
import type { CanvasElement } from '../types';

interface CanvasProps {
  elements: CanvasElement[];
  onElementsChange: (elements: CanvasElement[]) => void;
  selectedElementId: string | null;
  setSelectedElementId: (id: string | null) => void;
}

const Canvas = forwardRef<HTMLDivElement, CanvasProps>(({ elements, onElementsChange, selectedElementId, setSelectedElementId }, ref) => {
  const [draggingElement, setDraggingElement] = useState<{ id: string, offsetX: number, offsetY: number } | null>(null);
  const [editingElementId, setEditingElementId] = useState<string | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => canvasContainerRef.current as HTMLDivElement);

  const handleElementMouseDown = (e: React.MouseEvent<HTMLDivElement>, element: CanvasElement) => {
    e.stopPropagation();
    setSelectedElementId(element.id);
    const rect = e.currentTarget.getBoundingClientRect();
    setDraggingElement({
      id: element.id,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    });
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingElement) return;

    const canvasRect = e.currentTarget.getBoundingClientRect();
    const newX = e.clientX - canvasRect.left - draggingElement.offsetX;
    const newY = e.clientY - canvasRect.top - draggingElement.offsetY;

    const updatedElements = elements.map(el =>
      el.id === draggingElement.id ? { ...el, x: newX, y: newY } : el
    );
    onElementsChange(updatedElements);
  }, [draggingElement, elements, onElementsChange]);

  const handleMouseUp = useCallback(() => {
    setDraggingElement(null);
  }, []);

  const handleCanvasClick = () => {
    setSelectedElementId(null);
    setEditingElementId(null);
  };
  
  const handleElementDoubleClick = (elementId: string) => {
    const element = elements.find(el => el.id === elementId);
    if(element && element.type === 'text'){
        setEditingElementId(elementId);
    }
  };
  
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>, elementId: string) => {
    const updatedElements = elements.map(el =>
      el.id === elementId ? { ...el, text: e.target.value } : el
    );
    onElementsChange(updatedElements);
  };

  const renderElement = (element: CanvasElement) => {
    const isSelected = selectedElementId === element.id;
    const isEditing = editingElementId === element.id;
    const style = {
      position: 'absolute' as const,
      left: element.x,
      top: element.y,
      width: element.width,
      height: element.height,
      transform: `rotate(${element.rotation}deg)`,
      outline: isSelected ? '2px solid #6366f1' : 'none',
      outlineOffset: '2px',
      cursor: draggingElement ? 'grabbing' : 'grab',
    };

    if (element.type === 'image') {
      return (
        <div key={element.id} style={style} onMouseDown={(e) => handleElementMouseDown(e, element)}>
          <img src={element.src} alt="" className="w-full h-full object-cover pointer-events-none select-none" />
        </div>
      );
    }
    
    if (element.type === 'text') {
        if (isEditing) {
            return (
                 <textarea
                    key={element.id}
                    style={{...style, fontFamily: element.fontFamily, fontSize: element.fontSize, color: element.color, cursor: 'text', resize: 'none'}}
                    value={element.text}
                    onChange={(e) => handleTextChange(e, element.id)}
                    onBlur={() => setEditingElementId(null)}
                    autoFocus
                    onMouseDown={(e) => e.stopPropagation()}
                 />
            )
        }
        return (
            <div
                key={element.id}
                style={{...style, fontFamily: element.fontFamily, fontSize: element.fontSize, color: element.color, userSelect: 'none' }}
                onMouseDown={(e) => handleElementMouseDown(e, element)}
                onDoubleClick={() => handleElementDoubleClick(element.id)}
            >
                {element.text}
            </div>
        );
    }

    return null;
  };

  return (
    <div
      ref={canvasContainerRef}
      className="w-[1200px] h-[800px] bg-gray-600 relative shadow-lg overflow-hidden"
      onClick={handleCanvasClick}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp} // Stop dragging if mouse leaves canvas
    >
      {elements.map(renderElement)}
    </div>
  );
});

export default Canvas;
