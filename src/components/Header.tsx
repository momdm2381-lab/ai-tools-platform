import React from 'react';
import { Language } from '../types';
import { Waves, Search, Globe, Bookmark, Scale, Plus, Sparkles } from 'lucide-react';

interface HeaderProps {
  language: Language;
  onLanguageToggle: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  compareCount: number;
  onOpenCompare: () => void;
  onOpenAddModal: () => void;
  totalToolsCount: number;
  totalUsersFormatted: string;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageToggle,
  searchQuery,
  onSearchChange,
  favoritesCount,
  showFavoritesOnly,
  onToggleFavoritesOnly,
  compareCount,
  onOpenCompare,
  onOpenAddModal,
  totalToolsCount,
  totalUsersFormatted,
}) => {
  const isAr = language === 'ar';

  return (
    <header className="sticky top-0 z-30 w-full bg-[#0b0f1a]/90 backdrop-blur-md border-b border-[#283141]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { onSearchChange(''); if(showFavoritesOnly) onToggleFavoritesOnly(); }}>
              <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0072ff] to-[#004bb5] text-white shadow-lg blue-glow group-hover:scale-105 transition-transform duration-300">
                <Waves className="w-6 h-6 animate-pulse" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ffd700] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ffd700]"></span>
                </span>
              </div>
              
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#eaeef2] group-hover:text-[#0072ff] transition-colors">
                    {isAr ? 'محيطات الذكاء الاصطناعي' : 'Oceans of AI'}
                  </h1>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#1e2638] text-[#ffd700] border border-[#ffd700]/30">
                    PRO
                  </span>
                </div>
                <p className="text-xs text-[#a0b6d9]">
                  {isAr 
                    ? 'دليلك الشامل لأقوى تطبيقات وأدوات الذكاء الاصطناعي'
                    : 'The ultimate directory of world-class AI tools'}
                </p>
              </div>
            </div>

            {/* Mobile language switch shortcut */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={onLanguageToggle}
                className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-xl bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] border border-[#283141] transition-colors"
                title={isAr ? 'Switch to English' : 'التحويل للعربية'}
              >
                <Globe className="w-3.5 h-3.5 text-[#0072ff]" />
                <span>{isAr ? 'EN' : 'عربي'}</span>
              </button>
            </div>
          </div>

          {/* Search bar & Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-end">
            
            {/* Search Bar - Width 220px+ as required */}
            <div className="relative flex-1 md:w-[260px] lg:w-[300px]">
              <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-[#a0b6d9] ${isAr ? 'right-3' : 'left-3'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={isAr ? 'ابحث عن أداة، تصنيف أو وصف...' : 'Search tools, categories...'}
                className={`w-full bg-[#1e2638] text-[#eaeef2] text-xs sm:text-sm placeholder-[#a0b6d9]/60 rounded-xl py-2 sm:py-2.5 border border-[#283141] focus:outline-none focus:border-[#0072ff] focus:ring-1 focus:ring-[#0072ff] transition-all ${
                  isAr ? 'pr-9 pl-8' : 'pl-9 pr-8'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className={`absolute top-1/2 -translate-y-1/2 text-xs text-[#a0b6d9] hover:text-[#eaeef2] ${isAr ? 'left-2.5' : 'right-2.5'}`}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Favorites Toggle Button */}
            <button
              onClick={onToggleFavoritesOnly}
              className={`flex items-center gap-1.5 px-3 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                showFavoritesOnly
                  ? 'bg-[#ffd700]/15 text-[#ffd700] border-[#ffd700]'
                  : 'bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] border-[#283141]'
              }`}
              title={isAr ? 'المفضلة' : 'Favorites'}
            >
              <Bookmark className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-[#ffd700] text-[#ffd700]' : ''}`} />
              <span className="hidden sm:inline">{isAr ? 'المفضلة' : 'Favorites'}</span>
              {favoritesCount > 0 && (
                <span className="bg-[#ffd700] text-[#0b0f1a] font-bold text-[10px] px-1.5 py-0.5 rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Compare Tools Button */}
            <button
              onClick={onOpenCompare}
              disabled={compareCount === 0}
              className={`flex items-center gap-1.5 px-3 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                compareCount > 0
                  ? 'bg-[#0072ff]/20 text-[#0072ff] border-[#0072ff] hover:bg-[#0072ff]/30 cursor-pointer'
                  : 'bg-[#1e2638]/50 text-[#a0b6d9]/40 border-[#283141] cursor-not-allowed'
              }`}
              title={isAr ? 'مقارنة الأدوات' : 'Compare Tools'}
            >
              <Scale className="w-4 h-4" />
              <span className="hidden sm:inline">{isAr ? 'مقارنة' : 'Compare'}</span>
              {compareCount > 0 && (
                <span className="bg-[#0072ff] text-white font-bold text-[10px] px-1.5 py-0.5 rounded-full">
                  {compareCount}
                </span>
              )}
            </button>

            {/* Add Tool Button */}
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 px-3 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#1e2638] text-[#eaeef2] border border-[#283141] hover:border-[#0072ff] hover:text-[#0072ff] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#0072ff]" />
              <span className="hidden sm:inline">{isAr ? 'إضافة أداة' : 'Add Tool'}</span>
            </button>

            {/* Desktop Language Switch Button */}
            <button
              onClick={onLanguageToggle}
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3 py-2.5 rounded-xl bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] border border-[#283141] hover:border-[#a0b6d9] transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#0072ff]" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
