import React from 'react';
import { WeaveIcon, UndoIcon, RedoIcon } from './icons';

interface HeaderProps {
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const Header: React.FC<HeaderProps> = ({ onUndo, onRedo, canUndo, canRedo }) => {
  return (
    <header className="flex items-center justify-between p-3 bg-gray-900 border-b border-gray-700 shadow-md z-10">
      <div className="flex items-center space-x-2">
        <WeaveIcon className="w-6 h-6 text-indigo-400" />
        <h1 className="text-xl font-bold text-gray-100 tracking-wider">PageWeaver</h1>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="p-2 rounded-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Undo (Ctrl+Z)"
        >
          <UndoIcon className="w-5 h-5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className="p-2 rounded-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Redo (Ctrl+Y)"
        >
          <RedoIcon className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;