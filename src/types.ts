export type GridColumns = '2-col' | '3-col-asym' | '3-col-equal' | '4-col-equal' | 'magazine-hero' | 'masonry-flow';

export type PaperTexture = 'yellowed-1920' | 'parchment' | 'dark-aged' | 'bicolor-crimson' | 'pink-financial' | 'kraft-cardboard' | 'modern-light' | 'white-clean';

export type BlockType = 
  | 'article_principal' 
  | 'article_calligraphy' 
  | 'article_boxed' 
  | 'article_photo' 
  | 'article_advert' 
  | 'article_classifieds';

export type ImageFilter = 'sepia' | 'grayscale-high' | 'halftone' | 'vintage-warm' | 'none';

export interface RubyAnnotation {
  text: string;
  rt: string;
}

export interface ArticleBlock {
  id: string;
  type: BlockType;
  title: string;
  subtitle?: string;
  content: string;
  
  // Layout & Spanning
  colSpan?: 1 | 2 | 3 | 4; // how many grid columns it spans
  borderBottom?: boolean;
  borderRight?: boolean;
  
  // Typography overrides
  titleFont?: string;
  bodyFont?: string;
  titleColor?: string;
  titleSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  bodySize?: 'sm' | 'md' | 'lg' | 'xl';
  
  // Special Features
  hasDropCap?: boolean;
  dropCapFont?: string;
  kicker?: string;
  pullQuote?: string;
  
  // Calligraphic Chinese / Japanese / Cyrillic Highlight
  calligraphyChar?: string;
  calligraphyRt?: string;
  calligraphyFont?: string;
  calligraphyColor?: string;
  calligraphySize?: 'sm' | 'md' | 'lg' | 'xl';
  calligraphyFloat?: 'left' | 'none' | 'right';
  
  // Boxed styling
  boxBgColor?: string;
  boxBorderColor?: string;
  boxIconSymbol?: string; // e.g., '†', '★', '⚡', '【 號外 】'
  
  // Photo Block specific
  imageUrl?: string;
  imageCaption?: string;
  imageFilter?: ImageFilter;
  
  // Advert specific
  adBadge?: string;
  adCallToAction?: string;
}

export interface MastheadConfig {
  title: string;
  subtitle: string;
  metaText: string;
  issueNo: string;
  dateText: string;
  priceText: string;
  
  titleFont: string;
  titleFontSize: string;
  titleColor: string;
  letterSpacing: string;
  
  borderStyle: 'double-heavy' | 'classic-triple' | 'star-ornament' | 'minimal-solid';
  headerBgTint?: string;
}

export interface NewspaperProject {
  id: string;
  name: string;
  texture: PaperTexture;
  gridColumns: GridColumns;
  masthead: MastheadConfig;
  blocks: ArticleBlock[];
  customCss?: string;
  maxWidth: string; // e.g. '1100px'
}

export interface FontOption {
  id: string;
  name: string;
  family: string;
  category: 'serif' | 'oriental' | 'cyrillic' | 'blackletter' | 'typewriter';
  sampleText: string;
}
