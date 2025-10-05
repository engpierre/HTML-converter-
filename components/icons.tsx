// FIX: Implemented the full content for the icons module.
import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;

const createIcon = (path: React.ReactNode): React.FC<IconProps> => (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    {path}
  </svg>
);

export const WeaveIcon = createIcon(<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />);
export const UndoIcon = createIcon(<path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z" />);
export const RedoIcon = createIcon(<path d="M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.8 14.5c1.05-3.19 4.05-5.5 7.7-5.5 1.96 0 3.73.72 5.12 1.88L13 14h9V5l-3.6 3.6z" />);
export const UploadIcon = createIcon(<path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z" />);
export const TextIcon = createIcon(<path d="M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z" />);
export const PNGIcon = createIcon(<path fillRule="evenodd" clipRule="evenodd" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8.5 15H7.3l-2.3-3.1V15H4V9h1.2l2.3 3.1V9H8.5v6zm5.5-1.5V9H11v6h1.5v-2h1.1l.9 2H16l-.9-2.1c.5-.3.9-.8.9-1.4zm-1.5-1h-1.1v-1h1.1v1zm4.5 2.5H19V9h-1.5v6z" />);
export const JPGIcon = createIcon(<path fillRule="evenodd" clipRule="evenodd" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9.5 15H8V9h1.5v6zm-3 0H5V9h1.5v6zm6.5 0H16V9h-3.5c-.8 0-1.5.7-1.5 1.5v3c0 .8.7 1.5 1.5 1.5zm0-4.5h2v3h-2v-3zm-5-1.5V9H6.2l-1.2 6H6.5l.7-3.5.7 3.5h1.5l-1.2-6H9.5z" />);
export const PDFIcon = createIcon(<path fillRule="evenodd" clipRule="evenodd" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8.5 15H7.3l-2.3-3.1V15H4V9h1.2l2.3 3.1V9H8.5v6zm5-1.5H12V9h-1.5v6H12v-2h1.5c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5zm0-1h-1.5v-1H12v1h1.5v1zm4.5 2.5H19V9h-1.5v6z" />);
export const HTMLIcon = createIcon(<path d="m13.43 17.57 5.14-5.14c.39-.39.39-1.02 0-1.41l-5.14-5.14c-.39-.39-1.02-.39-1.41 0l-1.42 1.42L12 8.7c.39.39.39 1.02 0 1.41L10.59 11.5c-.39.39-1.02.39-1.41 0l-1.42-1.41-1.42 1.41 5.14 5.14c.39.39 1.02.39 1.41 0l1.42-1.41 1.12 1.12zM3 5c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2V5zm2 0h14v14H5V5z" />);
export const CheckIcon = createIcon(<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />);
export const XIcon = createIcon(<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />);
export const CropIcon = createIcon(<path d="M17 15h2V7c0-1.1-.9-2-2-2H9v2h8v8zM7 17V1H5v4H1v2h4v10c0 1.1.9 2 2 2h10v4h2v-4h4v-2H7z" />);
export const FrameIcon = createIcon(<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12z" />);
export const CameraIcon = createIcon(<path d="M9.4 15.5h5.2l-1.6-2.1c-.2-.3-.5-.3-.7 0l-1.3 1.7-1-1.2c-.2-.2-.5-.2-.7 0l-.9 1.6zM20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-1 14H5c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h14c.6 0 1 .4 1 1v10c0 .6-.4 1-1 1z" />);
