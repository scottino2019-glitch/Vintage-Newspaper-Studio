import React from 'react';
import { NewspaperProject, ArticleBlock } from '../types';
import { FONT_MAP, FONT_OPTIONS } from '../data/fonts';
import { Edit3, Trash2, ArrowUp, ArrowDown, Plus, Type, Columns, Palette, Sparkles, Check } from 'lucide-react';

interface NewspaperCanvasProps {
  project: NewspaperProject;
  selectedBlockId: string | null;
  onSelectBlock: (id: string) => void;
  onEditBlock: (block: ArticleBlock) => void;
  onUpdateBlock?: (updatedBlock: ArticleBlock) => void;
  onDeleteBlock: (id: string) => void;
  onMoveBlock: (id: string, direction: 'up' | 'down') => void;
  onAddBlock: () => void;
  isReadOnly?: boolean;
}

export const NewspaperCanvas: React.FC<NewspaperCanvasProps> = ({
  project,
  selectedBlockId,
  onSelectBlock,
  onEditBlock,
  onUpdateBlock,
  onDeleteBlock,
  onMoveBlock,
  onAddBlock,
  isReadOnly = false
}) => {
  const { masthead, blocks, texture, gridColumns, maxWidth } = project;

  // Background style & color mapping based on texture
  interface PaperThemeConfig {
    bg: string;
    bgGradient?: string;
    border: string;
    shadow: string;
    textColor: string;
    overlayStyle?: React.CSSProperties;
    vignetteStyle?: React.CSSProperties;
  }

  const paperStyles: Record<string, PaperThemeConfig> = {
    'yellowed-1920': {
      bg: '#f4edd9',
      bgGradient: 'radial-gradient(circle at 50% 30%, #fbf6e8 0%, #ede2c5 60%, #ded0a7 100%)',
      border: '2px solid #bfae83',
      shadow: '10px 10px 0px #ab9c72, 0 20px 30px rgba(0,0,0,0.25)',
      textColor: '#1e1912',
      overlayStyle: {
        backgroundImage: `repeating-linear-gradient(0deg, rgba(120,90,30,0.035) 0px, rgba(120,90,30,0.035) 1px, transparent 1px, transparent 4px),
          radial-gradient(#ab9c72 0.75px, transparent 0.75px)`,
        backgroundSize: '100% 100%, 8px 8px'
      },
      vignetteStyle: {
        background: 'radial-gradient(circle at center, transparent 50%, rgba(140,110,50,0.22) 100%)',
        boxShadow: 'inset 0 0 35px rgba(130,100,40,0.25)'
      }
    },
    'parchment': {
      bg: '#eedfbd',
      bgGradient: 'radial-gradient(ellipse at 25% 25%, #f7eccf 0%, #e5d1a1 50%, #cca26f 100%)',
      border: '3px double #9e854e',
      shadow: '12px 12px 0px #856f3e, 0 25px 35px rgba(0,0,0,0.3)',
      textColor: '#22170d',
      overlayStyle: {
        backgroundImage: `radial-gradient(circle at 15% 85%, rgba(160,110,40,0.2) 0%, transparent 45%),
          radial-gradient(circle at 85% 15%, rgba(130,80,20,0.18) 0%, transparent 45%),
          radial-gradient(circle at 50% 50%, rgba(100,60,10,0.08) 0%, transparent 60%)`
      },
      vignetteStyle: {
        boxShadow: 'inset 0 0 60px rgba(100, 65, 20, 0.4)'
      }
    },
    'dark-aged': {
      bg: '#d8c596',
      bgGradient: 'radial-gradient(circle at 50% 50%, #e5d4a6 0%, #cba766 60%, #9e7f43 100%)',
      border: '3px solid #6e5728',
      shadow: '12px 12px 0px #523f1b, 0 25px 40px rgba(0,0,0,0.4)',
      textColor: '#140e07',
      overlayStyle: {
        backgroundImage: `radial-gradient(circle at 10% 10%, rgba(50,30,5,0.25) 0%, transparent 35%),
          radial-gradient(circle at 90% 90%, rgba(40,20,0,0.3) 0%, transparent 40%),
          repeating-linear-gradient(45deg, rgba(80,50,10,0.03) 0px, rgba(80,50,10,0.03) 2px, transparent 2px, transparent 8px)`
      },
      vignetteStyle: {
        boxShadow: 'inset 0 0 80px rgba(45, 28, 8, 0.55)'
      }
    },
    'bicolor-crimson': {
      bg: '#fbf7ee',
      bgGradient: 'linear-gradient(180deg, #fcf9f2 0%, #f4eee0 100%)',
      border: '3px double #8c1d1d',
      shadow: '10px 10px 0px #8c1d1d, 0 18px 35px rgba(140,29,29,0.2)',
      textColor: '#1a1212',
      overlayStyle: {
        backgroundImage: 'radial-gradient(#c8bca6 1px, transparent 1px)',
        backgroundSize: '10px 10px'
      },
      vignetteStyle: {
        boxShadow: 'inset 0 0 30px rgba(140, 29, 29, 0.12)'
      }
    },
    'pink-financial': {
      bg: '#f4d0c1',
      bgGradient: 'radial-gradient(circle at 50% 30%, #f9e2d7 0%, #f0c5b3 65%, #dd9e8a 100%)',
      border: '2px solid #c98e7b',
      shadow: '10px 10px 0px #b57a67, 0 15px 30px rgba(0,0,0,0.2)',
      textColor: '#0f1a26',
      overlayStyle: {
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(120,40,20,0.03) 0px, rgba(120,40,20,0.03) 1px, transparent 1px, transparent 3px)'
      },
      vignetteStyle: {
        boxShadow: 'inset 0 0 45px rgba(180, 80, 60, 0.22)'
      }
    },
    'kraft-cardboard': {
      bg: '#d4b68a',
      bgGradient: 'radial-gradient(circle at 50% 50%, #dfc49a 0%, #ca9e6a 65%, #ad824f 100%)',
      border: '2px dashed #7a5a2e',
      shadow: '10px 10px 0px #634720, 0 18px 30px rgba(0,0,0,0.28)',
      textColor: '#181108',
      overlayStyle: {
        backgroundImage: `repeating-radial-gradient(circle at 50% 50%, rgba(60,40,10,0.05) 0px, rgba(60,40,10,0.05) 2px, transparent 2px, transparent 6px),
          linear-gradient(90deg, rgba(80,50,10,0.04) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 4px 100%'
      },
      vignetteStyle: {
        boxShadow: 'inset 0 0 50px rgba(80, 50, 15, 0.35)'
      }
    },
    'modern-light': {
      bg: '#f5f4f0',
      bgGradient: 'linear-gradient(180deg, #faf9f6 0%, #edeae2 100%)',
      border: '1px solid #d8d2c6',
      shadow: '6px 6px 0px #cac2b2, 0 10px 25px rgba(0,0,0,0.08)',
      textColor: '#1f1f1f',
      overlayStyle: {
        backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)',
        backgroundSize: '6px 100%'
      }
    },
    'white-clean': {
      bg: '#ffffff',
      bgGradient: '#ffffff',
      border: '1px solid #e2e8f0',
      shadow: '0 20px 40px -15px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.05)',
      textColor: '#000000'
    }
  };

  const paperTheme = paperStyles[texture] || paperStyles['yellowed-1920'];

  // Grid style computation
  const gridCssMap: Record<string, string> = {
    '3-col-asym': 'grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-x-6 gap-y-6',
    '2-col': 'grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6',
    '3-col-equal': 'grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6',
    '4-col-equal': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6',
    'magazine-hero': 'grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6'
  };

  const gridClass = gridCssMap[gridColumns] || 'grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-x-6 gap-y-6';
  const titleFontFamily = FONT_MAP[masthead.titleFont] || "'Cinzel', serif";

  // Helper for title size class
  const getTitleSizeClass = (block: ArticleBlock, index: number) => {
    if (block.titleSize) {
      switch (block.titleSize) {
        case 'sm': return 'text-base md:text-lg';
        case 'md': return 'text-lg md:text-xl';
        case 'lg': return 'text-xl md:text-2xl';
        case 'xl': return 'text-2xl md:text-3xl';
        case '2xl': return 'text-3xl md:text-4xl';
        case '3xl': return 'text-4xl md:text-6xl';
      }
    }

    if (gridColumns === 'magazine-hero' && index === 0) {
      return 'text-3xl md:text-5xl';
    }
    if (block.type === 'article_principal') {
      return 'text-2xl md:text-4xl';
    }
    if (block.type === 'article_boxed') {
      return 'text-xl md:text-2xl';
    }
    if (block.type === 'article_advert') {
      return 'text-xl md:text-2xl font-black tracking-wider';
    }
    return 'text-xl md:text-2xl';
  };

  // Helper for body text size class
  const getBodySizeClass = (block: ArticleBlock) => {
    if (block.bodySize) {
      switch (block.bodySize) {
        case 'sm': return 'text-xs md:text-sm leading-snug';
        case 'md': return 'text-base md:text-[1.05rem] leading-relaxed';
        case 'lg': return 'text-lg md:text-xl leading-relaxed';
        case 'xl': return 'text-xl md:text-2xl leading-relaxed font-medium';
      }
    }

    if (block.type === 'article_principal') {
      return 'text-base md:text-[1.12rem] leading-relaxed';
    }
    if (block.type === 'article_classifieds') {
      return 'text-xs md:text-sm leading-snug';
    }
    return 'text-base md:text-[1.05rem] leading-relaxed';
  };

  const renderArticleBlock = (block: ArticleBlock, index: number, isMasonry: boolean) => {
    const isSelected = selectedBlockId === block.id;
    const blockTitleFont = FONT_MAP[block.titleFont || 'cinzel'] || "'Cinzel', serif";
    const blockBodyFont = FONT_MAP[block.bodyFont || 'playfair'] || "'Playfair Display', serif";

    // Determine column span class based on layout mode to avoid broken grid holes
    let colSpanClass = '';
    if (!isMasonry) {
      if (gridColumns === 'magazine-hero') {
        if (index === 0) {
          colSpanClass = 'md:col-span-3 border-b-2 border-stone-900/80 pb-6 mb-4';
        } else {
          colSpanClass = 'md:col-span-1 md:border-r md:border-stone-900/30 md:pr-4';
        }
      } else if (gridColumns === '2-col') {
        if (index === 0 && block.type === 'article_principal') {
          colSpanClass = 'md:col-span-2 border-b-2 border-stone-900/80 pb-6 mb-4';
        } else {
          colSpanClass = 'md:col-span-1 md:border-r md:border-stone-900/30 md:pr-4';
        }
      } else if (gridColumns === '3-col-equal') {
        if (index === 0 && block.colSpan && block.colSpan >= 3) {
          colSpanClass = 'md:col-span-3 border-b-2 border-stone-900/80 pb-6 mb-4';
        } else {
          colSpanClass = 'md:col-span-1 md:border-r md:border-stone-900/30 md:pr-4';
        }
      } else if (gridColumns === '4-col-equal') {
        if (index === 0 && block.colSpan && block.colSpan >= 4) {
          colSpanClass = 'sm:col-span-2 lg:col-span-4 border-b-2 border-stone-900/80 pb-6 mb-4';
        } else {
          colSpanClass = 'sm:col-span-1 border-r border-stone-900/30 pr-3';
        }
      } else if (gridColumns === '3-col-asym') {
        if (index === 0 || (block.colSpan && block.colSpan >= 2)) {
          colSpanClass = 'md:col-span-2 md:border-r md:border-stone-900/40 md:pr-6';
        } else {
          colSpanClass = 'md:col-span-1 md:border-r md:border-stone-900/30 md:pr-4';
        }
      }
    }

    // Custom background & border styling per block type for maximum visual contrast & readability
    const getBlockContainerStyle = () => {
      switch (block.type) {
        case 'article_boxed':
          return 'bg-[#e5dbc0] border-2 border-stone-900 p-5 shadow-sm my-3 rounded-none';
        case 'article_advert':
          return 'border-2 border-dashed border-amber-900/80 bg-[#f7f2e4] p-5 text-center shadow-xs my-3 rounded-none';
        case 'article_calligraphy':
          return 'bg-amber-950/5 border-l-4 border-red-900 p-4 my-3 pb-5';
        case 'article_photo':
          return 'bg-stone-900/5 p-4 border border-stone-900/40 my-3 pb-5';
        case 'article_classifieds':
          return 'bg-[#efe6cb] border border-stone-900/40 p-4 my-3 text-xs';
        case 'article_principal':
          return 'pb-6 mb-4 border-b border-stone-900/60';
        default:
          return 'pb-5 mb-3 border-b border-stone-900/40';
      }
    };

    return (
      <article
        key={block.id}
        onClick={() => !isReadOnly && onSelectBlock(block.id)}
        className={`pezzo relative transition-all duration-200 ${
          isMasonry ? 'break-inside-avoid inline-block w-full mb-6' : ''
        } ${colSpanClass} ${getBlockContainerStyle()} ${
          !isReadOnly && isSelected
            ? 'ring-2 ring-amber-600 ring-offset-4 ring-offset-[#f4edd9] rounded-xs'
            : !isReadOnly
            ? 'hover:bg-amber-900/5 cursor-pointer rounded-xs'
            : ''
        }`}
      >
        {/* Instant Font & Layout Inspector Bar when Selected */}
        {!isReadOnly && isSelected && (
          <div
            className="no-print absolute -top-14 left-0 right-0 z-30 bg-stone-950 text-stone-100 rounded-xl p-2 shadow-2xl border border-amber-500/80 flex flex-wrap items-center justify-between gap-2 text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Font Titolo Quick Dropdown & Size Pickers */}
            <div className="flex items-center space-x-1 bg-stone-900 border border-stone-800 rounded-lg px-2 py-1">
              <Type size={13} className="text-amber-400 shrink-0" />
              <span className="text-[10px] text-stone-400 font-medium">Titolo:</span>
              <select
                value={block.titleFont || 'cinzel'}
                onChange={(e) => onUpdateBlock?.({ ...block, titleFont: e.target.value })}
                className="bg-stone-950 text-amber-200 text-xs rounded border border-stone-700 px-1 py-0.5 focus:outline-none focus:border-amber-500 font-semibold max-w-[95px] truncate"
              >
                {FONT_OPTIONS.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
              <div className="flex items-center space-x-0.5 border-l border-stone-800 pl-1.5 ml-0.5">
                {(['sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const).map(sz => (
                  <button
                    key={sz}
                    onClick={() => onUpdateBlock?.({ ...block, titleSize: sz })}
                    className={`px-1 py-0.5 text-[9px] font-mono font-bold uppercase rounded ${
                      (block.titleSize || 'lg') === sz
                        ? 'bg-amber-500 text-stone-950'
                        : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
                    }`}
                    title={`Dimensione Titolo: ${sz}`}
                  >
                    {sz === '2xl' ? '2X' : sz === '3xl' ? '3X' : sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Corpo Quick Dropdown & Size Pickers */}
            <div className="flex items-center space-x-1 bg-stone-900 border border-stone-800 rounded-lg px-2 py-1">
              <span className="text-[10px] text-stone-400 font-medium">Testo:</span>
              <select
                value={block.bodyFont || 'playfair'}
                onChange={(e) => onUpdateBlock?.({ ...block, bodyFont: e.target.value })}
                className="bg-stone-950 text-stone-200 text-xs rounded border border-stone-700 px-1 py-0.5 focus:outline-none focus:border-amber-500 font-semibold max-w-[95px] truncate"
              >
                {FONT_OPTIONS.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
              <div className="flex items-center space-x-0.5 border-l border-stone-800 pl-1.5 ml-0.5">
                {(['sm', 'md', 'lg', 'xl'] as const).map(sz => (
                  <button
                    key={sz}
                    onClick={() => onUpdateBlock?.({ ...block, bodySize: sz })}
                    className={`px-1 py-0.5 text-[9px] font-mono font-bold uppercase rounded ${
                      (block.bodySize || 'md') === sz
                        ? 'bg-amber-500 text-stone-950'
                        : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
                    }`}
                    title={`Dimensione Testo Corpo: ${sz}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Column Span Selector */}
            <div className="flex items-center space-x-1 bg-stone-900 border border-stone-800 rounded-lg px-1.5 py-1">
              <Columns size={13} className="text-amber-400 shrink-0" />
              <span className="text-[10px] text-stone-400 font-medium">Col:</span>
              {([1, 2, 3, 4] as const).map(span => (
                <button
                  key={span}
                  onClick={() => onUpdateBlock?.({ ...block, colSpan: span })}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                    (block.colSpan || 1) === span
                      ? 'bg-amber-600 text-stone-950'
                      : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
                  }`}
                >
                  {span}x
                </button>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-1">
              <button
                onClick={() => onEditBlock(block)}
                className="px-2 py-1 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded text-xs transition flex items-center space-x-1"
                title="Modifica Testo Completo"
              >
                <Edit3 size={13} />
                <span>Modifica</span>
              </button>

              <button
                onClick={() => onMoveBlock(block.id, 'up')}
                disabled={index === 0}
                className="p-1 text-stone-400 hover:text-stone-200 disabled:opacity-30"
                title="Sposta Su"
              >
                <ArrowUp size={14} />
              </button>

              <button
                onClick={() => onMoveBlock(block.id, 'down')}
                disabled={index === blocks.length - 1}
                className="p-1 text-stone-400 hover:text-stone-200 disabled:opacity-30"
                title="Sposta Giù"
              >
                <ArrowDown size={14} />
              </button>

              <button
                onClick={() => onDeleteBlock(block.id)}
                className="p-1 text-red-400 hover:text-red-300 rounded"
                title="Elimina"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        )}

        {/* KICKER / OCCHIELLO */}
        {(block.kicker || block.type === 'article_principal' || block.type === 'article_boxed' || block.type === 'article_advert') && (
          <div className={`text-[0.68rem] font-bold tracking-widest uppercase mb-1.5 ${
            block.type === 'article_boxed' ? 'text-red-900 border-b border-stone-900/30 pb-1 mb-2 text-center' :
            block.type === 'article_advert' ? 'text-amber-950 border-y border-stone-900/30 py-0.5 mb-2 text-center' :
            'text-stone-700 border-b border-stone-900/30 pb-0.5 inline-block'
          }`}>
            {block.kicker || (
              block.type === 'article_principal' ? '✦ PRIMA PAGINA' :
              block.type === 'article_boxed' ? '【 NOTIZIA STRAORDINARIA IN EVIDENZA 】' :
              block.type === 'article_advert' ? '★ ANNUNCIO COMMERCIALE D\'EPOCA ★' :
              block.type === 'article_calligraphy' ? '❖ SPECIALE CULTURA' : 'CRONACA'
            )}
          </div>
        )}

        {/* ARTICLE TITLE */}
        <h2
          className={`titolo-pezzo font-bold uppercase leading-tight tracking-tight mb-2 ${getTitleSizeClass(block, index)} ${
            block.type === 'article_boxed' ? 'text-[#8c1d1d] text-center' :
            block.type === 'article_advert' ? 'text-stone-950 text-center' : 'text-stone-900'
          }`}
          style={{
            fontFamily: blockTitleFont,
            color: block.titleColor || (block.type === 'article_boxed' ? '#8c1d1d' : '#111111')
          }}
        >
          {block.title}
        </h2>

        {/* SUBTITLE / SOMMARIO */}
        {block.subtitle && (
          <h3
            className={`italic text-stone-800 mb-3 font-serif ${
              block.type === 'article_principal' ? 'text-base md:text-lg border-b border-stone-900/40 pb-3' :
              block.type === 'article_advert' ? 'text-xs text-center' : 'text-sm'
            }`}
            style={{ fontFamily: blockBodyFont }}
          >
            {block.subtitle}
          </h3>
        )}

        {/* ADVERT BADGE */}
        {block.type === 'article_advert' && block.adBadge && (
          <div className="text-center font-bold text-xs tracking-widest text-amber-950 border-y border-stone-800 py-1 mb-3 bg-amber-900/10">
            {block.adBadge}
          </div>
        )}

        {/* CALLIGRAPHY ORIENTAL / CYRILLIC FLOAT CHARACTER */}
        {block.calligraphyChar && (
          <div
            className="cina-carattere select-none my-2"
            style={{
              fontFamily: FONT_MAP[block.calligraphyFont || 'zhi-mang-xing'] || "'Zhi Mang Xing', cursive",
              fontSize: block.type === 'article_boxed' ? '2.4rem' : '3.2rem',
              lineHeight: '0.8',
              color: block.calligraphyColor || '#8c1d1d',
              float: block.type === 'article_boxed' ? 'none' : 'left',
              display: block.type === 'article_boxed' ? 'block' : 'inline-block',
              margin: block.type === 'article_boxed' ? '10px auto' : '0 16px 8px 0',
              textAlign: block.type === 'article_boxed' ? 'center' : 'left'
            }}
          >
            <ruby>
              {block.calligraphyChar}
              {block.calligraphyRt && (
                <rt
                  className="font-serif text-[0.65rem] font-bold text-stone-800 uppercase tracking-widest block mt-1"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  {block.calligraphyRt}
                </rt>
              )}
            </ruby>
          </div>
        )}

        {/* PHOTO ITEM */}
        {block.imageUrl && (
          <div className={`my-3 border-2 border-stone-900 p-1 bg-white shadow-xs ${
            block.type === 'article_photo' ? 'max-w-xl mx-auto' : ''
          }`}>
            <img
              src={block.imageUrl}
              alt={block.title}
              className="w-full h-auto object-cover max-h-80"
              style={{
                filter:
                  block.imageFilter === 'sepia'
                    ? 'sepia(100%) contrast(110%)'
                    : block.imageFilter === 'grayscale-high'
                    ? 'grayscale(100%) contrast(150%) text-shadow'
                    : block.imageFilter === 'vintage-warm'
                    ? 'sepia(40%) contrast(105%) brightness(95%)'
                    : 'none'
              }}
            />
            {block.imageCaption && (
              <figcaption className="text-[0.75rem] italic text-center mt-1.5 text-stone-800 font-serif border-t border-stone-200 pt-1">
                {block.imageCaption}
              </figcaption>
            )}
          </div>
        )}

        {/* PULL QUOTE (Citazione in Evidenza) */}
        {block.pullQuote && (
          <blockquote className="my-4 py-2 px-4 border-y border-stone-900/80 text-center font-serif italic text-base md:text-lg text-stone-900 bg-amber-900/5">
            «{block.pullQuote}»
          </blockquote>
        )}

        {/* ARTICLE BODY CONTENT */}
        <div
          className={`testo-pezzo text-justify font-serif ${getBodySizeClass(block)} ${
            block.type === 'article_principal' && (block.colSpan || 1) >= 2
              ? 'md:columns-2 gap-6'
              : ''
          } ${
            block.hasDropCap ? 'first-letter:text-5xl first-letter:font-extrabold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none first-letter:font-serif first-letter:text-stone-950' : ''
          }`}
          style={{ fontFamily: blockBodyFont }}
        >
          {block.content.split('\n\n').map((paragraph, pIdx) => (
            <p key={pIdx} className="mb-3">
              {paragraph}
            </p>
          ))}
        </div>

        {/* ADVERT CALL TO ACTION */}
        {block.type === 'article_advert' && (
          <div className="mt-4 text-center">
            <span className="inline-block px-4 py-1.5 border border-stone-900 bg-amber-900/10 hover:bg-amber-900/20 text-stone-900 font-bold text-xs uppercase tracking-widest shadow-xs cursor-pointer">
              {block.adCallToAction || 'RICHIEDI INFORMAZIONI ALLA REDAZIONE'}
            </span>
          </div>
        )}
      </article>
    );
  };

  const currentMaxWidth = maxWidth
    ? (maxWidth.endsWith('px') || maxWidth.endsWith('%') || maxWidth.endsWith('rem') ? maxWidth : `${maxWidth}px`)
    : '1100px';

  return (
    <div className="w-full overflow-x-auto p-2 sm:p-6 flex flex-col items-center justify-start selection:bg-amber-900/30">
      {/* QUICK LAYOUT TOGGLER TOOLBAR (Placed OUTSIDE the paper canvas) */}
      {!isReadOnly && (
        <div
          className="no-print mb-6 p-2.5 bg-stone-950 text-stone-200 rounded-xl border border-stone-800 shadow-md flex flex-col gap-2.5 text-xs w-full transition-all duration-300"
          style={{ width: currentMaxWidth === '100%' ? '100%' : currentMaxWidth, maxWidth: '100%' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Columns size={15} className="text-amber-400" />
              <span className="font-bold font-serif text-amber-200">Stile Layout Gazzetta:</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: '3-col-asym', label: '📜 Gazzetta Asimmetrica (2+1)' },
                { id: 'magazine-hero', label: '🏛️ Rivista Hero (Principale in Alto)' },
                { id: '2-col', label: '📰 Tabloid 2 Colonne' },
                { id: '4-col-equal', label: '🗞️ Broadsheet 4 Colonne' },
                { id: 'masonry-flow', label: '✨ Flusso Fluido (Masonry No-Gaps)' },
                { id: '3-col-equal', label: '📐 3 Colonne Bilanciate' }
              ].map(mode => (
                <button
                  key={mode.id}
                  onClick={() => {
                    const event = new CustomEvent('change-grid-columns', { detail: mode.id });
                    window.dispatchEvent(event);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-medium transition text-[11px] ${
                    gridColumns === mode.id
                      ? 'bg-amber-600 text-stone-950 font-bold shadow-xs'
                      : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Paper Width Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-800/80 pt-2 w-full">
            <div className="flex items-center space-x-1.5 text-stone-400">
              <span className="font-bold text-[11px] text-amber-200">Dimensione Foglio:</span>
              <span className="font-mono text-amber-400 text-[11px] font-bold">({currentMaxWidth})</span>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: '500px', label: '📱 500px' },
                { id: '650px', label: '📱 650px' },
                { id: '800px', label: '💻 800px' },
                { id: '950px', label: '💻 950px' },
                { id: '1100px', label: '📰 1100px' },
                { id: '1250px', label: '🗞️ 1250px' },
                { id: '1400px', label: '🏛️ 1400px' },
                { id: '100%', label: '🖥️ 100%' }
              ].map(w => (
                <button
                  key={w.id}
                  onClick={() => {
                    const event = new CustomEvent('change-paper-max-width', { detail: w.id });
                    window.dispatchEvent(event);
                  }}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold transition border ${
                    currentMaxWidth === w.id
                      ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-xs'
                      : 'bg-stone-900 text-stone-300 border-stone-800 hover:text-stone-100 hover:bg-stone-800'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* THE ACTUAL NEWSPAPER SHEET CANVAS */}
      <div
        id="newspaper-paper-canvas"
        className="giornale-realistico transition-all duration-300 relative overflow-hidden"
        style={{
          width: currentMaxWidth === '100%' ? '100%' : currentMaxWidth,
          maxWidth: '100%',
          background: paperTheme.bgGradient || paperTheme.bg,
          color: paperTheme.textColor,
          border: paperTheme.border,
          boxShadow: paperTheme.shadow,
          padding: '28px',
          margin: '0 auto'
        }}
      >
        {/* Background Texture & Grain Overlay */}
        {paperTheme.overlayStyle && (
          <div 
            className="pointer-events-none absolute inset-0 z-0 opacity-80" 
            style={paperTheme.overlayStyle}
          />
        )}

        {/* Inner Vignette / Aging Overlay */}
        {paperTheme.vignetteStyle && (
          <div 
            className="pointer-events-none absolute inset-0 z-0" 
            style={paperTheme.vignetteStyle}
          />
        )}

        {/* MAIN CONTENT WRAPPER */}
        <div className="relative z-10">
          {/* MASTHEAD / HEADER */}
        <header className="testata-giornale text-center border-b-[8px] border-double border-stone-900 border-t-[3px] py-5 mb-8 relative group">
          <h1
            className="font-bold uppercase tracking-tight leading-none"
            style={{
              fontFamily: titleFontFamily,
              fontSize: masthead.titleFontSize || '3.8rem',
              color: masthead.titleColor || '#111111',
              letterSpacing: masthead.letterSpacing || '-1px'
            }}
          >
            {masthead.title}
          </h1>

          {masthead.subtitle && (
            <div
              className="font-serif italic text-xs tracking-widest mt-2 uppercase text-stone-800 font-semibold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {masthead.subtitle}
            </div>
          )}

          <div
            className="testata-meta text-[0.75rem] font-bold tracking-wider mt-2 flex flex-wrap items-center justify-center gap-x-4 border-t border-stone-800/40 pt-2"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            <span>{masthead.metaText}</span>
          </div>
        </header>

        {/* ARTICLES GRID / MASONRY */}
        {gridColumns === 'masonry-flow' ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 relative">
            {blocks.map((block, index) => renderArticleBlock(block, index, true))}
          </div>
        ) : (
          <div className={`griglia-giornale grid ${gridClass} gap-6 relative`}>
            {blocks.map((block, index) => renderArticleBlock(block, index, false))}
          </div>
        )}

        {/* Bottom Add Block Prompt in Edit mode */}
        {!isReadOnly && (
          <div className="no-print mt-8 pt-6 border-t border-dashed border-stone-800 text-center">
            <button
              onClick={onAddBlock}
              className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-200 text-xs font-bold rounded-lg border border-amber-500/40 shadow-sm transition inline-flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Aggiungi Nuovo Trafiletto / Articolo alla Gazzetta</span>
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
