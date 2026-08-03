import React, { useState } from 'react';
import { NewspaperProject } from '../types';
import { FONT_MAP } from '../data/fonts';
import { X, Copy, Check, Code, Download } from 'lucide-react';

interface HtmlExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: NewspaperProject;
}

export const HtmlExportModal: React.FC<HtmlExportModalProps> = ({ isOpen, onClose, project }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Background colors corresponding to texture key
  const bgColors: Record<string, string> = {
    'yellowed-1920': '#f4edd9',
    'parchment': '#efe7d0',
    'dark-aged': '#e5d9b6',
    'bicolor-crimson': '#f9f6ed',
    'modern-light': '#faf8f5',
    'white-clean': '#ffffff'
  };

  const paperBg = bgColors[project.texture] || '#f4edd9';

  // Build grid columns CSS rule
  const gridCss = project.gridColumns === '3-col-asym'
    ? '2fr 1fr 1fr'
    : project.gridColumns === '2-col'
    ? '1fr 1fr'
    : project.gridColumns === '4-col-equal'
    ? '1fr 1fr 1fr 1fr'
    : '1fr 1fr 1fr';

  // Generate full stand-alone HTML snippet matching the format user requested
  const generatedHtml = `<!-- VINTAGE NEWSPAPER LAYOUT - GENERATED WITH VINTAGE NEWSPAPER STUDIO -->
<style>
  @import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Bad+Script&family=Caveat:wght@400;700&family=Cinzel:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&family=Liu+Jian+Mao+Cao&family=Long+Cang&family=Ma+Shan+Zheng&family=Marck+Script&family=Noto+Serif+SC:wght@400;700&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Rye&family=Special+Elite&family=UnifrakturMaguntia&family=Yuji+Syuku&family=Zhi+Mang+Xing&display=swap');

  /* Il foglio di giornale */
  .giornale-realistico {
    max-width: ${project.maxWidth};
    margin: 30px auto;
    padding: 25px;
    background-color: ${paperBg};
    color: #111111;
    border: 1px solid #d3c7a3;
    box-shadow: 5px 5px 0px #d3c7a3;
  }

  /* La testata */
  .testata-giornale {
    text-align: center;
    border-bottom: 8px double ${project.masthead.titleColor || '#111111'};
    border-top: 3px solid ${project.masthead.titleColor || '#111111'};
    padding: 20px 0;
    margin-bottom: 35px;
  }
  .testata-giornale h1 {
    font-family: ${FONT_MAP[project.masthead.titleFont] || "'Cinzel', serif"};
    font-weight: 900;
    font-size: ${project.masthead.titleFontSize || '3.8rem'};
    color: ${project.masthead.titleColor || '#111111'};
    margin: 0;
    letter-spacing: ${project.masthead.letterSpacing || '-1px'};
    line-height: 1;
  }
  .testata-meta {
    font-family: 'Cinzel', serif;
    font-size: 0.75rem;
    word-spacing: 5px;
    margin-top: 10px;
    font-weight: bold;
    text-transform: uppercase;
  }

  /* GRIGLIA GIORNALE */
  .griglia-giornale {
    display: grid;
    grid-template-columns: ${gridCss};
    gap: 25px;
  }

  @media (max-width: 900px) {
    .griglia-giornale { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 600px) {
    .griglia-giornale { grid-template-columns: 1fr; }
  }

  /* STILE TRAFILETTI */
  .pezzo {
    padding-bottom: 20px;
    border-bottom: 1px solid #111111;
  }

  .pezzo.principale {
    grid-column: span 2;
    border-right: 1px solid #111111;
    padding-right: 25px;
  }

  .pezzo.boxato {
    background-color: #ebe2c7;
    border: 3px double #111111;
    padding: 15px;
  }

  .titolo-pezzo {
    font-family: 'Cinzel', serif;
    font-weight: 900;
    font-size: 1.5rem;
    line-height: 1.1;
    margin: 0 0 12px 0;
    letter-spacing: -0.5px;
    text-transform: uppercase;
  }
  .principale .titolo-pezzo {
    font-size: 2.2rem;
  }

  /* Carattere orientali/cirillico */
  .cina-carattere {
    font-family: 'Zhi Mang Xing', cursive;
    font-size: 2.8rem;
    float: left;
    margin: 0 15px 5px 0;
    line-height: 0.8;
    color: #8c1d1d;
  }

  ruby rt {
    font-family: 'Cinzel', serif;
    font-size: 0.6rem;
    font-weight: bold;
    color: #444444;
    text-transform: uppercase;
  }

  .testo-pezzo {
    font-family: 'Playfair Display', serif;
    font-size: 0.92rem;
    line-height: 1.5;
    text-align: justify;
    margin: 0;
  }
  
  .principale .testo-pezzo::first-letter {
    font-family: 'Cinzel', serif;
    font-size: 3rem;
    float: left;
    line-height: 0.8;
    margin-right: 8px;
    font-weight: 900;
  }
</style>

<!-- STRUTTURA DEL GIORNALE -->
<div class="giornale-realistico">
  <div class="testata-giornale">
    <h1>${project.masthead.title}</h1>
    <div class="testata-meta">${project.masthead.metaText}</div>
  </div>

  <div class="griglia-giornale">
${project.blocks.map(b => {
  const colSpanClass = b.colSpan && b.colSpan > 1 ? ` grid-column: span ${b.colSpan};` : '';
  const titleFontFamily = FONT_MAP[b.titleFont || 'cinzel'] || "'Cinzel', serif";
  const bodyFontFamily = FONT_MAP[b.bodyFont || 'playfair'] || "'Playfair Display', serif";

  if (b.type === 'article_calligraphy') {
    const calligFontFamily = FONT_MAP[b.calligraphyFont || 'zhi-mang-xing'] || "'Zhi Mang Xing', cursive";
    return `    <!-- ARTICOLO CON CARATTERE CALLIGRAFICO -->
    <article class="pezzo"${colSpanClass ? ` style="${colSpanClass}"` : ''}>
      <h2 class="titolo-pezzo" style="font-family: ${titleFontFamily};">${b.title}</h2>
      
      <div class="cina-carattere" style="font-family: ${calligFontFamily}; color: ${b.calligraphyColor || '#8c1d1d'};">
        <ruby>${b.calligraphyChar || ''}<rt>${b.calligraphyRt || ''}</rt></ruby>
      </div>
      
      <p class="testo-pezzo" style="font-family: ${bodyFontFamily};">
        ${b.content.replace(/\n\n/g, '<br/><br/>')}
      </p>
    </article>`;
  }

  if (b.type === 'article_boxed') {
    return `    <!-- BOX NOTIZIA / TABÙ -->
    <article class="pezzo boxato"${colSpanClass ? ` style="${colSpanClass}"` : ''}>
      <h2 class="titolo-pezzo" style="font-size: 1.2rem; color: ${b.titleColor || '#8c1d1d'}; font-family: ${titleFontFamily};">${b.title}</h2>
      ${b.calligraphyChar ? `
      <div class="cina-carattere" style="font-size: 2.2rem; float: none; display: block; margin: 5px 0;">
        <ruby>${b.calligraphyChar}<rt>${b.calligraphyRt || ''}</rt></ruby>
      </div>` : ''}
      <p class="testo-pezzo" style="font-size: 0.88rem; line-height: 1.4; font-family: ${bodyFontFamily};">
        ${b.content.replace(/\n\n/g, '<br/><br/>')}
      </p>
    </article>`;
  }

  if (b.type === 'article_photo') {
    return `    <!-- FOTO D'EPOCA CON DICITURA -->
    <article class="pezzo"${colSpanClass ? ` style="${colSpanClass}"` : ''}>
      <h2 class="titolo-pezzo" style="font-family: ${titleFontFamily};">${b.title}</h2>
      ${b.imageUrl ? `
      <div style="margin-bottom: 8px; border: 1px solid #111; padding: 4px; background: #fff;">
        <img src="${b.imageUrl}" alt="${b.title}" style="width: 100%; height: auto; display: block; filter: ${b.imageFilter === 'sepia' ? 'sepia(100%) contrast(110%)' : b.imageFilter === 'grayscale-high' ? 'grayscale(100%) contrast(150%)' : 'none'};" />
        ${b.imageCaption ? `<div style="font-size: 0.75rem; font-style: italic; margin-top: 4px; text-align: center;">${b.imageCaption}</div>` : ''}
      </div>` : ''}
      <p class="testo-pezzo" style="font-family: ${bodyFontFamily};">
        ${b.content}
      </p>
    </article>`;
  }

  // Standard or Principal
  const isPrincipal = b.type === 'article_principal';
  const pezzoClass = isPrincipal ? 'pezzo principale' : 'pezzo';
  return `    <!-- ARTICOLO ${isPrincipal ? 'PRINCIPALE' : 'STANDARD'} -->
    <article class="${pezzoClass}"${colSpanClass ? ` style="${colSpanClass}"` : ''}>
      <h2 class="titolo-pezzo" style="font-family: ${titleFontFamily};">${b.title}</h2>
      ${b.subtitle ? `<h3 style="font-family: ${bodyFontFamily}; font-style: italic; font-size: 1rem; margin-bottom: 10px;">${b.subtitle}</h3>` : ''}
      <p class="testo-pezzo" style="font-family: ${bodyFontFamily};">
        ${b.content.replace(/\n\n/g, '<br/><br/>')}
      </p>
    </article>`;
}).join('\n\n')}

  </div>
</div>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadHtmlFile = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-stone-900 border border-stone-700 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col p-6 text-stone-100 relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-500 rounded-lg">
              <Code size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">Codice HTML / CSS Generato</h2>
              <p className="text-xs text-stone-400">Pronto da incollare sul tuo sito web, blog o documento.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-200 p-1 rounded-lg hover:bg-stone-800 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Code Output Area */}
        <div className="flex-1 my-4 overflow-hidden relative">
          <textarea
            readOnly
            value={generatedHtml}
            className="w-full h-full bg-stone-950 border border-stone-800 rounded-lg p-4 font-mono text-xs text-amber-200/90 focus:outline-none resize-none overflow-y-auto selection:bg-amber-900"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-stone-800">
          <div className="text-xs text-stone-400">
            Codice standalone con font Google e stili d'epoca.
          </div>
          <div className="flex space-x-3">
            <button
              onClick={downloadHtmlFile}
              className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-sm font-medium transition flex items-center space-x-2 border border-stone-700"
            >
              <Download size={16} />
              <span>Scarica File .html</span>
            </button>
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-sm transition flex items-center space-x-2"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Copiato!' : 'Copia Codice HTML'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
