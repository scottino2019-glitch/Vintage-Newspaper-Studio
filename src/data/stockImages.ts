export interface StockImage {
  id: string;
  title: string;
  url: string;
  category: 'oriental' | 'historical' | 'portraits' | 'machinery' | 'maps';
  caption: string;
}

export const VINTAGE_STOCK_IMAGES: StockImage[] = [
  {
    id: 'shanghai-port',
    title: 'Porto di Shanghai 1920',
    url: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80',
    category: 'oriental',
    caption: 'Giunche tradizionali nel porto di Shanghai sul fiume Huangpu.'
  },
  {
    id: 'asian-temple',
    title: 'Tempio e Pagoda Orientale',
    url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80',
    category: 'oriental',
    caption: 'Architettura antica con tetti a pagoda tra le montagne.'
  },
  {
    id: 'printing-press',
    title: 'Torchio Tipografico a Caratteri Mobili',
    url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    category: 'machinery',
    caption: 'Un torchio di Gutenberg ed i caratteri di piombo da composizione.'
  },
  {
    id: 'steam-locomotive',
    title: 'Locomotiva a Vapore 1910',
    url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80',
    category: 'historical',
    caption: 'Treno espresso a vapore pronto per la partenza dalla stazione centrale.'
  },
  {
    id: 'vintage-map',
    title: 'Mappa Geografica d\'Epoca',
    url: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80',
    category: 'maps',
    caption: 'Cartografia antica delle rotte commerciali maritime imperiali.'
  },
  {
    id: 'classic-portrait',
    title: 'Ritratto d\'Epoca di Scrittore',
    url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    category: 'portraits',
    caption: 'Ritratto d\'epoca in dagherrotipo.'
  }
];
