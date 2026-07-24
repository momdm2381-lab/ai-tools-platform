import React from 'react';
import { AITool, Language } from '../types';
import { ExternalLink, Star, Users, Info, CheckSquare, Square, Crown, Sparkles } from 'lucide-react';

interface ToolCardProps {
  tool: AITool;
  isFirst: boolean;
  language: Language;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  onOpenDetails: (tool: AITool) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  isFirst,
  language,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onOpenDetails,
}) => {
  const isAr = language === 'ar';
  
  // Featured card condition: is #1 ranked tool or explicitly set isFirst
  const isFeatured = isFirst || tool.rank === 1 || tool.featured;

  const handleCardClick = () => {
    window.open(tool.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      onClick={handleCardClick}
      className={`group relative flex flex-col justify-between rounded-[18px] p-[22px_18px] cursor-pointer transition-all duration-300 card-hover-effect ${
        isFeatured
          ? 'bg-featured-gradient border-2 border-[#ffd700] gold-glow featured-card-hover'
          : 'bg-[#141c2b] border border-[#283141]'
      }`}
      style={{ minWidth: '250px' }}
    >
      {/* Top Bar: Rank Badge + Action Buttons */}
      <div className="flex items-start justify-between gap-2 mb-3">
        
        {/* Rank Badge */}
        {isFeatured ? (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#ffd700] text-[#0b0f1a] font-extrabold text-sm flex items-center justify-center shadow-lg gold-glow">
              #{tool.rank}
            </div>
            <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/40">
              <Sparkles className="w-3 h-3 text-[#ffd700]" />
              {isAr ? 'الأكثر استخداماً' : 'Most Popular'}
            </span>
          </div>
        ) : (
          <div className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#1e2638] text-[#a0b6d9] border border-[#283141]">
            #{tool.rank}
          </div>
        )}

        {/* Quick Action Icons (Bookmark, Compare, Info) */}
        <div className="flex items-center gap-1 bg-[#0b0f1a]/60 backdrop-blur-sm p-1 rounded-xl border border-[#283141]/80" onClick={(e) => e.stopPropagation()}>
          
          {/* Compare Checkbox */}
          <button
            onClick={() => onToggleCompare(tool.id)}
            className={`p-1.5 rounded-lg transition-colors ${
              isCompared
                ? 'text-[#0072ff] bg-[#0072ff]/20'
                : 'text-[#a0b6d9] hover:text-[#eaeef2] hover:bg-[#1e2638]'
            }`}
            title={isAr ? 'إضافة للمقارنة' : 'Compare tool'}
          >
            {isCompared ? <CheckSquare className="w-4 h-4 text-[#0072ff]" /> : <Square className="w-4 h-4" />}
          </button>

          {/* Favorite Star */}
          <button
            onClick={() => onToggleFavorite(tool.id)}
            className={`p-1.5 rounded-lg transition-colors ${
              isFavorite
                ? 'text-[#ffd700] bg-[#ffd700]/20'
                : 'text-[#a0b6d9] hover:text-[#ffd700] hover:bg-[#1e2638]'
            }`}
            title={isAr ? 'إضافة للمفضلة' : 'Favorite'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-[#ffd700]' : ''}`} />
          </button>

          {/* Quick Info Modal */}
          <button
            onClick={() => onOpenDetails(tool)}
            className="p-1.5 rounded-lg text-[#a0b6d9] hover:text-[#0072ff] hover:bg-[#1e2638] transition-colors"
            title={isAr ? 'تفاصيل الأداة' : 'Tool Details'}
          >
            <Info className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Main Content: Icon + Name + Description */}
      <div className="my-2">
        
        {/* Name + Icon + Crown */}
        <div className="flex items-center gap-2.5 mb-2">
          <span className="text-2xl sm:text-3xl filter drop-shadow">{tool.icon}</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="text-[20px] font-bold text-[#eaeef2] group-hover:text-[#0072ff] transition-colors leading-tight">
              {tool.name}
            </h3>
            {isFeatured && (
              <span className="text-lg animate-bounce" title={isAr ? 'الأداة الأولى' : 'Top Tool'}>
                👑
              </span>
            )}
          </div>
        </div>

        {/* Short Description */}
        <p className="text-[14px] text-[#a0b6d9] line-clamp-2 leading-snug min-h-[40px]">
          {tool.description[language]}
        </p>

      </div>

      {/* Footer Bar: Users Count + Category */}
      <div className="pt-3 border-t border-[#283141] flex items-center justify-between gap-2 text-[13px] text-[#a0b6d9]">
        
        {/* Users Count */}
        <div className="flex items-center gap-1.5 font-medium text-[#eaeef2]">
          <Users className="w-3.5 h-3.5 text-[#0072ff]" />
          <span>{tool.usersFormatted}</span>
          <span className="text-xs text-[#a0b6d9]">{isAr ? 'مستخدم' : 'users'}</span>
        </div>

        {/* Category Badge & Open External Link */}
        <div className="flex items-center gap-1.5">
          <span className="px-2.5 py-0.5 rounded-lg bg-[#1e2638] text-[#a0b6d9] text-xs font-semibold border border-[#283141]">
            {tool.categoryLabel[language]}
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-[#a0b6d9] group-hover:text-[#0072ff] group-hover:translate-x-0.5 transition-all" />
        </div>

      </div>

    </div>
  );
};
