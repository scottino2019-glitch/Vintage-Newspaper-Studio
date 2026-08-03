import React, { useState } from 'react';
import { NewspaperProject, PaperTexture, GridColumns, ArticleBlock } from '../types';
import { FONT_OPTIONS, FONT_PAIR_PRESETS, loadCustomGoogleFont } from '../data/fonts';
import { VINTAGE_STOCK_IMAGES } from '../data/stockImages';
import { PRESET_TEMPLATES } from '../data/presets';
import { 
  Type, 
  Grid, 
  Palette, 
  FileText, 
  Image as ImageIcon, 
  Plus, 
  BookOpen, 
  Sliders, 
  Sparkles,
  Layers,
  Wand2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Edit3,
  Shuffle,
  Search
} from 'lucide-react';

interface SidebarEditorProps {
  project: NewspaperProject;
  onUpdateProject: (updater: (prev: NewspaperProject) => NewspaperProject) => void;
  onSelectPreset: (preset: NewspaperProject) => void;
  onAddBlock: () => void;
  onEditBlock: (block: ArticleBlock) => void;
  onDeleteBlock: (id: string) => void;
  onMoveBlock: (id: string, dir: 'up' | 'down') => void;
  onOpenRubyBuilder: () => void;
}

export const SidebarEditor: React.FC<SidebarEditorProps> = ({
  project,
  onUpdateProject,
  onSelectPreset,
  onAddBlock,
  onEditBlock,
  onDeleteBlock,
  onMoveBlock,
  onOpenRubyBuilder
}) => {
  const [activeTab, setActiveTab] = useState<'masthead' | 'layout' | 'blocks' | 'fonts' | 'templates'>('masthead');
  const [customFontInput, setCustomFontInput] = useState('');

  const { masthead } = project;

  const updateMasthead = (field: string, value: any) => {
    onUpdateProject(prev => ({
      ...prev,
      masthead: { ...prev.masthead, [field]: value }
    }));
  };

  // Apply a font preset combination globally
  const handleApplyFontPreset = (presetId: string) => {
    const preset = FONT_PAIR_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    onUpdateProject(prev => ({
      ...prev,
      masthead: {
        ...prev.masthead,
        titleFont: preset.titleFont
      },
      blocks: prev.blocks.map(b => ({
        ...b,
        titleFont: preset.titleFont,
        bodyFont: preset.bodyFont,
        calligraphyFont: preset.calligraphyFont || b.calligraphyFont
      }))
    }));
  };

  // Load and apply a custom Google Font
  const handleApplyCustomFont = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customFontInput.trim()) return;

    const fontName = customFontInput.trim();
    loadCustomGoogleFont(fontName);
    const fontId = fontName.toLowerCase().replace(/[^a-z0-9]/g, '-');

    onUpdateProject(prev => ({
      ...prev,
      masthead: {
        ...prev.masthead,
        titleFont: fontId
      },
      blocks: prev.blocks.map(b => ({
        ...b,
        titleFont: fontId
      }))
    }));

    setCustomFontInput('');
  };

  // Auto-organize blocks for a clean balanced layout
  const handleShuffleLayout = () => {
    onUpdateProject(prev => {
      // Intelligently arrange block column spans & types for optical balance
      const newBlocks = prev.blocks.map((block, idx) => {
        if (idx === 0) {
          // Lead story
          return { ...block, colSpan: (prev.gridColumns === '2-col' ? 2 : 2) as 1 | 2 | 3 | 4, hasDropCap: true };
        } else if (idx === 1) {
          return { ...block, colSpan: 1 as 1 | 2 | 3 | 4 };
        } else {
          return { ...block, colSpan: 1 as 1 | 2 | 3 | 4 };
        }
      });

      const grids: GridColumns[] = ['3-col-asym', 'magazine-hero', '2-col', '4-col-equal', 'masonry-flow', '3-col-equal'];
      const currentIdx = grids.indexOf(prev.gridColumns);
      const nextGrid = grids[(currentIdx + 1) % grids.length];

      return {
        ...prev,
        gridColumns: nextGrid,
        blocks: newBlocks
      };
    });
  };

  return (
    <aside className="w-full lg:w-96 bg-stone-900 border-r border-stone-800 flex flex-col h-full text-stone-100 select-none overflow-hidden">
      
      {/* Navigation Tabs */}
      <div className="flex border-b border-stone-800 bg-stone-950/80 p-1.5 gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('masthead')}
          className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition whitespace-nowrap ${
            activeTab === 'masthead'
              ? 'bg-amber-600 text-stone-950 shadow-sm font-bold'
              : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
          }`}
        >
          <Type size={15} />
          <span>Testata</span>
        </button>

        <button
          onClick={() => setActiveTab('layout')}
          className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition whitespace-nowrap ${
            activeTab === 'layout'
              ? 'bg-amber-600 text-stone-950 shadow-sm font-bold'
              : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
          }`}
        >
          <Grid size={15} />
          <span>Griglia</span>
        </button>

        <button
          onClick={() => setActiveTab('blocks')}
          className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition whitespace-nowrap ${
            activeTab === 'blocks'
              ? 'bg-amber-600 text-stone-950 shadow-sm font-bold'
              : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
          }`}
        >
          <Layers size={15} />
          <span>Articoli ({project.blocks.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('fonts')}
          className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition whitespace-nowrap ${
            activeTab === 'fonts'
              ? 'bg-amber-600 text-stone-950 shadow-sm font-bold'
              : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
          }`}
        >
          <Sparkles size={15} />
          <span>Font</span>
        </button>

        <button
          onClick={() => setActiveTab('templates')}
          className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition whitespace-nowrap ${
            activeTab === 'templates'
              ? 'bg-amber-600 text-stone-950 shadow-sm font-bold'
              : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
          }`}
        >
          <Wand2 size={15} />
          <span>Stili</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* TAB 1: MASTHEAD */}
        {activeTab === 'masthead' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-bold text-amber-500 font-serif mb-1">Personalizza la Testata</h3>
              <p className="text-xs text-stone-400">Modifica il titolo del quotidiano, il carattere tipografico e i dettagli di stampa.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Titolo del Quotidiano / Gazzetta:</label>
                <input
                  type="text"
                  value={masthead.title}
                  onChange={(e) => updateMasthead('title', e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 font-serif font-bold text-sm focus:outline-none focus:border-amber-500"
                  placeholder="Es. THE SHANGHAI CHRONICLE"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Sottotitolo / Motto:</label>
                <input
                  type="text"
                  value={masthead.subtitle}
                  onChange={(e) => updateMasthead('subtitle', e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 font-serif italic text-xs focus:outline-none focus:border-amber-500"
                  placeholder="Es. GIORNALE INDIPENDENTE D'EPOCA"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Dettagli di Stampa (Anno, Prezzo, Luogo):</label>
                <textarea
                  rows={2}
                  value={masthead.metaText}
                  onChange={(e) => updateMasthead('metaText', e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 font-mono text-xs focus:outline-none focus:border-amber-500"
                  placeholder="ANNO CVI - N. 142 — PECHINO, OGGI — PREZZO: 5 CASH"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Font del Titolo:</label>
                  <select
                    value={masthead.titleFont}
                    onChange={(e) => updateMasthead('titleFont', e.target.value)}
                    className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                  >
                    {FONT_OPTIONS.map(f => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Dimensione Font Titolo:</label>
                  <select
                    value={masthead.titleFontSize || '3.8rem'}
                    onChange={(e) => updateMasthead('titleFontSize', e.target.value)}
                    className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                  >
                    <option value="2.8rem">Piccolo (2.8rem)</option>
                    <option value="3.8rem">Standard (3.8rem)</option>
                    <option value="4.5rem">Grande (4.5rem)</option>
                    <option value="5.2rem">Titano (5.2rem)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Colore Inchiostro Titolo:</label>
                <div className="flex space-x-2">
                  <input
                    type="color"
                    value={masthead.titleColor || '#111111'}
                    onChange={(e) => updateMasthead('titleColor', e.target.value)}
                    className="w-9 h-9 rounded-lg border border-stone-700 bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    value={masthead.titleColor || '#111111'}
                    onChange={(e) => updateMasthead('titleColor', e.target.value)}
                    className="flex-1 bg-stone-950 border border-stone-700 rounded-lg px-3 text-xs font-mono text-stone-200"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LAYOUT & PAPER */}
        {activeTab === 'layout' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-amber-500 font-serif mb-1">Griglia Colonne & Carta</h3>
              <p className="text-xs text-stone-400">Scegli la struttura della pagina o rigenera la disposizione automaticamente.</p>
            </div>

            {/* Quick Layout Generator Button */}
            <button
              onClick={handleShuffleLayout}
              className="w-full py-2.5 px-3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-md transition"
            >
              <Shuffle size={16} />
              <span>Rigenera Layout Casuale (Auto-Shuffle)</span>
            </button>

            {/* Column Presets */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-2">Disposizione & Stili Layout:</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: '3-col-asym', label: '📜 Gazzetta Asimmetrica', desc: '2fr + 1fr + 1fr (Stile Shanghai)' },
                  { id: 'magazine-hero', label: '🏛️ Rivista Hero', desc: 'Grande notiziario in alto + 3 sotto' },
                  { id: '2-col', label: '📰 Tabloid 2 Colonne', desc: '1fr + 1fr con divisorio centrale' },
                  { id: '4-col-equal', label: '🗞️ Broadsheet 4 Colonne', desc: '4 colonne strette tradizionali' },
                  { id: 'masonry-flow', label: '✨ Flusso Fluido (Masonry)', desc: 'Adattamento automatico senza buchi vuoti' },
                  { id: '3-col-equal', label: '📐 3 Colonne Bilanciate', desc: '1fr + 1fr + 1fr classiche' }
                ].map(g => (
                  <button
                    key={g.id}
                    onClick={() => onUpdateProject(prev => ({ ...prev, gridColumns: g.id as GridColumns }))}
                    className={`p-3 rounded-lg border text-left text-xs transition ${
                      project.gridColumns === g.id
                        ? 'bg-amber-950/60 border-amber-500 text-amber-200 font-bold'
                        : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <div className="font-bold">{g.label}</div>
                    <div className="text-[10px] text-stone-500 mt-1">{g.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Paper Texture Presets */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-2">Carta & Texture d'Epoca:</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'yellowed-1920', name: '📜 Giallo 1920 Anni \'20', desc: 'Filigrana d\'epoca, sfumatura dorata & vignette', bg: 'radial-gradient(circle, #f9f3e3, #decfa9)' },
                  { id: 'parchment', name: '🏺 Pergamena Antica', desc: 'Macchie d\'invecchiamento e bordo bruciato', bg: 'radial-gradient(circle, #f6e9cb, #d1b882)' },
                  { id: 'dark-aged', name: '📜 Carta Scura Archivio', desc: 'Carta fortemente ossidata e brunita dal tempo', bg: 'radial-gradient(circle, #e2d1a3, #a6894c)' },
                  { id: 'bicolor-crimson', name: '🗞️ Stampa Rubino Bicolore', desc: 'Retinatura tipografica e bordi rosso rubino', bg: 'linear-gradient(135deg, #fbf7ee, #f2e8d5)' },
                  { id: 'pink-financial', name: '📰 Gazzetta Rosa / FT', desc: 'Sfondo rosa salmone stile giornale economico', bg: 'radial-gradient(circle, #f8dbce, #e2b39f)' },
                  { id: 'kraft-cardboard', name: '📦 Carta Kraft Ruvida', desc: 'Cartoncino grezzo con fibre di legno a vista', bg: 'radial-gradient(circle, #ddc197, #b18a58)' },
                  { id: 'modern-light', name: '📰 Quotidiano Moderno', desc: 'Grigio chiaro sobrio con trama fine newsprint', bg: 'linear-gradient(180deg, #faf9f6, #efece5)' },
                  { id: 'white-clean', name: '📄 Bianco Candido', desc: 'Edizione digitale pulita ad alta nitidezza', bg: '#ffffff' }
                ].map(tex => (
                  <button
                    key={tex.id}
                    onClick={() => onUpdateProject(prev => ({ ...prev, texture: tex.id as PaperTexture }))}
                    className={`p-2.5 rounded-lg border text-left text-xs flex items-start space-x-2.5 transition ${
                      project.texture === tex.id
                        ? 'bg-amber-950/60 border-amber-500 ring-1 ring-amber-500/50 shadow-md'
                        : 'bg-stone-950/60 border-stone-800 hover:border-stone-700 hover:bg-stone-900/60'
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-md border border-stone-600 shadow-sm shrink-0 mt-0.5"
                      style={{ background: tex.bg }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className={`font-bold text-[11px] truncate ${project.texture === tex.id ? 'text-amber-200' : 'text-stone-200'}`}>
                        {tex.name}
                      </div>
                      <div className="text-[9px] text-stone-400 leading-tight mt-0.5 line-clamp-2">
                        {tex.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Max Width Controls */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-stone-300">Larghezza Foglio Gazzetta:</label>
                <span className="font-mono text-amber-400 font-bold text-xs bg-stone-950 px-2 py-0.5 rounded border border-stone-800">
                  {project.maxWidth || '1100px'}
                </span>
              </div>

              {/* Quick Width Buttons Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-4 gap-1.5 mb-3">
                {[
                  { value: '500px', label: '📱 500px', desc: 'Mini' },
                  { value: '650px', label: '📱 650px', desc: 'Tabloid' },
                  { value: '800px', label: '💻 800px', desc: 'Compatto' },
                  { value: '950px', label: '💻 950px', desc: 'Stretto' },
                  { value: '1100px', label: '📰 1100px', desc: 'Standard' },
                  { value: '1250px', label: '🗞️ 1250px', desc: 'Broadsheet' },
                  { value: '1400px', label: '🏛️ 1400px', desc: 'Extra Wide' },
                  { value: '100%', label: '🖥️ 100%', desc: 'Full' }
                ].map(w => (
                  <button
                    key={w.value}
                    onClick={() => onUpdateProject(prev => ({ ...prev, maxWidth: w.value }))}
                    className={`p-1.5 rounded-lg border text-left transition ${
                      project.maxWidth === w.value || (w.value === '1100px' && !project.maxWidth)
                        ? 'bg-amber-950/70 border-amber-500 text-amber-200 font-bold shadow-xs'
                        : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold leading-tight">{w.label}</div>
                    <div className="text-[8px] text-stone-500 mt-0.5">{w.desc}</div>
                  </button>
                ))}
              </div>

              {/* Width Slider (for pixel values) */}
              <div className="bg-stone-950/80 p-3 rounded-lg border border-stone-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-stone-400">
                  <span>Regola Larghezza in Pixel (400px - 1600px):</span>
                </div>
                <input
                  type="range"
                  min="400"
                  max="1600"
                  step="25"
                  value={
                    project.maxWidth && project.maxWidth.endsWith('px')
                      ? parseInt(project.maxWidth, 10) || 1100
                      : 1100
                  }
                  onChange={(e) => onUpdateProject(prev => ({ ...prev, maxWidth: `${e.target.value}px` }))}
                  className="w-full accent-amber-500 bg-stone-800 h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex items-center justify-between text-[10px] font-mono text-stone-500">
                  <span>400px</span>
                  <span>1100px</span>
                  <span>1600px</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BLOCKS LIST */}
        {activeTab === 'blocks' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-amber-500 font-serif">Trafiletti & Articoli</h3>
                <p className="text-xs text-stone-400">Gestisci i blocchi di testo e riquadri.</p>
              </div>
              <button
                onClick={onAddBlock}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs transition flex items-center space-x-1"
              >
                <Plus size={14} />
                <span>Aggiungi</span>
              </button>
            </div>

            {/* Quick Helper for Calligraphy Ruby */}
            <button
              onClick={onOpenRubyBuilder}
              className="w-full py-2 px-3 bg-stone-950 hover:bg-stone-800 border border-amber-500/30 text-amber-400 rounded-lg text-xs font-semibold flex items-center justify-center space-x-2 transition"
            >
              <Sparkles size={14} />
              <span>Inserisci Carattere Cinese / Russo con Phonetics</span>
            </button>

            {/* Blocks List */}
            <div className="space-y-2">
              {project.blocks.map((b, idx) => (
                <div
                  key={b.id}
                  className="bg-stone-950 border border-stone-800 rounded-lg p-3 flex items-center justify-between hover:border-stone-700 transition"
                >
                  <div className="flex-1 min-w-0 mr-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-stone-800 text-amber-400">
                        {b.type.replace('article_', '')}
                      </span>
                      {b.colSpan && b.colSpan > 1 && (
                        <span className="text-[10px] font-mono text-stone-500">
                          {b.colSpan} col
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-xs text-stone-200 truncate mt-1">
                      {b.title || 'Senza Titolo'}
                    </div>
                  </div>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => onMoveBlock(b.id, 'up')}
                      disabled={idx === 0}
                      className="p-1 text-stone-400 hover:text-stone-200 disabled:opacity-30"
                      title="Sposta Su"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      onClick={() => onMoveBlock(b.id, 'down')}
                      disabled={idx === project.blocks.length - 1}
                      className="p-1 text-stone-400 hover:text-stone-200 disabled:opacity-30"
                      title="Sposta Giù"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      onClick={() => onEditBlock(b)}
                      className="p-1 text-amber-400 hover:text-amber-300"
                      title="Modifica"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => onDeleteBlock(b.id)}
                      className="p-1 text-red-400 hover:text-red-300"
                      title="Elimina"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FONTS STUDIO */}
        {activeTab === 'fonts' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-amber-500 font-serif mb-1">Studio Tipografico & Font</h3>
              <p className="text-xs text-stone-400">Cambia facilmente carattere a tutti gli articoli o carica qualsiasi Google Font.</p>
            </div>

            {/* Global Font Presets Combinations */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider">
                1-Click Stili Tipografici Completi:
              </label>
              <div className="grid grid-cols-1 gap-2">
                {FONT_PAIR_PRESETS.map(preset => (
                  <button
                    key={preset.id}
                    onClick={() => handleApplyFontPreset(preset.id)}
                    className="p-3 bg-stone-950 hover:bg-stone-850 border border-stone-800 hover:border-amber-500 rounded-xl text-left transition flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-serif font-bold text-xs text-amber-400 group-hover:text-amber-300">
                        {preset.name}
                      </div>
                      <div className="text-[11px] text-stone-400 mt-0.5">
                        {preset.description}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase text-amber-500 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">
                      Applica
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Google Font Loader */}
            <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-3">
              <label className="block text-xs font-semibold text-stone-300 flex items-center space-x-1.5">
                <Search size={14} className="text-amber-400" />
                <span>Carica un Google Font Personalizzato:</span>
              </label>
              <form onSubmit={handleApplyCustomFont} className="flex space-x-2">
                <input
                  type="text"
                  value={customFontInput}
                  onChange={(e) => setCustomFontInput(e.target.value)}
                  placeholder="Es: Montserrat, Cinzel Decorative, Great Vibes"
                  className="flex-1 bg-stone-900 border border-stone-700 rounded-lg px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-xs transition"
                >
                  Carica
                </button>
              </form>
              <p className="text-[10px] text-stone-500 italic">
                Inserisci il nome esatto di qualsiasi font presente su Google Fonts e verrà applicato all'istante a tutti i titoli.
              </p>
            </div>

            {/* Font Catalog List */}
            <div className="space-y-4">
              <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                Catalogo Font Disponibili:
              </div>

              {FONT_OPTIONS.map(f => (
                <div key={f.id} className="bg-stone-950 p-3 rounded-xl border border-stone-800 flex items-center justify-between">
                  <div className="flex-1 pr-3">
                    <div className="text-xs font-bold text-stone-300 mb-1">{f.name}</div>
                    <div className="text-lg text-amber-200" style={{ fontFamily: f.family }}>
                      {f.sampleText}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onUpdateProject(prev => ({
                        ...prev,
                        masthead: { ...prev.masthead, titleFont: f.id },
                        blocks: prev.blocks.map(b => ({ ...b, titleFont: f.id }))
                      }));
                    }}
                    className="px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-amber-400 border border-stone-700 rounded-lg text-[10px] font-bold transition whitespace-nowrap"
                  >
                    Usa nei Titoli
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TEMPLATES PRESETS */}
        {activeTab === 'templates' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-amber-500 font-serif mb-1">Modelli Pronti & Esempi</h3>
              <p className="text-xs text-stone-400">Carica layout pronti ispirati a storici quotidiani orientali ed europei.</p>
            </div>

            <div className="space-y-3">
              {PRESET_TEMPLATES.map(preset => (
                <div
                  key={preset.id}
                  onClick={() => onSelectPreset(preset)}
                  className="bg-stone-950 hover:bg-stone-850 p-4 rounded-xl border border-stone-800 hover:border-amber-500/60 cursor-pointer transition group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif font-bold text-sm text-stone-100 group-hover:text-amber-400 transition">
                      {preset.name}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500 px-2 py-0.5 rounded bg-stone-900 border border-stone-800">
                      {preset.blocks.length} articoli
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 italic">
                    {preset.masthead.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </aside>
  );
};
