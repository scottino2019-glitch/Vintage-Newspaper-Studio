import React from 'react';
import { NewspaperProject } from '../types';
import { PRESET_TEMPLATES } from '../data/presets';
import { 
  Printer, 
  Download, 
  Code, 
  Eye, 
  Edit3, 
  Newspaper, 
  Sparkles, 
  RotateCcw,
  BookOpen
} from 'lucide-react';

interface HeaderBarProps {
  project: NewspaperProject;
  isReadOnly: boolean;
  onToggleReadOnly: () => void;
  onSelectPreset: (preset: NewspaperProject) => void;
  onOpenHtmlExport: () => void;
  onExportPng: () => void;
  onPrintPdf: () => void;
  onReset: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  project,
  isReadOnly,
  onToggleReadOnly,
  onSelectPreset,
  onOpenHtmlExport,
  onExportPng,
  onPrintPdf,
  onReset
}) => {
  return (
    <header className="bg-stone-950 border-b border-stone-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-stone-100 select-none z-30">
      
      {/* Brand & Title */}
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-amber-600 text-stone-950 rounded-xl shadow-md">
          <Newspaper size={24} />
        </div>
        <div>
          <h1 className="font-serif font-bold text-lg tracking-tight text-amber-100 flex items-center space-x-2">
            <span>Vintage Newspaper Studio</span>
            <span className="text-[10px] uppercase font-sans font-semibold bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded border border-amber-500/30">
              v2.0
            </span>
          </h1>
          <p className="text-xs text-stone-400">Editor di Gazzette & Quotidiani d'Epoca</p>
        </div>
      </div>

      {/* Quick Actions & Controls */}
      <div className="flex items-center space-x-2 flex-wrap">
        
        {/* Preset Selector */}
        <select
          onChange={(e) => {
            const found = PRESET_TEMPLATES.find(p => p.id === e.target.value);
            if (found) onSelectPreset(found);
          }}
          value={project.id}
          className="bg-stone-900 border border-stone-700 text-stone-200 text-xs rounded-lg px-3 py-2 font-medium focus:outline-none focus:border-amber-500"
        >
          {PRESET_TEMPLATES.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        {/* View mode toggle */}
        <button
          onClick={onToggleReadOnly}
          className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition border ${
            isReadOnly
              ? 'bg-amber-600 text-stone-950 border-amber-500 font-bold'
              : 'bg-stone-900 text-stone-300 border-stone-700 hover:bg-stone-800'
          }`}
        >
          {isReadOnly ? <Eye size={15} /> : <Edit3 size={15} />}
          <span>{isReadOnly ? 'Anteprima Lettura' : 'Modifica Layout'}</span>
        </button>

        {/* Export Code HTML */}
        <button
          onClick={onOpenHtmlExport}
          className="px-3 py-2 bg-stone-900 hover:bg-stone-800 text-amber-400 border border-amber-500/30 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition"
        >
          <Code size={15} />
          <span>Codice HTML/CSS</span>
        </button>

        {/* Download PNG */}
        <button
          onClick={onExportPng}
          className="px-3 py-2 bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition"
        >
          <Download size={15} />
          <span>Scarica PNG</span>
        </button>

        {/* Print / PDF */}
        <button
          onClick={onPrintPdf}
          className="px-3 py-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs flex items-center space-x-1.5 transition shadow-sm"
        >
          <Printer size={15} />
          <span>Stampa / PDF</span>
        </button>

      </div>
    </header>
  );
};
