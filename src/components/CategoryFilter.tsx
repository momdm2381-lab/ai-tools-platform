import React from 'react';
import { ToolCategory, Language } from '../types';
import { CATEGORIES } from '../data/toolsData';

interface CategoryFilterProps {
  selectedCategory: ToolCategory;
  onSelectCategory: (category: ToolCategory) => void;
  language: Language;
  categoryCounts: Record<string, number>;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  language,
  categoryCounts,
}) => {
  const isAr = language === 'ar';

  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-2 sm:gap-3 min-w-max py-2">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = categoryCounts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-[#0072ff] to-[#0052cc] text-white shadow-md blue-glow border border-[#0072ff]'
                  : 'bg-[#141c2b] text-[#a0b6d9] hover:text-[#eaeef2] hover:bg-[#1e2638] border border-[#283141]'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.label[language]}</span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-[#1e2638] text-[#a0b6d9] border border-[#283141]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
