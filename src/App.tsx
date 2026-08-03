import React, { useState, useEffect } from 'react';
import { NewspaperProject, ArticleBlock } from './types';
import { PRESET_TEMPLATES } from './data/presets';
import { HeaderBar } from './components/HeaderBar';
import { SidebarEditor } from './components/SidebarEditor';
import { NewspaperCanvas } from './components/NewspaperCanvas';
import { BlockEditorModal } from './components/BlockEditorModal';
import { HtmlExportModal } from './components/HtmlExportModal';
import { RubyBuilderModal } from './components/RubyBuilderModal';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { Sparkles, Info, Layout, Plus, Check } from 'lucide-react';

const STORAGE_KEY = 'vintage_newspaper_studio_project_v1';

export default function App() {
  // Load saved project or default to Shanghai Chronicle sample requested by user
  const [project, setProject] = useState<NewspaperProject>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load project from localStorage:', e);
    }
    return PRESET_TEMPLATES[0];
  });

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [editingBlock, setEditingBlock] = useState<ArticleBlock | null>(null);
  
  // Modals state
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [isHtmlModalOpen, setIsHtmlModalOpen] = useState(false);
  const [isRubyModalOpen, setIsRubyModalOpen] = useState(false);
  
  // View mode state
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Auto-save project changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (e) {
      console.error('Failed to save project:', e);
    }
  }, [project]);

  // Listen for canvas toolbar grid column & paper max width changes
  useEffect(() => {
    const handleGridChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setProject(prev => ({
          ...prev,
          gridColumns: customEvent.detail
        }));
      }
    };
    const handleWidthChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setProject(prev => ({
          ...prev,
          maxWidth: customEvent.detail
        }));
      }
    };
    window.addEventListener('change-grid-columns', handleGridChange);
    window.addEventListener('change-paper-max-width', handleWidthChange);
    return () => {
      window.removeEventListener('change-grid-columns', handleGridChange);
      window.removeEventListener('change-paper-max-width', handleWidthChange);
    };
  }, []);

  // Handle Preset selection
  const handleSelectPreset = (preset: NewspaperProject) => {
    setProject(preset);
    setSelectedBlockId(null);
  };

  // Add new block
  const handleAddBlock = () => {
    const newBlock: ArticleBlock = {
      id: `block-${Date.now()}`,
      type: 'article_principal',
      title: 'Nuova Notizia del Giorno',
      subtitle: 'Approfondimento speciale della redazione',
      content: 'Inserisci qui il testo del nuovo trafiletto. Puoi aggiungere caratteri calligrafici orientali, frasi in cirillico corsivo, o foto d\'epoca.',
      colSpan: 1,
      titleFont: 'cinzel',
      bodyFont: 'playfair',
      borderBottom: true
    };

    setProject(prev => ({
      ...prev,
      blocks: [...prev.blocks, newBlock]
    }));

    setEditingBlock(newBlock);
    setIsBlockModalOpen(true);
  };

  // Save edited block
  const handleSaveBlock = (updatedBlock: ArticleBlock) => {
    setProject(prev => ({
      ...prev,
      blocks: prev.blocks.map(b => b.id === updatedBlock.id ? updatedBlock : b)
    }));
  };

  // Delete block
  const handleDeleteBlock = (id: string) => {
    setProject(prev => ({
      ...prev,
      blocks: prev.blocks.filter(b => b.id !== id)
    }));
    if (selectedBlockId === id) setSelectedBlockId(null);
  };

  // Move block up or down
  const handleMoveBlock = (id: string, direction: 'up' | 'down') => {
    setProject(prev => {
      const idx = prev.blocks.findIndex(b => b.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.blocks.length) return prev;

      const newBlocks = [...prev.blocks];
      const temp = newBlocks[idx];
      newBlocks[idx] = newBlocks[targetIdx];
      newBlocks[targetIdx] = temp;

      return { ...prev, blocks: newBlocks };
    });
  };

  // Insert Ruby character from builder into current editing block or new block
  const handleInsertRuby = (char: string, rt: string) => {
    if (editingBlock) {
      setEditingBlock(prev => prev ? {
        ...prev,
        calligraphyChar: char,
        calligraphyRt: rt,
        type: prev.type === 'article_principal' ? 'article_calligraphy' : prev.type
      } : null);
    } else {
      // Add a calligraphy block directly
      const newCalligBlock: ArticleBlock = {
        id: `block-${Date.now()}`,
        type: 'article_calligraphy',
        title: `Trafiletto: ${char}`,
        content: `Significato ed eziologia del termine o proverbio. La forma espressiva descrive il contesto della notizia.`,
        calligraphyChar: char,
        calligraphyRt: rt,
        calligraphyFont: 'zhi-mang-xing',
        calligraphyColor: '#8c1d1d',
        colSpan: 1,
        titleFont: 'cinzel',
        bodyFont: 'playfair'
      };
      setProject(prev => ({ ...prev, blocks: [...prev.blocks, newCalligBlock] }));
    }
  };

  // Export high-resolution PNG image using html-to-image
  const handleExportPng = async () => {
    // Deselect any block so edit highlights and floating toolbars are removed
    setSelectedBlockId(null);

    // Brief pause to allow React to re-render without selection state
    await new Promise(resolve => setTimeout(resolve, 150));

    const canvasNode = document.getElementById('newspaper-paper-canvas');
    if (!canvasNode) return;

    try {
      setIsExporting(true);

      const filter = (node: HTMLElement) => {
        // Exclude UI controls marked with no-print
        if (node.classList && node.classList.contains('no-print')) {
          return false;
        }
        return true;
      };

      // Measure exact canvas bounds including scrolling dimensions
      const width = canvasNode.scrollWidth || canvasNode.offsetWidth;
      const height = canvasNode.scrollHeight || canvasNode.offsetHeight;

      let dataUrl: string;
      try {
        dataUrl = await toPng(canvasNode, {
          cacheBust: true,
          quality: 0.98,
          pixelRatio: 2,
          width,
          height,
          filter,
          style: {
            transform: 'none',
            margin: '0',
            maxWidth: 'none',
            maxHeight: 'none'
          }
        });
      } catch (err) {
        console.warn('High-res PNG render failed, attempting fallback render:', err);
        dataUrl = await toPng(canvasNode, {
          width,
          height,
          filter,
          style: {
            transform: 'none',
            margin: '0',
            maxWidth: 'none',
            maxHeight: 'none'
          }
        });
      }

      const link = document.createElement('a');
      link.download = `${project.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Export PNG failed:', err);
      alert('Impossibile generare l\'immagine PNG. Prova a utilizzare l\'esportazione HTML o la funzione Stampa/PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  // Print PDF trigger
  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-900 selection:text-amber-100">
      
      {/* Header Navigation */}
      <HeaderBar
        project={project}
        isReadOnly={isReadOnly}
        onToggleReadOnly={() => setIsReadOnly(!isReadOnly)}
        onSelectPreset={handleSelectPreset}
        onOpenHtmlExport={() => setIsHtmlModalOpen(true)}
        onExportPng={handleExportPng}
        onPrintPdf={handlePrintPdf}
        onReset={() => handleSelectPreset(PRESET_TEMPLATES[0])}
      />

      {/* Main Workspace Split View */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Left Sidebar Editor (Hidden in read-only preview mode) */}
        {!isReadOnly && (
          <SidebarEditor
            project={project}
            onUpdateProject={setProject}
            onSelectPreset={handleSelectPreset}
            onAddBlock={handleAddBlock}
            onEditBlock={(block) => {
              setEditingBlock(block);
              setIsBlockModalOpen(true);
            }}
            onDeleteBlock={handleDeleteBlock}
            onMoveBlock={handleMoveBlock}
            onOpenRubyBuilder={() => setIsRubyModalOpen(true)}
          />
        )}

        {/* Center/Right Newspaper Canvas View */}
        <main className="flex-1 bg-stone-900 overflow-y-auto p-4 sm:p-8 flex flex-col items-center justify-start relative">
          
          {/* Quick Info bar */}
          <div
            className="no-print w-full mb-4 flex items-center justify-between text-xs text-stone-400 bg-stone-950/70 border border-stone-800 px-4 py-2 rounded-lg transition-all duration-300"
            style={{ width: project.maxWidth === '100%' ? '100%' : (project.maxWidth || '1100px'), maxWidth: '100%' }}
          >
            <div className="flex items-center space-x-2">
              <Info size={14} className="text-amber-500" />
              <span>
                {isReadOnly 
                  ? 'Modalità Anteprima Schermo Intero attivata. Clicca su "Modifica Layout" in alto per riaprire il pannello strumenti.' 
                  : 'Clicca su qualsiasi articolo nel foglio per modificarne il contenuto o usa il pannello laterale.'}
              </span>
            </div>
            <div className="hidden sm:block font-mono text-[11px] text-stone-500">
              Col: {project.gridColumns} | {project.blocks.length} Trafiletti
            </div>
          </div>

          {/* Realistic Newspaper Sheet Canvas */}
          <NewspaperCanvas
            project={project}
            selectedBlockId={selectedBlockId}
            onSelectBlock={setSelectedBlockId}
            onEditBlock={(block) => {
              setEditingBlock(block);
              setIsBlockModalOpen(true);
            }}
            onUpdateBlock={handleSaveBlock}
            onDeleteBlock={handleDeleteBlock}
            onMoveBlock={handleMoveBlock}
            onAddBlock={handleAddBlock}
            isReadOnly={isReadOnly}
          />
        </main>
      </div>

      {/* MODAL 1: Block Editor */}
      <BlockEditorModal
        isOpen={isBlockModalOpen}
        onClose={() => {
          setIsBlockModalOpen(false);
          setEditingBlock(null);
        }}
        block={editingBlock}
        onSave={handleSaveBlock}
        onOpenRubyBuilder={() => setIsRubyModalOpen(true)}
      />

      {/* MODAL 2: HTML & CSS Code Export */}
      <HtmlExportModal
        isOpen={isHtmlModalOpen}
        onClose={() => setIsHtmlModalOpen(false)}
        project={project}
      />

      {/* MODAL 3: Ruby & Phonetics Assistant */}
      <RubyBuilderModal
        isOpen={isRubyModalOpen}
        onClose={() => setIsRubyModalOpen(false)}
        onInsert={handleInsertRuby}
      />

    </div>
  );
}
