import { FontOption } from '../types';

export const FONT_OPTIONS: FontOption[] = [
  // --- SERIF & VINTAGE HEADERS ---
  {
    id: 'cinzel',
    name: 'Cinzel (Romano Classico)',
    family: "'Cinzel', serif",
    category: 'serif',
    sampleText: 'THE SHANGHAI CHRONICLE'
  },
  {
    id: 'playfair',
    name: 'Playfair Display (Quotidiano)',
    family: "'Playfair Display', serif",
    category: 'serif',
    sampleText: 'Gazzetta della Sera 1912'
  },
  {
    id: 'cormorant',
    name: 'Cormorant Garamond (Elegante)',
    family: "'Cormorant Garamond', serif",
    category: 'serif',
    sampleText: 'L\'Impero ed il Destino'
  },
  {
    id: 'abril',
    name: 'Abril Fatface (Titolo Titano)',
    family: "'Abril Fatface', serif",
    category: 'serif',
    sampleText: 'ULTIMA ORA GAZETTE'
  },
  {
    id: 'rye',
    name: 'Rye (Vintage Western / Inciso)',
    family: "'Rye', serif",
    category: 'serif',
    sampleText: 'STAMPA DEPOSITATA'
  },
  {
    id: 'pirata-one',
    name: 'Pirata One (Gazzetta Incisa)',
    family: "'Pirata One', cursive",
    category: 'serif',
    sampleText: 'GAZZETTA DI BORDO'
  },
  {
    id: 'bodoni-moda',
    name: 'Bodoni Moda (Alta Moda 1920)',
    family: "'Bodoni Moda', serif",
    category: 'serif',
    sampleText: 'IL MESSAGGERO D\'EPOCA'
  },
  {
    id: 'old-standard-tt',
    name: 'Old Standard TT (Enciclopedia d\'Epoca)',
    family: "'Old Standard TT', serif",
    category: 'serif',
    sampleText: 'L\'Illustrazione Italiana'
  },

  // --- BLACKLETTER / GOTHIC ---
  {
    id: 'unifraktur',
    name: 'UnifrakturMaguntia (Gotico Antico)',
    family: "'UnifrakturMaguntia', cursive",
    category: 'blackletter',
    sampleText: 'Die Frankfurter Zeitung'
  },

  // --- TYPEWRITER ---
  {
    id: 'special-elite',
    name: 'Special Elite (Macchina da Scrivere)',
    family: "'Special Elite', monospace",
    category: 'typewriter',
    sampleText: 'Confidential Telegram #409'
  },

  // --- CARATTERI ORIENTALI (CINESE / GIAPPONESE CORSIVO E CALLIGRAFICO) ---
  {
    id: 'zhi-mang-xing',
    name: 'Zhi Mang Xing (Cinese Corsivo Fluido)',
    family: "'Zhi Mang Xing', cursive",
    category: 'oriental',
    sampleText: '马虎 龍 鳳 雲'
  },
  {
    id: 'ma-shan-zheng',
    name: 'Ma Shan Zheng (Pennello Imperiale)',
    family: "'Ma Shan Zheng', cursive",
    category: 'oriental',
    sampleText: '上海 新聞 報'
  },
  {
    id: 'long-cang',
    name: 'Long Cang (Dragone Corsivo)',
    family: "'Long Cang', cursive",
    category: 'oriental',
    sampleText: '天地 玄黃 宇宙'
  },
  {
    id: 'liu-jian-mao-cao',
    name: 'Liu Jian Mao Cao (Erba Cinese Wild)',
    family: "'Liu Jian Mao Cao', cursive",
    category: 'oriental',
    sampleText: '風 雲 變 幻'
  },
  {
    id: 'yuji-syuku',
    name: 'Yuji Syuku (Inchiostro Giapponese)',
    family: "'Yuji Syuku', serif",
    category: 'oriental',
    sampleText: '侍 忍 桜 和'
  },
  {
    id: 'noto-serif-sc',
    name: 'Noto Serif SC (Stampato Orientale)',
    family: "'Noto Serif SC', serif",
    category: 'oriental',
    sampleText: '東方 晨報'
  },

  // --- RUSSO CORSIVO E CIRILLICO SCRIPT ---
  {
    id: 'marck-script',
    name: 'Marck Script (Corsivo Russo Elegante)',
    family: "'Marck Script', cursive",
    category: 'cyrillic',
    sampleText: 'Правда и Свобода'
  },
  {
    id: 'bad-script',
    name: 'Bad Script (Manoscritto Cirillico)',
    family: "'Bad Script', cursive",
    category: 'cyrillic',
    sampleText: 'Известия Петербурга'
  },
  {
    id: 'caveat',
    name: 'Caveat (Corsivo Veloce Cirillico)',
    family: "'Caveat', cursive",
    category: 'cyrillic',
    sampleText: 'Секретный Документ'
  }
];

export const FONT_MAP: Record<string, string> = FONT_OPTIONS.reduce((acc, font) => {
  acc[font.id] = font.family;
  return acc;
}, {} as Record<string, string>);

/**
 * Dynamically loads a custom Google Font if provided by the user
 */
export function loadCustomGoogleFont(fontName: string): string {
  const cleanName = fontName.trim();
  if (!cleanName) return "'Playfair Display', serif";

  const fontId = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '-');
  
  // Check if already in options
  if (FONT_MAP[fontId]) {
    return FONT_MAP[fontId];
  }

  // Inject Google Font link into <head>
  const formattedFontName = cleanName.replace(/\s+/g, '+');
  const linkId = `google-font-${fontId}`;

  if (!document.getElementById(linkId)) {
    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${formattedFontName}:wght@400;700&display=swap`;
    document.head.appendChild(link);
  }

  const fontFamily = `'${cleanName}', serif`;
  FONT_MAP[fontId] = fontFamily;

  // Add to options dynamically if not present
  if (!FONT_OPTIONS.some(f => f.id === fontId)) {
    FONT_OPTIONS.push({
      id: fontId,
      name: `${cleanName} (Google Font)`,
      family: fontFamily,
      category: 'serif',
      sampleText: cleanName
    });
  }

  return fontFamily;
}

export interface FontPresetPair {
  id: string;
  name: string;
  description: string;
  titleFont: string;
  bodyFont: string;
  calligraphyFont?: string;
}

export const FONT_PAIR_PRESETS: FontPresetPair[] = [
  {
    id: 'shanghai-imperial',
    name: '上海 Imperiale',
    description: 'Cinzel + Zhi Mang Xing + Playfair Display',
    titleFont: 'cinzel',
    bodyFont: 'playfair',
    calligraphyFont: 'zhi-mang-xing'
  },
  {
    id: 'gazzetta-1912',
    name: 'Gazzetta 1912',
    description: 'Abril Fatface + Playfair Display',
    titleFont: 'abril',
    bodyFont: 'playfair',
    calligraphyFont: 'ma-shan-zheng'
  },
  {
    id: 'gotico-tedesco',
    name: 'Gotico Germanico',
    description: 'UnifrakturMaguntia + Cormorant Garamond',
    titleFont: 'unifraktur',
    bodyFont: 'cormorant',
    calligraphyFont: 'yuji-syuku'
  },
  {
    id: 'russo-risorgimento',
    name: 'Cirillico Risorgimento',
    description: 'Bodoni Moda + Marck Script + Cormorant',
    titleFont: 'bodoni-moda',
    bodyFont: 'cormorant',
    calligraphyFont: 'marck-script'
  },
  {
    id: 'dattiloscritto-noir',
    name: 'Telegramma Noir',
    description: 'Special Elite + Special Elite',
    titleFont: 'special-elite',
    bodyFont: 'special-elite',
    calligraphyFont: 'caveat'
  }
];

