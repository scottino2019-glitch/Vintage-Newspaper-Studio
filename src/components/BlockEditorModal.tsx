import React, { useState, useEffect } from 'react';
import { ArticleBlock, BlockType, ImageFilter } from '../types';
import { FONT_OPTIONS } from '../data/fonts';
import { VINTAGE_STOCK_IMAGES } from '../data/stockImages';
import { X, Check, Type, Image as ImageIcon, Sparkles, Layers, Frame, Palette } from 'lucide-react';

interface BlockEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  block: ArticleBlock | null;
  onSave: (updatedBlock: ArticleBlock) => void;
  onOpenRubyBuilder: () => void;
}

export const BlockEditorModal: React.FC<BlockEditorModalProps> = ({
  isOpen,
  onClose,
  block,
  onSave,
  onOpenRubyBuilder
}) => {
  const [formData, setFormData] = useState<Partial<ArticleBlock>>({});

  useEffect(() => {
    if (block) {
      setFormData({ ...block });
    }
  }, [block]);

  if (!isOpen || !block) return null;

  const handleChange = (field: keyof ArticleBlock, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(formData as ArticleBlock);
    onClose();
  };

  const blockTypes: { id: BlockType; label: string; desc: string }[] = [
    { id: 'article_principal', label: 'Articolo Principale', desc: 'Titolo grande, capolettera e testo principale' },
    { id: 'article_calligraphy', label: 'Articolo con Carattere Calligrafico', desc: 'Con ideogramma Cinese/Giapponese o frase Cirillica' },
    { id: 'article_boxed', label: 'Riquadro speciale / Tabù', desc: 'Box con sfondino d\'epoca e bordo doppio' },
    { id: 'article_photo', label: 'Foto con Dicitura', desc: 'Immagine d\'epoca con dicitura e descrizione' },
    { id: 'article_advert', label: 'Annuncio Commerciale Vintage', desc: 'Pubblicità vintage, elisir o brevetti d\'epoca' },
    { id: 'article_classifieds', label: 'Piccoli Annunci', desc: 'Elenco compatto di annunci in colonne' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-stone-900 border border-stone-700 rounded-xl shadow-2xl max-w-2xl w-full p-6 text-stone-100 relative my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-800">
          <div className="flex items-center space-x-2 text-amber-500">
            <Type size={22} />
            <h2 className="text-xl font-bold font-serif">Modifica Trafiletto / Articolo</h2>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-200 p-1 rounded-lg hover:bg-stone-800 transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 my-6 max-h-[70vh] overflow-y-auto pr-2">
          
          {/* Block Type */}
          <div>
            <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
              Tipologia Trafiletto:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {blockTypes.map(t => (
                <button
                  key={t.id}
                  onClick={() => handleChange('type', t.id)}
                  className={`text-left p-3 rounded-lg border text-xs transition ${
                    formData.type === t.id
                      ? 'bg-amber-950/60 border-amber-500 text-amber-200'
                      : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  <div className="font-bold mb-1">{t.label}</div>
                  <div className="text-[10px] text-stone-400">{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Title, Subtitle, Kicker & PullQuote */}
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1">
                <label className="block text-xs font-medium text-stone-300 mb-1">Occhiello / Tag (Kicker):</label>
                <input
                  type="text"
                  value={formData.kicker || ''}
                  onChange={(e) => handleChange('kicker', e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-amber-400 font-mono text-xs focus:outline-none focus:border-amber-500 uppercase tracking-wider"
                  placeholder="Es. CRONACA, EDICOLA"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-medium text-stone-300 mb-1">Titolo dell'Articolo:</label>
                <input
                  type="text"
                  value={formData.title || ''}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 font-serif focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">Sottotitolo (Sommario / Sommario Decks):</label>
              <input
                type="text"
                value={formData.subtitle || ''}
                onChange={(e) => handleChange('subtitle', e.target.value)}
                className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 font-serif italic text-sm focus:outline-none focus:border-amber-500"
                placeholder="Didascalia o approfondimento dell'articolo"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1">Citazione in Evidenza (Pull Quote):</label>
              <input
                type="text"
                value={formData.pullQuote || ''}
                onChange={(e) => handleChange('pullQuote', e.target.value)}
                className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-amber-200 font-serif italic text-xs focus:outline-none focus:border-amber-500"
                placeholder="«Una frase d'impatto da mettere in evidenza al centro»"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-xs font-medium text-stone-300 mb-1">Testo dell'Articolo:</label>
            <textarea
              rows={6}
              value={formData.content || ''}
              onChange={(e) => handleChange('content', e.target.value)}
              className="w-full bg-stone-950 border border-stone-700 rounded-lg p-3 text-stone-100 font-serif text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Oriental & Cyrillic Calligraphy Section */}
          <div className="bg-stone-950/80 p-4 rounded-xl border border-stone-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-amber-400 text-sm font-semibold">
                <Sparkles size={16} />
                <span>Carattere Calligrafico (Cinese, Giapponese o Russo Corsivo)</span>
              </div>
              <button
                type="button"
                onClick={onOpenRubyBuilder}
                className="text-xs bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 px-2.5 py-1 rounded-md transition flex items-center space-x-1"
              >
                <span>Generatore Ruby & Fonetica</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-stone-400 mb-1">Carattere / Parola (Es: 马虎 o 四 o Правда):</label>
                <input
                  type="text"
                  value={formData.calligraphyChar || ''}
                  onChange={(e) => handleChange('calligraphyChar', e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 font-mono text-sm focus:outline-none focus:border-amber-500"
                  placeholder="Es. 馬虎"
                />
              </div>

              <div>
                <label className="block text-[11px] text-stone-400 mb-1">Trascrizione Fonetica sopra (Tag Ruby rt):</label>
                <input
                  type="text"
                  value={formData.calligraphyRt || ''}
                  onChange={(e) => handleChange('calligraphyRt', e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 font-mono text-sm focus:outline-none focus:border-amber-500"
                  placeholder="Es. mǎ·hū"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-stone-400 mb-1">Font Calligrafico:</label>
                <select
                  value={formData.calligraphyFont || 'zhi-mang-xing'}
                  onChange={(e) => handleChange('calligraphyFont', e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                >
                  {FONT_OPTIONS.filter(f => f.category === 'oriental' || f.category === 'cyrillic').map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-stone-400 mb-1">Colore Inchiostro Calligrafia:</label>
                <div className="flex space-x-2">
                  <input
                    type="color"
                    value={formData.calligraphyColor || '#8c1d1d'}
                    onChange={(e) => handleChange('calligraphyColor', e.target.value)}
                    className="w-8 h-8 rounded border border-stone-700 bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.calligraphyColor || '#8c1d1d'}
                    onChange={(e) => handleChange('calligraphyColor', e.target.value)}
                    className="flex-1 bg-stone-900 border border-stone-700 rounded-lg px-2 text-xs font-mono text-stone-200"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Photo Section (If Photo Block) */}
          {(formData.type === 'article_photo' || formData.imageUrl) && (
            <div className="bg-stone-950/80 p-4 rounded-xl border border-stone-800 space-y-3">
              <div className="flex items-center space-x-2 text-amber-400 text-sm font-semibold">
                <ImageIcon size={16} />
                <span>Immagine d'Epoca & Filtri</span>
              </div>

              <div>
                <label className="block text-[11px] text-stone-400 mb-1">Scegli dalle Foto d'Archivio Stock:</label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {VINTAGE_STOCK_IMAGES.map(img => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => {
                        handleChange('imageUrl', img.url);
                        handleChange('imageCaption', img.caption);
                      }}
                      className={`relative rounded-lg overflow-hidden border transition text-left group ${
                        formData.imageUrl === img.url ? 'border-amber-500 ring-2 ring-amber-500/50' : 'border-stone-700 hover:border-stone-500'
                      }`}
                    >
                      <img src={img.url} alt={img.title} className="w-full h-16 object-cover" />
                      <div className="p-1 bg-stone-900/90 text-[10px] truncate text-stone-300">{img.title}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-stone-400 mb-1">URL Immagine personalizzato:</label>
                <input
                  type="text"
                  value={formData.imageUrl || ''}
                  onChange={(e) => handleChange('imageUrl', e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs focus:outline-none"
                  placeholder="https://..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">Filtro Fotografico d'Epoca:</label>
                  <select
                    value={formData.imageFilter || 'sepia'}
                    onChange={(e) => handleChange('imageFilter', e.target.value as ImageFilter)}
                    className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs"
                  >
                    <option value="sepia">Sepia 100% (Foto Invecchiata)</option>
                    <option value="grayscale-high">Nero & Bianco Alto Contrasto</option>
                    <option value="halftone">Halftone Matrix (Stampa Tipografica)</option>
                    <option value="vintage-warm">Tono Caldo Vintage</option>
                    <option value="none">Nessun Filtro (Originale)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">Dicitura / Didascalia:</label>
                  <input
                    type="text"
                    value={formData.imageCaption || ''}
                    onChange={(e) => handleChange('imageCaption', e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Typography Sizes & Spanning Options */}
          <div className="bg-stone-950 p-3.5 rounded-xl border border-stone-800 space-y-3">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
              <Type size={14} />
              <span>Dimensioni Carattere e Stile Testo</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-stone-300 mb-1">Dimensione Titolo:</label>
                <select
                  value={formData.titleSize || 'lg'}
                  onChange={(e) => handleChange('titleSize', e.target.value as any)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs focus:border-amber-500 focus:outline-none"
                >
                  <option value="sm">Piccolo (S - Trafiletto)</option>
                  <option value="md">Medio (M - Standard)</option>
                  <option value="lg">Grande (L - Articolo)</option>
                  <option value="xl">Molto Grande (XL - Notizia)</option>
                  <option value="2xl">Gigante (2XL - Prima Pagina)</option>
                  <option value="3xl">Enorme (3XL - Titolo Principale)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-stone-300 mb-1">Dimensione Testo Corpo:</label>
                <select
                  value={formData.bodySize || 'md'}
                  onChange={(e) => handleChange('bodySize', e.target.value as any)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs focus:border-amber-500 focus:outline-none font-semibold"
                >
                  <option value="sm">Compatto (S - 13px)</option>
                  <option value="md">Standard Leggibile (M - 16px Consigliato)</option>
                  <option value="lg">Grande Editoriale (L - 18px)</option>
                  <option value="xl">Molto Grande (XL - 20px In Evidenza)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-stone-400 mb-1">Font Titolo:</label>
              <select
                value={formData.titleFont || 'cinzel'}
                onChange={(e) => handleChange('titleFont', e.target.value)}
                className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs"
              >
                {FONT_OPTIONS.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-stone-400 mb-1">Font Testo:</label>
              <select
                value={formData.bodyFont || 'playfair'}
                onChange={(e) => handleChange('bodyFont', e.target.value)}
                className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs"
              >
                {FONT_OPTIONS.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-stone-400 mb-1">Larghezza Colonne (Span):</label>
              <select
                value={formData.colSpan || 1}
                onChange={(e) => handleChange('colSpan', parseInt(e.target.value, 10))}
                className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs"
              >
                <option value={1}>1 Colonna (Stretto)</option>
                <option value={2}>2 Colonne (Medio / Principale)</option>
                <option value={3}>3 Colonne (Ampio)</option>
                <option value={4}>4 Colonne (Intera Pagina)</option>
              </select>
            </div>
          </div>

          {/* Drop Cap Toggle */}
          <div className="flex items-center space-x-3 bg-stone-950 p-3 rounded-lg border border-stone-800">
            <input
              type="checkbox"
              id="hasDropCap"
              checked={formData.hasDropCap || false}
              onChange={(e) => handleChange('hasDropCap', e.target.checked)}
              className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 bg-stone-900 border-stone-700"
            />
            <label htmlFor="hasDropCap" className="text-xs text-stone-200 cursor-pointer font-medium">
              Abilita Capolettera Gigante (Prima lettera decorativa grande nell'articolo)
            </label>
          </div>

        </div>

        {/* Footer actions */}
        <div className="flex space-x-3 pt-4 border-t border-stone-800">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 px-4 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-sm font-medium transition"
          >
            Annulla
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-2 px-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-sm transition flex items-center justify-center space-x-2"
          >
            <Check size={18} />
            <span>Salva Modifiche</span>
          </button>
        </div>

      </div>
    </div>
  );
};
