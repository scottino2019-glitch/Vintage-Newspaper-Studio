import React, { useState } from 'react';
import { Sparkles, X, Check, Copy } from 'lucide-react';

interface RubyBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (char: string, rt: string) => void;
}

export const RubyBuilderModal: React.FC<RubyBuilderModalProps> = ({ isOpen, onClose, onInsert }) => {
  const [char, setChar] = useState('马虎');
  const [rt, setRt] = useState('mǎ·hū');

  if (!isOpen) return null;

  const quickPresets = [
    { char: '马虎', rt: 'mǎ·hū', label: 'Cinese: Cavallo-Tigre' },
    { char: '四', rt: 'sì', label: 'Cinese: Numero 4 (Tabù)' },
    { char: '龍', rt: 'lóng', label: 'Cinese: Dragone' },
    { char: '侍', rt: 'samurai', label: 'Giapponese: Samurai' },
    { char: 'Правда', rt: 'Pravda', label: 'Russo: Verità' },
    { char: 'Мир', rt: 'Mir', label: 'Russo: Pace/Mondo' },
  ];

  const htmlPreview = `<ruby>${char}<rt>${rt}</rt></ruby>`;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-stone-900 border border-stone-700 rounded-xl shadow-2xl max-w-md w-full p-6 text-stone-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-200 p-1 rounded-lg hover:bg-stone-800 transition"
        >
          <X size={20} />
        </button>

        <div className="flex items-center space-x-2 text-amber-500 mb-4">
          <Sparkles size={24} />
          <h2 className="text-xl font-bold font-serif">Assistente Caratteri Calligrafici & Ruby</h2>
        </div>

        <p className="text-sm text-stone-300 mb-6">
          Inserisci i caratteri principali (Cinesi, Giapponesi o Cirillici) e la trascrizione fonetica o traduzione che comparirà sopra in piccolo (tag <code>&lt;ruby&gt;</code>).
        </p>

        {/* Quick Presets */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
            Esempi pronti all'uso:
          </label>
          <div className="grid grid-cols-2 gap-2">
            {quickPresets.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setChar(p.char);
                  setRt(p.rt);
                }}
                className="text-left px-3 py-2 bg-stone-800 hover:bg-stone-700 rounded-lg border border-stone-700 text-xs text-stone-200 transition flex flex-col justify-between"
              >
                <span className="font-bold text-amber-400">{p.char} ({p.rt})</span>
                <span className="text-[10px] text-stone-400">{p.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-stone-300 mb-1">
              Carattere Grande (Es. 馬虎 o 四 o Правда):
            </label>
            <input
              type="text"
              value={char}
              onChange={(e) => setChar(e.target.value)}
              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 font-mono focus:outline-none focus:border-amber-500"
              placeholder="Carattere orientale o cirillico"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-300 mb-1">
              Fonetica o Note Sopra (Es. mǎ·hū o sì o Pravda):
            </label>
            <input
              type="text"
              value={rt}
              onChange={(e) => setRt(e.target.value)}
              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-stone-100 font-mono focus:outline-none focus:border-amber-500"
              placeholder="Pinyin o lettura"
            />
          </div>
        </div>

        {/* Live Visual Preview */}
        <div className="bg-[#f4edd9] text-[#111111] p-4 rounded-lg mb-6 text-center border border-amber-800/30">
          <div className="text-xs text-stone-600 mb-2 font-serif uppercase tracking-widest">Anteprima sul foglio:</div>
          <div className="font-serif text-3xl font-bold" style={{ fontFamily: "'Zhi Mang Xing', cursive", color: '#8c1d1d' }}>
            <ruby>
              {char}
              <rt className="text-xs font-sans text-stone-800 uppercase tracking-wider block font-bold">{rt}</rt>
            </ruby>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 px-4 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-sm font-medium transition"
          >
            Annulla
          </button>
          <button
            onClick={() => {
              onInsert(char, rt);
              onClose();
            }}
            className="flex-1 py-2 px-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg text-sm transition flex items-center justify-center space-x-2"
          >
            <Check size={18} />
            <span>Inserisci nel Blocco</span>
          </button>
        </div>
      </div>
    </div>
  );
};
