// FIX: Implemented the full content for the types module.
export interface UploadedImage {
  id: string;
  src: string;
  name: string;
}

export type Tool = 'select' | 'text' | 'html';

export type ExportFormat = 'png' | 'jpeg' | 'pdf';

export interface ExportSettings {
  format: ExportFormat;
  scale: number;
  quality: number;
  includeBackground: boolean;
}

export interface CanvasElement {
  id: string;
  type: 'image' | 'text';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  
  // Image specific
  src?: string;

  // Text specific
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
}
