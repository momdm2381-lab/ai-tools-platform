import React from 'react';
import { AITool, Language } from '../types';
import { X, ExternalLink, Trophy, Users, Star, Tag, Check, Sparkles } from 'lucide-react';

interface CompareModalProps {
  comparedTools: AITool[];
  language: Language;
  onClose: () => void;
  onRemoveFromCompare: (id: string) => void;
  onClearCompare: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  comparedTools,
  language,
  onClose,
  onRemoveFromCompare,
  onClearCompare,
}) => {
  const isAr = language === 'ar';

  if (comparedTools.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-[#141c2b] border border-[#283141] rounded-3xl p-6 shadow-2xl text-[#eaeef2] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#283141]">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#0072ff]" />
              <span>{isAr ? 'مقارنة أدوات الذكاء الاصطناعي' : 'AI Tools Comparison'}</span>
            </h2>
            <p className="text-xs text-[#a0b6d9]">
              {isAr ? 'مقارنة دقيقة جنبًا إلى جنب للميزات والشعبية والتقييم' : 'Side-by-side comparison of features, usage & rating'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClearCompare}
              className="text-xs px-3 py-1.5 rounded-xl bg-[#1e2638] text-[#a0b6d9] hover:text-rose-400 border border-[#283141] transition-colors"
            >
              {isAr ? 'مسح الكل' : 'Clear All'}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] border border-[#283141]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {comparedTools.map((tool) => (
            <div
              key={tool.id}
              className="relative bg-[#1e2638] border border-[#283141] rounded-2xl p-5 flex flex-col justify-between"
            >
              <button
                onClick={() => onRemoveFromCompare(tool.id)}
                className="absolute top-3 left-3 text-xs p-1 rounded-lg bg-[#141c2b] text-[#a0b6d9] hover:text-rose-400 border border-[#283141]"
                title={isAr ? 'إزالة' : 'Remove'}
              >
                ✕
              </button>

              <div>
                {/* Tool Title */}
                <div className="flex items-center gap-3 mb-4 pt-1">
                  <span className="text-3xl">{tool.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-[#eaeef2]">{tool.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/30 font-semibold">
                      #{tool.rank} {isAr ? 'الترتيب' : 'Rank'}
                    </span>
                  </div>
                </div>

                {/* Specs */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-[#283141]">
                    <span className="text-[#a0b6d9] flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#0072ff]" />
                      {isAr ? 'المستخدمين:' : 'Users:'}
                    </span>
                    <span className="font-bold text-[#eaeef2]">{tool.usersFormatted}</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-[#283141]">
                    <span className="text-[#a0b6d9] flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#ffd700]" />
                      {isAr ? 'التقييم:' : 'Rating:'}
                    </span>
                    <span className="font-bold text-[#ffd700]">{tool.rating} / 5.0</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-[#283141]">
                    <span className="text-[#a0b6d9] flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5 text-[#0072ff]" />
                      {isAr ? 'التصنيف:' : 'Category:'}
                    </span>
                    <span className="font-semibold text-[#a0b6d9]">{tool.categoryLabel[language]}</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-[#283141]">
                    <span className="text-[#a0b6d9]">{isAr ? 'الخطة:' : 'Pricing:'}</span>
                    <span className="font-bold text-[#eaeef2]">{tool.pricing || 'Freemium'}</span>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs text-[#a0b6d9] block mb-1">{isAr ? 'الوصف:' : 'Description:'}</span>
                    <p className="text-xs text-[#eaeef2] leading-relaxed line-clamp-3">
                      {tool.description[language]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct visit button */}
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0072ff] text-white font-bold text-xs hover:bg-[#0052cc] transition-colors"
              >
                <span>{isAr ? 'زيارة الأداة' : 'Visit Website'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
